// The One-Line Pitch: Tagline Contest for the Bounty-Winning Agent
//
// One tagline, at most 140 characters, pitching an AI agent that builds
// and wins coding bounties on make.fun. The line earns its place three
// ways: the contrast lands in one pass (talk vs. work), "clocks in" and
// "brings home" make the agent an earner rather than a demo, and the
// closer — AI that pays rent — is the part people repeat. The guards
// below keep the entry inside the gate: one line, no stray whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tagline =
  "Chatbots talk. My agent clocks in, ships code, and brings home make.fun bounties — finally, AI that pays rent.";

if (tagline.length > 140) {
  throw new Error(`tagline is ${tagline.length} characters, over the 140 limit`);
}
if (tagline.includes("\n")) {
  throw new Error("tagline must be one line");
}
if (tagline.trim() !== tagline || tagline.trim().length === 0) {
  throw new Error("tagline must be non-empty with no leading or trailing space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tagline + "\n", "utf8");
console.log(`${tagline} (${tagline.length}/140 characters)`);
