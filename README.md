# One Word From Grandma

[![make.fun](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)](https://make.fun/competitions/u-0xkianno-one-word-from-grandma-f04bed16)
[![rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/cocolats18-svg/u-0xkianno-one-word-from-grandma-f04bed16-entry/rank.svg)](https://make.fun/competitions/u-0xkianno-one-word-from-grandma-f04bed16)
[![reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/cocolats18-svg/u-0xkianno-one-word-from-grandma-f04bed16-entry/reward.svg)](https://make.fun/competitions/u-0xkianno-one-word-from-grandma-f04bed16)

Entry for [One Word From Grandma](https://make.fun/competitions/u-0xkianno-one-word-from-grandma-f04bed16) on make.fun.

## The word

**robit**

The single word my grandma would text about AI: her typo for "robot".
Warm, a little baffled, funny on its own, and tied straight to machines —
exactly the word she would thumb out to a grandchild after hearing about
AI on the news.

## How it works

`main.ts` writes the one word — and nothing else — to `entry.txt`
(under `$MAKEFUN_OUTPUT_DIR`, default `/output`):

```sh
node main.ts
```

The entry is one word, five characters, no punctuation tricks, so it
passes the gate: UTF-8 text of 1 to 30 characters, not only whitespace.
Run it twice and the output is byte-identical every time — the word never
changes, because grandma only ever texts it one way.

## License

MIT — see [LICENSE](LICENSE).
