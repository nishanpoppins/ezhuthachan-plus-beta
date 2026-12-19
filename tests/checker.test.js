const test = require("node:test");
const assert = require("node:assert/strict");
const checker = require("../assets/js/checker.js");

test("fixes common misspellings", () => {
  assert.equal(checker.correct("അദ്ധ്യാപകൻ സ്ക്കൂൾ പോയി."),
    "അധ്യാപകൻ സ്കൂളിലേക്ക് പോയി.");
});

test("fixes spacing and punctuation", () => {
  assert.equal(checker.correct("ഞാൻ പോയി .അവൻ വന്നു.."),
    "ഞാൻ പോയി. അവൻ വന്നു.");
});

test("removes a repeated word", () => {
  assert.equal(checker.correct("ഞാൻ ഞാൻ പോയി."), "ഞാൻ പോയി.");
});

test("joins കുറിച്ച് to the previous word", () => {
  assert.equal(checker.correct("അതിനെ കുറിച്ച് പറഞ്ഞു."),
    "അതിനെക്കുറിച്ച് പറഞ്ഞു.");
});

test("adds a missing full stop", () => {
  assert.equal(checker.correct("ഞാൻ വീട്ടിൽ പോയി"), "ഞാൻ വീട്ടിൽ പോയി.");
});

test("clean text has no issues and scores 100", () => {
  const text = "ഞാൻ ഇന്ന് വീട്ടിൽ പോയി. അവൻ നാളെ വരും.";
  assert.deepEqual(checker.check(text), []);
  assert.equal(checker.score(text), 100);
});

test("stats counts words and sentences", () => {
  const s = checker.stats("ഞാൻ പോയി. അവൻ വന്നു.");
  assert.equal(s.words, 4);
  assert.equal(s.sentences, 2);
});

/* ---- v2: full-sentence correction, no API ---- */

test("corrects a full messy Malayalam paragraph", () => {
  assert.equal(
    checker.correct("ഞാൻ ഇന്നലെ സ്ക്കൂൾ പോയി . അദ്ധ്യാപകൻ ഒരു പ്രശനം പറഞ്ഞു.. " +
      "പക്ഷെ എനിക്ക് അത് മനസ്സിലായില്ല .അവന്‍ വീട്ടില് പോയി"),
    "ഞാൻ ഇന്നലെ സ്കൂളിലേക്ക് പോയി. അധ്യാപകൻ ഒരു പ്രശ്നം പറഞ്ഞു. " +
      "പക്ഷേ എനിക്ക് അത് മനസ്സിലായില്ല. അവൻ വീട്ടിൽ പോയി.");
});

test("sandhi: joins ആണ് / ഉണ്ട് / ഉം to the previous word", () => {
  assert.equal(checker.correct("അവൻ നല്ല കുട്ടി ആണ്. സമയം ഉണ്ട്. അവൻ ഉം അവൾ ഉം വന്നു."),
    "അവൻ നല്ല കുട്ടിയാണ്. സമയമുണ്ട്. അവനും അവളും വന്നു.");
});

test("verb forms: present, past, future, infinitive", () => {
  assert.equal(checker.correct("ഞാൻ വീട്ടിൽ പോകുന്ന്. അവൾ ചായ കുടിച്ചൂ. അവൻ നാളെ വരൂം."),
    "ഞാൻ വീട്ടിൽ പോകുന്നു. അവൾ ചായ കുടിച്ചു. അവൻ നാളെ വരും.");
  assert.equal(checker.correct("അവൻ വീട്ടിലേക്ക് പോകാന് ആഗ്രഹിക്കുന്നു."),
    "അവൻ വീട്ടിലേക്ക് പോകാൻ ആഗ്രഹിക്കുന്നു.");
  assert.equal(checker.correct("ഞാൻ ഇന്നലെ വീട്ടിൽ വന്ന്."),
    "ഞാൻ ഇന്നലെ വീട്ടിൽ വന്നു.");
});

