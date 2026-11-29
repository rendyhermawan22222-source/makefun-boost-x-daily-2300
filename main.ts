// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261129-2300).
//
// What it does, nothing more: it reads POSTS.json from the repository root,
// checks that it is a list of 1 to 4 well-formed X post addresses, and copies
// the file byte for byte into the output directory. The house reads the posts
// themselves from X; nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22+, standard library only. No network, no clock, no files outside
// the repository. Exit code 0 on success, 1 with an error message otherwise.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const REPO_ROOT = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
const POSTS_FILE = "POSTS.json";

// An X post address, as X shows it: https://x.com/<handle>/status/<digits>.
// twitter.com (with optional www. or mobile. prefix) and the /i/web/status/
// form are read the same way by the house, so they pass here too.
const POST_ADDRESS = new RegExp(
  "^https://(?:www\\.|mobile\\.)?(?:x\\.com|twitter\\.com)" +
    "/(?:i/web/status/\\d+|[A-Za-z0-9_]{1,15}/status/\\d+)$",
);

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function postId(address: string): string {
  const match = /\/status\/(\d+)$/.exec(address);
  return match === null ? address : match[1];
}

function main(): void {
  const sourcePath = join(REPO_ROOT, POSTS_FILE);

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!.toString("utf8"));
  } catch {
    fail(`${POSTS_FILE} is not valid JSON`);
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail(`${POSTS_FILE} must be an object like {"posts": [...]}`);
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail(`${POSTS_FILE} must hold a "posts" list`);
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`"posts" must list 1 to 4 addresses, found ${posts.length}`);
  }

  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string" || !POST_ADDRESS.test(entry)) {
      fail(`not a well-formed X post address: ${JSON.stringify(entry)}`);
    }
    const id = postId(entry);
    if (seen.has(id)) {
      fail(`post listed twice: ${entry}`);
    }
    seen.add(id);
  }

  try {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    copyFileSync(sourcePath, join(OUTPUT_DIR, POSTS_FILE));
  } catch (error) {
    fail(`cannot write the copy to ${OUTPUT_DIR}: ${(error as Error).message}`);
  }
}

main();
