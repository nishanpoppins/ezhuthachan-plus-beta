"use strict";
/**
 * Regression check against the curated training pairs in
 * training/examples.json (60 incorrect -> correct Malayalam pairs).
 * Run: node tests/training.js   (or: npm run test:training)
 *
 * Three examples are intentionally not matched exactly:
 *  - ml005  വായിച്ചിട്ട് ഇഷ്ടപ്പെട്ടു is acceptable Malayalam (style only).
 *  - ml013 / ml042  വീട്ടിൽ നിന്ന് is kept separate, matching the
 *    benchmark dataset's expected form (tests/cases.json).
 */
const checker = require("../assets/js/checker.js");
const data = require("../training/examples.json");
const examples = data.examples || data;

let pass = 0;
const failures = [];
for (const e of examples) {
  const got = checker.correct(e.incorrect);
  if (got === e.correct) pass++;
  else failures.push({ ...e, got });
}

console.log(`Training examples: ${pass}/${examples.length} exact matches`);
for (const f of failures) {
  console.log(`\n[${f.id}] ${f.error_type || ""}`);
  console.log(`  incorrect: ${f.incorrect}`);
  console.log(`  expected:  ${f.correct}`);
  console.log(`  got:       ${f.got}`);
}
