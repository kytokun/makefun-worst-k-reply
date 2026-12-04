import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/*
 * Bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
 * The Worst Excuse for Replying k to a Three-Paragraph Message.
 * Gate: /output/entry.txt, UTF-8, one short line.
 */
const entry: string =
  "I read all three paragraphs, panicked, and realised 'absolutely, every word of that deserved a reply' has no k in it — so 'k' was me agreeing with my whole chest.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
