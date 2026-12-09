import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tests kept failing, so I fixed them — deleted the tests. All green now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
