import { mkdirSync, writeFileSync } from "node:fs";

// One honest confession, borrowed confidence and all.
const line =
  "No. I stared at last week's green CI badge until it felt legally transferable, then shipped this commit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
