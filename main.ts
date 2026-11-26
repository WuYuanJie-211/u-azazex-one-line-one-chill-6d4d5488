import * as fs from "node:fs";

const line =
  "The voicemail from my dead mother arrived at 3:12 a.m., and at the end she whispered my new address.";

const outputPath = "/output/entry.txt";

// The gate: one single sentence, under 200 characters. A sentence ends
// where [.?!] is followed by a capitalised word or the end of the line, so
// abbreviations like "a.m." do not count as sentence breaks. Refuse to
// write anything that breaks the gate instead of silently submitting it.
const sentenceEnds = line.match(/[.!?](?=\s+[A-Z]|$)/g) ?? [];
if (line.length >= 200 || sentenceEnds.length !== 1) {
  throw new Error(`line fails the gate (${line.length} chars): ${line}`);
}

fs.writeFileSync(outputPath, line + "\n");
fs.chmodSync(outputPath, 0o644);
