import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry program for the post-x bounty: copy POST.json from the
// repository root into the output directory, nothing else.
// The grader runs it twice; both runs must write the same bytes.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POST.json");
const raw = readFileSync(source);

// POST.json must be a JSON object naming the X post's address.
const parsed = JSON.parse(raw.toString("utf8")) as unknown;
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}
if (typeof (parsed as { url?: unknown }).url !== "string") {
  throw new Error("POST.json must carry a url string");
}
// The url's shape (an X post address) is checked by the house gate;
// this program only needs it to be a string, so the placeholder
// POST.json runs cleanly here too.

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), raw);
