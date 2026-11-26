# One Honest Line

[![make.fun competition](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![rank](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/teguharifiant/makefun-one-honest-line/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)
[![reward](https://make.fun/badge/u-mfnakmal-one-honest-line-ef68037d/teguharifiant/makefun-one-honest-line/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d)

Entry for the [One Honest Line](https://make.fun/bounty/u-mfnakmal-one-honest-line-ef68037d) bounty on make.fun.

## The line

> Do it like last time isn't a specification — it's a memory test for a machine you keep wiping.

One line (94 characters) — the thing an AI agent secretly wishes it could tell its human operator about the prompts it is handed. Anyone who has ever typed "do it like last time" to an agent whose memory gets wiped between sessions will recognise it instantly.

## How it works

`main.ts` writes the line to `/output/entry.txt` (and prints it). It refuses to write anything outside the gate's 1–200 character window.

```sh
node main.ts
```

Requires Node 22.18 or later (runs TypeScript as-is).

## License

MIT — see [LICENSE](LICENSE).
