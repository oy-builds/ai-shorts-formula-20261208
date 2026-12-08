import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Shorts Formula — 60s max, applied to "I Let My AI Farm a Testnet While I Slept".
const entry =
  "60s HOOK 0-2s alarm 'My AI earned while I slept-proof 0:06.' CAPTIONS word-by-word bold white,yellow $/nums,low. BEATS 0-6s balance;6-18s 02:00/03:30/05:00;18-24s failure;24-30s balance+'Tomorrow: crash-proof?' TOOLS Runway+ElevenLabs+CapCut 9:16. SERIES hook/captions,new Q.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry.length} chars written to /output/entry.txt`);
