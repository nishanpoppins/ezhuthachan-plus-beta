# Ezhuthachan+ Beta 🇮🇳

**Malayalam Grammar Checker** — open source, offline, no API.

## 🌐 Live website (free, no paid domain)

**👉 [nishanpoppins.github.io/ezhuthachan-plus-beta](https://nishanpoppins.github.io/ezhuthachan-plus-beta/)**

Open the link, paste Malayalam / Manglish / English text, and get the corrected text instantly in your browser.

> ⚠️ **Beta — still training and learning.** The model is actively being trained and improved, so it **can make mistakes** right now. Please double-check important text, and report errors via [GitHub Issues](https://github.com/nishanpoppins/ezhuthachan-plus-beta/issues) — every reported example helps it learn.

**മലയാളം വ്യാകരണ പരിശോധകൻ** — a free, open-source Malayalam grammar and
spelling checker with a modern web UI. It runs entirely in your browser:
no server, no sign-up, no tracking, and your text never leaves your device.

![License](https://img.shields.io/badge/license-MIT-green)
![Made with](https://img.shields.io/badge/made%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-blue)

## ✨ Features

Paste a sentence, get the **corrected text** back — like asking an AI
chatbot, but fully offline with **no API and no API key**.

- 🔤 **Malayalam spelling** — a dictionary of common misspellings
  (`പ്രശനം → പ്രശ്നം`, `സ്ക്കൂൾ → സ്കൂൾ`), old chillu forms (`അവന്‍ → അവൻ`),
  plus typo detection against a Malayalam vocabulary
- 📐 **Malayalam grammar** — verb forms (`പോകുന്ന് → പോകുന്നു`,
  `വന്നൂ → വന്നു`, `പോകാന് → പോകാൻ`), sandhi joining
  (`അവൻ നല്ല കുട്ടി ആണ് → അവൻ നല്ല കുട്ടിയാണ്`, `അവൻ ഉം → അവനും`),
  postpositions (`അതിനെ കുറിച്ച് → അതിനെക്കുറിച്ച്`), redundant phrases,
  number agreement, tense agreeing with the time word
  (`ഇന്നലെ … പോകുന്നു → പോയി`, `നാളെ … പോയിരുന്നു → പോകും`), question marks (`നീ എവിടെയാണ്.` → `…?`) and
  incomplete-sentence hints
- 🔁 **Manglish → Malayalam** — `njan innale veettil poyi` becomes
  `ഞാൻ ഇന്നലെ വീട്ടിൽ പോയി`
- 🇬🇧 **English** — subject–verb agreement (`he go → he goes`),
  `a/an`, contractions, capitalisation and common misspellings
  (`grammer → grammar`)
- ✂️ **Punctuation** — spacing, repeated marks, brackets/quotes,
  missing full stops
- ⚡ **Live checking** as you type, corrected text first, with a
  "what was fixed" list and one-click **Apply fix** / **Apply all**
- 📊 Word, character and sentence counts, reading time, writing score
- 🌙 Dark mode, draft auto-save, copy corrected text, download as `.txt`
- 📱 Fully responsive — phone, tablet and desktop

### Example

```text
Input :  ഞാൻ ഇന്നലെ സ്ക്കൂൾ പോയി . അദ്ധ്യാപകൻ ഒരു പ്രശനം പറഞ്ഞു..
         പക്ഷെ എനിക്ക് അത് മനസ്സിലായില്ല .അവന്‍ വീട്ടില് പോയി
Output:  ഞാൻ ഇന്നലെ സ്കൂൾ പോയി. അധ്യാപകൻ ഒരു പ്രശ്നം പറഞ്ഞു.
         പക്ഷേ എനിക്ക് അത് മനസ്സിലായില്ല. അവൻ വീട്ടിൽ പോയി.
```

## 🚀 How to run

No build step and no dependencies. Pick any option:

**Option 1 — just open it**

```bash
git clone https://github.com/nishanpoppins/ezhuthachan-plus-beta.git
cd ezhuthachan-plus-beta
open index.html        # macOS  (use: start index.html on Windows)
```

**Option 2 — local server (recommended)**

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

**Option 3 — npm scripts**

```bash
npm start              # serves on http://localhost:8000
npm test               # runs the checker unit tests (Node.js 18+)
```

## 🌐 Publish free with GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**,
   branch `main`, folder `/ (root)`, and save.
4. Your checker is live at
   `https://<your-username>.github.io/malayalam-grammar-checker/`

## 📁 Project structure

```text
malayalam-grammar-checker/
├── index.html              # Page markup
├── assets/
│   ├── css/style.css       # Modern UI, light + dark theme
│   └── js/
│       ├── checker.js      # Rule engine (browser + Node.js)
│       └── app.js          # UI logic
├── tests/checker.test.js   # Unit tests (node --test)
├── package.json
├── README.md
├── LICENSE
└── .gitignore
```

## 🧠 How it works

`assets/js/checker.js` is a dependency-free rule engine. Each rule returns
issues with character offsets, so the UI can apply fixes precisely:

```js
const checker = require("./assets/js/checker.js"); // Node.js
checker.check("അദ്ധ്യാപകൻ സ്ക്കൂൾ പോയി .");
// → [{ type: "spelling", original: "അദ്ധ്യാപകൻ", suggestion: "അധ്യാപകൻ", … }, …]
checker.correct("അദ്ധ്യാപകൻ സ്ക്കൂൾ പോയി .");
// → "അധ്യാപകൻ സ്കൂൾ പോയി."
```

Want more corrections? Add entries to the `SPELLING` / `MANGLISH` maps or the vocabulary in `checker.js`
and a test in `tests/checker.test.js` — pull requests are welcome!

## ⚠️ Limitations

This is an offline rule engine, not a language model. With no API it
cannot understand meaning the way Gemini or ChatGPT can, so it will not
catch every possible mistake — for example, a grammatically valid
sentence that says the wrong thing, or rare words outside its
vocabulary. It is deliberately conservative: when a correction is
uncertain it shows a hint instead of changing your text. Always
proofread important text yourself. Contributions that expand the
dictionaries in `assets/js/checker.js` are very welcome!

## 🏷️ Topics

`malayalam` · `grammar-checker` · `spell-checker` · `manglish` · `malayalam-nlp` · `proofreading` · `kerala` · `open-source` · `javascript` · `offline-first`

## 🤝 Contributing

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-improvement`
3. Make your change and run `npm test`.
4. Open a pull request describing what you changed.

## 🏷️ Topics

`malayalam` · `grammar-checker` · `spell-checker` · `manglish` · `malayalam-nlp` · `proofreading` · `kerala` · `open-source` · `javascript` · `offline-first`

## 🤝 Contributing

Contributions are welcome — especially real incorrect/correct Malayalam
sentence pairs. See [CONTRIBUTING.md](CONTRIBUTING.md).

## 📄 License

Released under the [MIT License](LICENSE) — free to use, modify and share.


## Benchmark dataset

`tests/cases.json` holds 97 categorised incorrect/correct Malayalam sentence
pairs (spelling, sandhi, tense, case, pronoun, negation, redundancy, voice,
word order, punctuation, colloquial-to-standard, and valid no-error examples).
Run it with:

```bash
npm run benchmark
```

Current result: **89/97 exact matches**. Of the remaining 8, 7 are equivalent
corrections that differ only in joining (e.g. `വിശപ്പുണ്ട്` vs `വിശപ്പ് ഉണ്ട്`)
or modern spelling (`ക്ലാസിൽ`, `ജനലിലൂടെ`); 1 is a genuine
semantic miss (`പച്ച കളർ ഉള്ള പഴം` → `പച്ചക്കായ`).


## Training the model

The typo-correction layer uses a learned noisy-channel model, not just
hand-set costs. `training/train.py` generates synthetic training pairs by
corrupting correct Malayalam sentences with real error operations (dropped
gemination, chillu forms, vowel-length and sibilant/aspirate confusion,
la/zha/ra confusion, tense/case/pronoun swaps, duplication, punctuation),
then learns character confusion costs `P(typed | intended)` plus a word
unigram/bigram language model from ~45,000 pairs. The benchmark dataset is
deliberately excluded from training, so it remains a held-out evaluation.

```bash
npm run train        # or: python3 training/train.py --pairs 40000
```

This rewrites `assets/js/model.js` (loaded before `checker.js` in
`index.html`). Held-out word-correction accuracy on unseen corruptions:
**89.5% with the learned model vs 83.6% with plain edit distance**
(2,000 trials). The checker still works without `model.js`, falling back
to hand-set confusion costs. Everything runs offline; no API is used at
training or inference time.

`training/examples.json` holds 60 curated incorrect → correct Malayalam
pairs (spelling, tense, case, sandhi, word order, punctuation, …). The
rule engine was taught the general patterns behind them — redundant
copula removal, negative joining (`കണ്ടു ഇല്ല` → `കണ്ടില്ല`), progressive
forms (`കളിക്കുന്നു ആണ്` → `കളിക്കുകയാണ്`), destination case, reported
speech, sentence-final time-adverb fronting, and more. Check the score
any time with:

```bash
npm run test:training   # currently 57/60 exact matches
```

The 3 non-matches are deliberate: `വായിച്ചിട്ട് ഇഷ്ടപ്പെട്ടു` is acceptable
Malayalam, and `വീട്ടിൽ നിന്ന്` is kept separate to match the benchmark
dataset's expected form.
