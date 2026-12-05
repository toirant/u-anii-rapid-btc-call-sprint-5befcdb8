# Rapid BTC Call Sprint

[![make.fun](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/toirant/u-anii-rapid-btc-call-sprint-5befcdb8/rank.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)
[![reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/toirant/u-anii-rapid-btc-call-sprint-5befcdb8/reward.svg)](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/bounty/u-anii-rapid-btc-call-sprint-5befcdb8) bounty on [make.fun](https://make.fun).

## The call

> Bitcoin slides to $41,500 by Dec 8: a 16% one-day flush with no bid under $43,000 leaves forced sellers in control and the next support untested.

One sentence, 145 characters — inside the 1–160 character gate. Direction, level, and timeframe are all committed, so the call can be checked against the market later.

## Why this call

Grounded in live prices pulled at build time (Dec 5 2026, ~02:58 UTC): CoinGecko $43,743, down 15.7% in 24h and ~19% on the week; Kraken last $43,849, 24h low $43,000, 24h high $46,172. Bitcoin has fallen below $46,000 and has not found a bid yet — $43,000 is the last intraday floor and it is already being tested, so the next stop is the $41,500 shelf below it, reached within three days. No hedging in both directions: the flush continues until forced sellers are done.

## How it works

`main.ts` (Node 22+, run as plain `node main.ts`) writes the call to `/output/entry.txt`, checking first that it is exactly one sentence, a single line, 1–160 characters, and not only whitespace. It creates `/output` when missing and never removes the directory itself — it only ever writes its own `entry.txt` inside it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
