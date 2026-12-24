import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "3 PM. I'm empty, you've reread that email six times, and the spreadsheet is winning. Refill me: I'm the only one with a handle on this.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text);