test("question sentences get a question mark", () => {
  assert.equal(checker.correct("എന്താണ് നിന്റെ പേര്. നീ എവിടെയാണ്. അവൻ വരുമോ."),
    "എന്താണ് നിന്റെ പേര്? നീ എവിടെയാണ്? അവൻ വരുമോ?");
  assert.equal(checker.correct("അവൻ എവിടെ പോയി എന്ന് എനിക്ക് അറിയില്ല."),
    "അവൻ എവിടെ പോയി എന്ന് എനിക്ക് അറിയില്ല.");
});

test("Manglish is converted to Malayalam script", () => {
  assert.equal(
    checker.correct("njan innale veettil poyi. enikku orupadu santhosham undu. nee evide aanu."),
    "ഞാൻ ഇന്നലെ വീട്ടിൽ പോയി. എനിക്ക് ഒരുപാട് സന്തോഷമുണ്ട്. നീ എവിടെയാണ്?");
  assert.equal(checker.correct("Njan keralathil aanu. Enikku malayalam ishtam aanu."),
    "ഞാൻ കേരളത്തിലാണ്. എനിക്ക് മലയാളം ഇഷ്ടമാണ്.");
});

test("English grammar and spelling", () => {
  assert.equal(
    checker.correct("i is going to school tommorow. he go to office. " +
      "they was happy. this is a apple. i dont know grammer."),
    "I am going to school tomorrow. He goes to office. " +
      "They were happy. This is an apple. I don't know grammar.");
  assert.equal(
    checker.correct("me and my friend went to the market. your welcome. " +
      "i could of done it better then him."),
    "My friend and I went to the market. You're welcome. " +
      "I could have done it better than him.");
});

test("redundant phrases and number agreement", () => {
  assert.equal(
    checker.correct("ഇന്നത്തെ ദിവസം വളരെ അധികം മഴ ഉണ്ട്. പക്ഷേ എന്നാൽ ഞാൻ പുറത്ത് പോയി."),
    "ഇന്ന് വളരെ മഴയുണ്ട്. പക്ഷേ ഞാൻ പുറത്ത് പോയി.");
  assert.equal(checker.correct("ഞാൻ ഒരു പുസ്തകങ്ങൾ വാങ്ങി."),
    "ഞാൻ ഒരു പുസ്തകം വാങ്ങി.");
});

test("correct Malayalam is left untouched (no false positives)", () => {
  const text = "ഞാൻ സ്കൂളിൽ പഠിക്കുന്നു. അവൾ നന്നായി പാടുന്നു. " +
    "ഞങ്ങൾ ഒരുമിച്ച് കളിക്കുന്നു. മഴ പെയ്യുന്നു. എനിക്ക് ഒരു സഹായം വേണം.";
  assert.equal(checker.correct(text), text);
  assert.deepEqual(checker.check(text), []);
});

test("incomplete sentence is flagged as a hint, not auto-fixed", () => {
  const issues = checker.check("എന്റെ വീട് കേരളത്തിൽ.");
  assert.equal(issues.length, 1);
  assert.equal(issues[0].type, "grammar");
  assert.equal(issues[0].suggestion, issues[0].original);
});

test("Latin words inside Malayalam become Malayalam", () => {
  assert.equal(checker.correct("ഞാൻ school പോയി. അവൻ phone വിളിച്ചു."),
    "ഞാൻ സ്കൂളിലേക്ക് പോയി. അവൻ ഫോൺ വിളിച്ചു.");
});

