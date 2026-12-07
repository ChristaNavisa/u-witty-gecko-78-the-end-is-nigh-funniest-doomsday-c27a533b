import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = "April 15, 2027: the IRS audits the apocalypse, and the world ends for 37 cents.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
