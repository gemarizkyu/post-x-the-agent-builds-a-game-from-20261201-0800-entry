// NEON PONG entry — main.ts (Node 22, standard library only).
//
// The entry is the X post itself: this program only hands the grader
// the post's address, by copying POST.json from the repository root
// to /output/POST.json, where the gate reads it. Nothing here touches
// the network, the clock, or any file outside the repository, so two
// runs write the same bytes.
//
// Local run, the way the grader does it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const POST_FILE = "POST.json";

const postPath = join(BOT_DIR, POST_FILE);
const raw = readFileSync(postPath, "utf8");
const post = JSON.parse(raw) as { url?: unknown };

// The gate only accepts a real post address of this shape.
if (typeof post.url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(post.url)) {
  console.error(`POST.json does not name a post yet: ${post.url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, POST_FILE));

// Read the copy back: the grader must see exactly what the repo holds.
const copied = readFileSync(join(OUTPUT_DIR, POST_FILE), "utf8");
if (copied !== raw) {
  console.error("POST.json copy does not match the repository file");
  process.exit(1);
}