test("tense agrees with the time word (reported by a user)", () => {
  assert.equal(
    checker.correct("ഞാൻ ഇന്നലെ സ്കൂളിൽ പോകുവാൻ ഉണ്ട്. എനിക്ക് വളരെ സന്തോഷം ആകുന്നു. " +
      "അവിടെ എൻ്റെ കൂട്ടുകാരനെ കണ്ടിട്ട് ഞാൻ അവന് കൂടെ കളിക്കുകയാണ് ചെയ്യാം. " +
      "നാളെ ഞങ്ങൾ എല്ലാവരും കൂടി സിനിമക്ക് പോയിരുന്നു."),
    "ഞാൻ ഇന്നലെ സ്കൂളിൽ പോയിരുന്നു. എനിക്ക് വളരെ സന്തോഷമാകുന്നു. " +
      "അവിടെ എന്റെ കൂട്ടുകാരനെ കണ്ടിട്ട് ഞാൻ അവന്റെ കൂടെ കളിക്കുകയാണ്. " +
      "നാളെ ഞങ്ങൾ എല്ലാവരും കൂടി സിനിമയ്ക്ക് പോകും.");
  assert.equal(checker.correct("ഞാൻ ഇന്നലെ വീട്ടിൽ പോകുന്നു. നാളെ അവൻ വീട്ടിൽ വന്നു."),
    "ഞാൻ ഇന്നലെ വീട്ടിൽ പോയി. നാളെ അവൻ വീട്ടിൽ വരും.");
  assert.equal(checker.correct("ഇന്നലെ എനിക്ക് പോകണം."),
    "ഇന്നലെ എനിക്ക് പോകണമായിരുന്നു.");
  // Reported speech keeps its own tense.
  assert.equal(checker.correct("ഇന്നലെ അവൻ നാളെ വരും എന്ന് പറഞ്ഞു."),
    "ഇന്നലെ അവൻ നാളെ വരുമെന്ന് പറഞ്ഞു.");
});

test("narrative tense carries across sentences (reported by a user)", () => {
  assert.equal(
    checker.correct("കഴിഞ്ഞ ആഴ്ച ഞാൻ തിരുവനന്തപുരത്ത് പോകുന്നുണ്ട്. " +
      "അവിടെ ഞാൻ എൻ്റെ ചേട്ടനെ കാണും. " +
      "പിന്നെ ഞങ്ങൾ എല്ലാവരും കൂടി ബീച്ചിൽ പോയിട്ട് നല്ല കാറ്റ് കൊണ്ടു."),
    "കഴിഞ്ഞ ആഴ്ച ഞാൻ തിരുവനന്തപുരത്ത് പോയിരുന്നു. " +
      "അവിടെ ഞാൻ എന്റെ ചേട്ടനെ കണ്ടു. " +
      "പിന്നെ ഞങ്ങൾ എല്ലാവരും കൂടി ബീച്ചിൽ പോയിട്ട് നല്ല കാറ്റുകൊണ്ടു.");
  assert.equal(
    checker.correct("നാളെ ഞങ്ങൾ ബീച്ചിൽ പോയിരുന്നു. അവിടെ കാറ്റ് കൊണ്ടു. പിന്നെ വീട്ടിൽ വന്നു."),
    "നാളെ ഞങ്ങൾ ബീച്ചിൽ പോകും. അവിടെ കാറ്റുകൊള്ളും. പിന്നെ വീട്ടിൽ വരും.");
  // A new time word resets the story tense.
  assert.equal(checker.correct("കഴിഞ്ഞ ആഴ്ച ഞാൻ കൊച്ചിയിൽ പോയി. നാളെ വീണ്ടും പോകും."),
    "കഴിഞ്ഞ ആഴ്ച ഞാൻ കൊച്ചിയിൽ പോയി. നാളെ വീണ്ടും പോകും.");
});

