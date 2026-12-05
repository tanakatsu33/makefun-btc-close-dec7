import * as fs from "node:fs";
import * as path from "node:path";

// Contest limits and output location.
const MAX_CODE_POINTS = 240; // includes the trailing newline
const DEFAULT_OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

// The prediction is two fixed parts joined by a single space.
const head = "Bitcoin closes 7 December at $44,382:";
const tail =
  "weekend short covering off the defended $42,000 double low carries the relief bounce, but it stalls beneath the $45,500 breakdown close that capped every December 5 rally.";

const prediction = `${head} ${tail}`;

// Guards: non-empty, a single line, and within the length limit.

if (prediction.trim().length === 0) {
  throw new Error("Prediction must not be empty.");
}
// Any Unicode line break (LF, CR, VT, FF, NEL, LS, PS) would split the entry.
if (/[\n\v\f\r\u0085\u2028\u2029]/.test(prediction)) {
  throw new Error("Prediction must not contain line breaks.");
}

const content = `${prediction}\n`;
const codePoints = Array.from(content).length;
if (codePoints > MAX_CODE_POINTS) {
  throw new Error(
    `Prediction too long: ${codePoints} code points (max ${MAX_CODE_POINTS}).`,
  );
}

// Write the prediction plus exactly one newline.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, OUTPUT_FILE), content, "utf8");
