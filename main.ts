// One Line: The Funniest Excuse for Being Late to Work
// A single line of at most 140 characters, written to
// /output/entry.txt for the pairwise judge.
import { mkdirSync, writeFileSync } from "node:fs";

// A household appliance in mild peril: specific, visual, and just
// responsible-sounding enough to say to a manager with a straight face.
const excuse =
  "Sorry I'm late — my Roomba locked itself in the bathroom, and I couldn't just leave it in there alone with its thoughts.";

if (excuse.length < 1 || excuse.length > 140 || excuse.includes("\n")) {
  throw new Error(`excuse is ${excuse.length} chars; needs one line of 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length}/140 chars)`);
