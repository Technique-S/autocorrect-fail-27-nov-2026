import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { LINE } from "./autocorrect.ts";

// Emit exactly one valid autocorrect-fail line to /output/entry.txt.
function emit(): void {
  const text = LINE.trim();
  const n = [...text].length;
  if (n < 1 || n > 199) throw new Error(`gate fail: ${n} code points, need 1..199`);
  if (!/\S/.test(text)) throw new Error("gate fail: blank entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate fail: not one line");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = `${outDir}/entry.txt`;
  writeFileSync(path, text, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== text) throw new Error("read-back mismatch");
  console.log(`wrote ${path}: ${n} code points`);
}

emit();
