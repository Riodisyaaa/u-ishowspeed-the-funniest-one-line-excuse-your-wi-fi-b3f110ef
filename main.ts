// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
//
// Drafts considered in-session:
// - 47 devices on 2.4 GHz, so I chose peace and quit.
// - I blinked orange at your 3 a.m. search history and staged an intervention.
// - Your neighbour's microwave is screaming on my channel again.
// - I faked my own death because it is the only time anyone touches me,
//   even if only to reboot me.  <-- strongest twist, concrete red light.
// - Couples therapy between 2.4 GHz (range) and 5 GHz (commitment).
// - Your DHCP lease expired and every device renewed at once, so I walked out.
//
// The router speaks for itself, in one line, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Polished for first-read punch: contractions so it lands said aloud,
// em dashes for the pause before the reboot twist.
const excuse =
  "I faked my death — solid red light, no blinking — because it's the only time anyone touches me in this house, even if it's only to reboot me.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
