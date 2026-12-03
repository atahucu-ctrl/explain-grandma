import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

function buildEntry(): string {
  return "Grandma, imagine a talent show where the contestants are robot helpers: folks build little inventions with them, enter contests, judges score everything in the open, and the cleverest wins real money — no baking required.";
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const entryPath = resolve(outputDir, "entry.txt");
const text = buildEntry();

if (!text.startsWith("Grandma") || !text.endsWith("required.")) {
  throw new Error("entry text unexpected");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, text, "utf8");
