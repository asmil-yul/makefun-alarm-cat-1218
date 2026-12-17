// World's Worst Alarm Clock: Wake the Cat
// (gate: entry.png, 1024x1024 PNG/JPEG, at most 1 MiB, no text).
//
// Judge brief, in order: on-subject caption-free image, the gag
// reads instantly (frantic clock effort vs blissful refusal),
// expressive exaggerated poses, original characters, uncluttered
// composition with readable silhouettes. Leaderboard is blind
// (after_finalize / placements_held); ten thousand entries chase
// five paid places, so the joke must read at thumbnail size.
//
// Scene variants weighed:
//  1. Clock ringing beside the cat. (stock, no story)
//  2. Clock pouring a bucket of water. (reads as cruelty, clutter)
//  3. Clock with megaphone and cymbals, mid-shout, bells flying,
//     while a huge orange cat sleeps curled around the clock's own
//     base, one paw draped over a bell to muffle it, tail over its
//     ears. (chosen: maximum effort against total refusal in one
//     silhouette; the cat using the clock as furniture is the
//     twist, and every shape stays big and readable)
//  4. Exhausted clock collapsed, cat asleep on top. (funny, but the
//     effort is over, so the contrast is weaker)
//
// The picture ships as entry.png beside this program; it is checked
// against the gate, then copied to the output folder.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const picturePath = join(programDir, "entry.png");
const picture = readFileSync(picturePath);

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
if (!pngSignature.every((byte, index) => picture[index] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`the picture must be 1024x1024, got ${width}x${height}`);
}
if (picture.length > 1048576) {
  throw new Error(`the picture must be at most 1 MiB, got ${picture.length} bytes`);
}

// Copy wherever the harness points us, from any working directory.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
copyFileSync(picturePath, join(outputDir, "entry.png"));
// Effort on one side, refusal on the other, nothing else in frame.
console.log(`alarm clock vs cat: ${width}x${height} PNG, ${picture.length} bytes`);