test("all error types in one paragraph (reported by a user)", () => {
  const input =
    "ഞാൻ ഇന്നലെ സ്കൂളിൽ പോകുവാൻ ഉണ്ട്, പക്ഷെ രാവിലെ എണീട്ട് പല്ല് തേച്ച് കാപ്പി കുടിച് ഓഫീസിൽ പോയി. " +
    "അവിടെ ചെന്നപോൾ ബോസ് എന്നെ വിളിച്ച് വളരെ പ്രധാനപെട്ട ഒരു കാര്യം പറഞ്ഞ് തന്നു. " +
    "എൻ്റെ അമ്മ നല്ല രുചിയുള്ള ആഹാരം ഉണ്ടാക്കുന്നുണ്ട്, ഞാൻ അവൾ കഴിച്ചിട്ട് വളരെയധികം രുചി ഉണ്ടെന്ന് പറഞ്ഞു. " +
    "ഈ കറിയിൽ ഉപ്പ് വളരെയധികം കുറവാണ്, അതുകൊണ്ട് എനിക്ക് ഇനി വേണം ഇല്ല. " +
    "തിരിച്ച് വീട്ടിലേക്ക് വരുന്ന വഴിക്ക് ഞാൻ ഒരു ചുവന്ന നിറത്തിലുള്ള റെഡ് കാർ കണ്ടു. " +
    "പിന്നെ ഞാൻ കടയിലേക്ക് അരി വാങ്ങാൻ പോയി, പക്ഷെ കടയിൽ നിന്ന് അരി ഇല്ലായിരുന്നു. " +
    "അധ്യാപകൻ ക്ലാസ്സിൽ വന്നു, അവർ കുട്ടികളോട് പാഠം വായിക്കാൻ പറഞ്ഞു. " +
    "പക്ഷെ കുട്ടി അത് കേട്ടില്ല, അവർ ജനാലയിലൂടെ പുറത്തേക്ക് നോക്കി ഇരിക്കുകയായിരുന്നു. " +
    "നാളെ ഞങ്ങൾ എല്ലാവരും കൂടി സിനിമക്ക് പോയിരുന്നു.";
  assert.equal(checker.correct(input),
    "ഞാൻ ഇന്നലെ സ്കൂളിൽ പോയിരുന്നു, പക്ഷേ രാവിലെ എഴുന്നേറ്റ് പല്ല് തേച്ച് കാപ്പി കുടിച്ച് ഓഫീസിൽ പോയി. " +
    "അവിടെ ചെന്നപ്പോൾ ബോസ് എന്നെ വിളിച്ച് വളരെ പ്രധാനപ്പെട്ട ഒരു കാര്യം പറഞ്ഞുതന്നു. " +
    "എന്റെ അമ്മ നല്ല രുചിയുള്ള ആഹാരം ഉണ്ടാക്കുന്നുണ്ട്, ഞാൻ അത് കഴിച്ചിട്ട് വളരെയധികം രുചിയുണ്ടെന്ന് പറഞ്ഞു. " +
    "ഈ കറിയിൽ ഉപ്പ് വളരെ കുറവാണ്, അതുകൊണ്ട് എനിക്ക് ഇനി വേണ്ട. " +
    "തിരിച്ച് വീട്ടിലേക്ക് വരുന്ന വഴിക്ക് ഞാൻ ഒരു ചുവന്ന കാർ കണ്ടു. " +
    "പിന്നെ ഞാൻ കടയിലേക്ക് അരി വാങ്ങാൻ പോയി, പക്ഷേ കടയിൽ അരി ഇല്ലായിരുന്നു. " +
    "അധ്യാപകൻ ക്ലാസിൽ വന്നു, അദ്ദേഹം കുട്ടികളോട് പാഠം വായിക്കാൻ പറഞ്ഞു. " +
    "പക്ഷേ കുട്ടി അത് കേട്ടില്ല, അവൻ ജനലിലൂടെ പുറത്തേക്ക് നോക്കിയിരിക്കുകയായിരുന്നു. " +
    "നാളെ ഞങ്ങൾ എല്ലാവരും കൂടി സിനിമയ്ക്ക് പോകും.");
});

test("case: ablative source and locative placement", () => {
  assert.equal(
    checker.correct("ഞാൻ രാമുവിനോട് പേന വാങ്ങി. അത് മേശയിൽ നിന്നും വച്ചു. " +
      "പിന്നെ അവൻ്റെ വീടിന് മുൻപിൽ കുറെ കുട്ടികൾ കളിക്കുന്നത് കണ്ടു"),
    "ഞാൻ രാമുവിന്റെ അടുത്തുനിന്ന് പേന വാങ്ങി. അത് മേശയുടെ മുകളിൽ വച്ചു. " +
      "പിന്നെ അവന്റെ വീടിനു മുന്നിൽ കുറേ കുട്ടികൾ കളിക്കുന്നത് കണ്ടു.");
  assert.equal(checker.correct("ഞാൻ അവനോട് സംസാരിച്ചു."), "ഞാൻ അവനോട് സംസാരിച്ചു.");
  assert.equal(checker.correct("അത് മേശയിൽ നിന്ന് എടുത്തു."), "അത് മേശയിൽ നിന്ന് എടുത്തു.");
});
