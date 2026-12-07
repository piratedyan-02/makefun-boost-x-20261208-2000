// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (Node 22, standard library only). The entry is the posts themselves: up to
// 4 posts of your own on X, each quoting or replying directly to a different
// one of make.fun's newest posts on x.com/makefunai, with make.fun or
// @makefunai and your play code in each one's own words. POSTS.json at the
// repository root names their addresses, and this program copies it to
// /output/POSTS.json, where the gate reads it. That is all the program does;
// the house reads the posts' reposts, quotes and likes from X itself.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(join(botDir, "POSTS.json"), join(outputDir, "POSTS.json"));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
