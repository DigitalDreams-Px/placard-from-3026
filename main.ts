import { mkdirSync, writeFileSync } from "node:fs";

// Museum wall card, year 3026, for an ordinary 2026 household object.
const LINE =
  "Wi-Fi Router, c. 2026: a small blinking box that delivered the household's entire internet and was repaired, without exception, by unplugging it, counting slowly to ten, and plugging it back in.";

// The gate allows 1 to 280 characters; refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(
    `entry is ${LINE.length} characters; the gate allows 1 to 280`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
