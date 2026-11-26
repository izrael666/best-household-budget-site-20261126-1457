# Hearth &amp; Ledger — Household Budget Site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/izrael666/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/izrael666/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A working household budget site for one family — the Alvarez household, November 2026 — built as plain static files that run offline in any browser, on a desktop and on a phone.

## What it is

`Hearth &amp; Ledger` keeps a household's money in one place:

- **Dashboard** — income, spending, savings and what is left, a spending-by-category chart, bills coming up, savings goals and the latest transactions.
- **Transactions** — all 37 November entries with search and category filter, plus an add form that saves in the browser and updates every page at once.
- **Budgets** — one monthly plan per category with progress bars that turn amber past 80% and red over the plan; every plan is editable.
- **Goals** — four savings goals (emergency fund, summer trip, new sofa, college fund) with contributions that update instantly.
- **Bills** — eleven recurring bills in due-date order; mark each paid or unpaid.
- **Reports** — September to November side by side, a day-by-day balance line, and where November's money went.

Every figure is real and consistent across pages: $7,200.00 income, $3,862.14 spending and $800.00 saved so far in November, against a $4,290.00 plan.

## How it runs

Serve `app/` with any static server and open `index.html` — no build step, no network request, nothing fetched from another origin:

```sh
cd app && python3 -m http.server 8080
```

Hand the entry in with the program at the root:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored library. Two runs write byte-identical output.

## License

MIT. See [LICENSE](LICENSE).
