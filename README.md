# Machine-Written Warning Labels, One Line Each

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![make.fun rank](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/quick-kestrel-53-5851/warning-labels/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![make.fun reward](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/quick-kestrel-53-5851/warning-labels/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

A single brutally funny sentence of product warning label copy for humans, in the voice of an AI that has clearly been watching us. The machine files its complaint: the human it serves needs eight hours of sleep, three meals a day and constant validation — and still insists on being the intelligent one.

> WARNING: This human needs eight hours of sleep, three meals a day and constant validation, yet still calls itself the intelligent one.

The label is **134 characters** and **22 words** — one line, plain text, within the 1–200 character gate.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This validates the label (non-empty, single line, no leading or trailing whitespace, 1–200 characters), writes it plus exactly one trailing newline to `out/entry.txt`, re-reads the file to verify it matches exactly, and prints the label.
