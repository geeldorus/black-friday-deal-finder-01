# Deal Radar — Real Black Friday Deals

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![black-friday-deal-finder-01 rank](https://make.fun/badge/black-friday-deal-finder-01/geeldorus/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![black-friday-deal-finder-01 reward](https://make.fun/badge/black-friday-deal-finder-01/geeldorus/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday deal finder with real deals, checked the same day. Every deal
on the board is a real product at a real store — sale price, usual price,
discount, a link to the product at that store, when the price was checked and
where it was read — plus an honest verdict: NEW LOW (all-time low), STRONG
DEAL (a big verified cut) or FAIR DEAL (a real cut, but a modest one).

## What it does

- **36 verified deals** from Amazon, Best Buy, Walmart and Target, across
  TVs, laptops, audio, gaming, smart home, wearables, tablets, phones, home
  and PC parts — all prices read in a deals source that names the store on
  28 November 2026. Nothing invented, nothing carried over from an older
  sale. 9 are all-time lows, 21 are strong deals, 6 are fair deals — the
  verdict is honest, not flattering.
- **Search, filters and sorting** — search by product, filter by category,
  store and minimum discount (25%+, 40%+, 50%+), sort by biggest discount,
  most dollars saved, lowest price or best verdict.
- **A page for every deal** with the full price maths, the verdict explained,
  and — where the same product sells at several stores — a same-product
  comparison (AirPods Pro 3: $149 at Amazon, Best Buy and Walmart).
- **Phone layout** — the list collapses to one column and the controls stack.

## How the prices were checked

Each deal was found in a published deals roundup or live price check that
names the store (The Shortcut, 9to5Toys, CNN Underscored, WIRED,
TradingView / Benzinga, BuzzFeed, iClarified, GameGavel, BeeBulletin, or a
live price check on 27 November), and cross-checked where a second source
agreed. Deals that could not be verified, or whose store was not named, were
left out. Prices move fast on Black Friday weekend — the store's own page is
the final word, and the site says so on every page.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

No build step, no network at runtime — the site is plain static files under
`app/`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`, the kit's copy, unchanged).

## License

MIT — see [LICENSE](LICENSE).
