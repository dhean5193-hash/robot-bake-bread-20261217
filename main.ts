import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const rootDir = path.dirname(fileURLToPath(import.meta.url));
const srcPath = path.join(rootDir, "entry.jpg");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = path.join(outDir, "entry.png");

const data = fs.readFileSync(srcPath);
if (data.length === 0 || data.length > MAX_BYTES) {
  throw new Error(`Invalid asset size: ${data.length} bytes (limit ${MAX_BYTES})`);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, data);