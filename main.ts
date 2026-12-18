import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outPath = resolve(process.argv[2] || "out.jpg");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, readFileSync(source));
