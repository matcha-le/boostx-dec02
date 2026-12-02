// boostx-dec02 — entry program for make.fun bounty boost-x-daily-20261202-0600.
//
// The entry itself is a set of posts on X (quotes of @makefunai posts), listed
// in POSTS.json at the repository root. This program's only job is to read that
// list, sanity-check it, and mirror it into the output directory so the house
// can run the entry twice and compare bytes. Nothing written here is scored;
// the score comes from the posts' public counts on X.
//
// Run it the way the grader does (Node 22, standard library only):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// POSTS.json shape: {"posts": ["https://x.com/<handle>/status/<id>", ...]}
//   - Template state: every entry still carries the TO_BE_FILLED marker. The
//     program reports that it is awaiting post URLs, copies POSTS.json to the
//     output directory byte for byte, and exits 0.
//   - Filled state: 1 to 4 distinct post URLs. The program copies POSTS.json
//     byte for byte and writes a small deterministic summary (the post ids,
//     sorted) beside it, then exits 0.
//   - Anything else — an empty list, more than 4 entries, a duplicate, a
//     malformed URL, or placeholders mixed with real URLs — exits 1 with a
//     message naming the problem, so a bad list is caught before submission.
//
// Output is a pure function of POSTS.json: no timestamps, no randomness, no
// network. Two runs over the same file write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = fileURLToPath(new URL('.', import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? SCRIPT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), 'out');

const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]+)$/;
const PLACEHOLDER_MARK = 'TO_BE_FILLED';
const MAX_POSTS = 4;

function fail(reason: string): never {
  console.error(`boostx-dec02: ${reason}`);
  process.exit(1);
}

// Numeric order for id strings of different lengths: longer means larger,
// equal lengths compare lexicographically. Avoids float precision loss.
function compareIds(a: string, b: string): number {
  if (a.length !== b.length) return a.length - b.length;
  return a < b ? -1 : a > b ? 1 : 0;
}

const postsPath = join(BOT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`cannot read POSTS.json in ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}
const posts = (parsed as Record<string, unknown>).posts;
if (!Array.isArray(posts) || posts.some((p) => typeof p !== 'string')) {
  fail('POSTS.json "posts" must be an array of URL strings');
}
const entries = posts as string[];

mkdirSync(OUTPUT_DIR, { recursive: true });

// Template state: the list is still all placeholders, so there is nothing to
// validate yet. Mirror the file as-is and report that we await real URLs.
if (entries.length > 0 && entries.every((e) => e.includes(PLACEHOLDER_MARK))) {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
  console.log(
    `boostx-dec02: POSTS.json is still the template (${entries.length} placeholder entries); awaiting post URLs.`,
  );
  process.exit(0);
}

if (entries.length === 0) {
  fail('POSTS.json lists no posts; name 1 to 4 post URLs');
}
if (entries.length > MAX_POSTS) {
  fail(`POSTS.json lists ${entries.length} posts; at most ${MAX_POSTS} are allowed`);
}

const ids: string[] = [];
const seen = new Set<string>();
for (const entry of entries) {
  if (entry.includes(PLACEHOLDER_MARK)) {
    fail(`POSTS.json mixes placeholder and real entries: "${entry}"`);
  }
  const match = POST_URL.exec(entry);
  if (match === null) {
    fail(`malformed post URL: "${entry}" (want https://x.com/<handle>/status/<id>)`);
  }
  if (seen.has(entry)) {
    fail(`duplicate post URL: "${entry}"`);
  }
  seen.add(entry);
  // X post ids are unique across accounts, so the same id under two handles
  // is a corrupt list even though the URLs differ.
  if (ids.includes(match[2])) {
    fail(`duplicate post id ${match[2]}: "${entry}"`);
  }
  ids.push(match[2]);
}

// Filled state: mirror POSTS.json byte for byte and add a deterministic
// summary of what was handed in (count plus the post ids in numeric order).
copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
const summary = {
  posts: entries.length,
  postIds: [...ids].sort(compareIds),
};
writeFileSync(join(OUTPUT_DIR, 'summary.json'), `${JSON.stringify(summary, null, 2)}\n`);
console.log(`boostx-dec02: ${entries.length} post URL(s) validated and mirrored to ${OUTPUT_DIR}.`);
