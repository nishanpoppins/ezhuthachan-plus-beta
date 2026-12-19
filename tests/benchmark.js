'use strict';

const cases = require('./cases.json');
const checker = require('../assets/js/checker.js');

let pass = 0;
const failures = [];

for (const testCase of cases) {
  const got = checker.correct(testCase.incorrect);
  if (got === testCase.correct) {
    pass += 1;
  } else {
    failures.push({ ...testCase, got });
  }
}

console.log(`Total: ${cases.length}`);
console.log(`Pass: ${pass}`);
console.log(`Fail: ${failures.length}`);

for (const failure of failures) {
  console.log('');
  console.log(`[${failure.category}]`);
  console.log(`  incorrect: ${failure.incorrect}`);
  console.log(`  expected:  ${failure.correct}`);
  console.log(`  got:       ${failure.got}`);
}
