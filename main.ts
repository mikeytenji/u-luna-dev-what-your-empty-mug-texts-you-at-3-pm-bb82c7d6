import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const entry = "3 PM, your empty mug: you've lifted, tilted, and peered into me twice. Hope is not a beverage. Refill me.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error("entry length must be between 1 and 160 characters");
}

if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDirRaw = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outputDir = isAbsolute(outputDirRaw) ? outputDirRaw : join(botDir, outputDirRaw);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + String.fromCharCode(10), "utf8");
console.log(entry);
