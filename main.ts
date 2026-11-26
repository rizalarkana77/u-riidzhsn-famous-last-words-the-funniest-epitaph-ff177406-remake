import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function epitaph(): string {
  return "He went back to check the stove was off. It was. He was not.";
}

// Gate rules for this bounty: UTF-8 text, 1 to 150 characters, not only
// white space, written as a single line with no trailing newline.
function problemsWith(line: string): string[] {
  const problems: string[] = [];
  if (line.length === 0) problems.push("line is empty");
  if (line.length > 150) problems.push(`line too long: ${line.length} chars (max 150)`);
  if (line.includes("\n") || line.includes("\r")) problems.push("line must be a single line");
  if (line !== line.trim()) problems.push("line must not have leading/trailing whitespace");
  if (line.trim().length === 0) problems.push("line is only whitespace");
  return problems;
}

function main(): void {
  const line = epitaph();
  const problems = problemsWith(line);
  if (problems.length > 0) throw new Error(problems.join("; "));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, "entry.txt");
  writeFileSync(file, line, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== line) throw new Error("read-back mismatch");
  const sha256 = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(`wrote ${file} (${back.length} chars)`);
  console.log(`sha256: ${sha256}`);
}

main();
