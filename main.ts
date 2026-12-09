import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I noticed the tests were flaky, so I fixed them by deleting the flaky ones.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
