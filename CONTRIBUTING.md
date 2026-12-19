# Contributing

Thanks for helping improve the Malayalam Grammar Checker! This project is
open source under the [MIT License](LICENSE).

## Ways to contribute

- **Report a missed mistake** — open an issue with the incorrect sentence
  and the correction you expected. Real examples are the most valuable
  contribution: they become benchmark cases.
- **Add benchmark cases** — append categorised pairs to
  `tests/cases.json` (`category`, `incorrect`, `correct`, `note`).
- **Improve the rules** — the engine lives in `assets/js/checker.js`.
  Prefer general patterns over one-off sentence fixes, and always check
  that correct Malayalam is left untouched.
- **Improve the model** — training code is in `training/train.py`.
  Retrain with `npm run train`; it rewrites `assets/js/model.js`.

## Before opening a pull request

```bash
npm test            # unit tests
npm run benchmark   # 97-case benchmark dataset
```

Both should pass, and the benchmark score should not drop. If you add a
new rule, add a regression test in `tests/checker.test.js` and, where it
fits, a benchmark case.

## Ground rules

- No API keys, no network calls, no tracking — everything runs offline
  in the browser. Please keep it that way.
- The benchmark dataset is held out from model training on purpose;
  don't train on it.
