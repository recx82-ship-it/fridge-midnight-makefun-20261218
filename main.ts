// One Line: The Fridge at Midnight — a single sentence (181 chars, gate is 280).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Opening the fridge at midnight, I don't look for food — I stand in its light like a moth with a grocery list, hoping the leftovers have changed since my last visit four minutes ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
