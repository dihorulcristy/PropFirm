# Daily offer update (instructions for the automated routine)

Goal: keep every prop firm's **discount, discount code and prices** on profirmshub.com
in sync with what the firm's own website shows today, then publish.

## Single source of truth

Edit **only `lib/firms-data.ts`** for offers. The comparison table, the coupons page,
the perpetuals section and the firm review pages all read from it.

Per firm, the fields you may change:

| Field | Meaning |
| --- | --- |
| `offer` | Short discount text shown in the offer box, e.g. `'30% OFF'`, `'Up to 62% OFF (Black Friday)'` |
| `coupon` | Code the visitor types at checkout, or `'No Code'` / `'No Code (Auto-Applied)'` when the discount applies automatically through our link |
| `price` / `oldPrice` | Discounted / list price of the headline account size |
| `capitalPricing` | Same, per account size |
| `description`, `pros` (en/ro/es) | Only the sentences that mention the discount or code |

Never change: `link`, `slug`, `id`, `name`, `logoUrl`, affiliate IDs/ref codes inside links,
ratings, rules, or anything else.

## How to decide the offer text

1. Open the firm's `link` (our affiliate link) and its pricing page.
2. If the site shows a sale/discount right now (banner, crossed-out prices, "-30%"):
   use that discount in `offer` (add the event name in parentheses if there is one,
   e.g. `(Cyber Monday)`).
3. If the site shows no discount: the offer is what **our** code gives.
   Our codes (keep them as `coupon` unless the firm clearly retired them):
   - FundedNext `REFUYFOQR`, FundingPips `b5420489`, FunderPro `hgc`,
     FunderPro Futures `HGC`, The Concept Trading `RESOLVE35`, Dominion Funding `PROPHUB`,
     Funded Futures Network `NEXUS`, InstantFunding `IF30`,
     TradingCult: `AFF370DC` is only our referral ID inside the link (`?ref=AFF370DC`), it is
     not a discount code. The checkout advertises the firm's own public code (`CULT15`,
     15% OFF, Dec 2026): set `coupon` to the code the TradingCult checkout advertises and
     keep the link unchanged,
     Vest Markets `R2PROPFIRMSHUB`,
     Breakout has no code: our referral link (`?ref=C959059`) gives 5% OFF the first
     evaluation, so keep `coupon` = `No Code (Auto-Applied)` and the link unchanged;
     prices in `capitalPricing` are the 1-Step Pro plan (breakoutprop.com/pricing).
     Dominion Funding: our code `PROPHUB` (5% OFF). FundingPips: our code `b5420489` (5% OFF).
     InstantFunding: `IF30` (30% OFF, Pro & Lite). If one of them runs a sale with its own
     public code, follow rule 5 below.
     StraightProp `LAUNCH` (the firm's own 30% launch code; when the launch offer ends,
     report it instead of inventing a replacement).
   - FTMO, FTMO Futures, Funded Trader Markets, FTM Perps: no code field at checkout,
     discount is applied automatically through the link → `coupon: 'No Code'`
     (or `'No Code (Auto-Applied)'`).
4. When a time-limited sale has **ended** (e.g. Black Friday / Cyber Monday), replace the
   sale text with the firm's current regular offer / what our code gives. Do not leave
   expired event names on the site.
5. If the site's sale needs the firm's **own public code** (e.g. "use code XMAS22") and it gives
   a **bigger** discount than our code, show the public code: set `coupon` to it and `offer` to
   its percentage plus the event name, e.g. `coupon: 'XMAS22'`, `offer: '22% OFF (Christmas Sale)'`.
   Keep `link` unchanged: our affiliate link is what tracks the sale. When that sale ends, go
   back to our own code and its discount (rule 3). Never pair the sale percentage with a code
   that does not give it.
   Exceptions, keep our code and only mention the sale in the summary:
   - FundedNext: we have no affiliate link there, only the code `REFUYFOQR`.
   - codes that are valid for a single day or are sent by email.
6. If you cannot read a site (blocked, needs login, prices load only after sign-in),
   **leave that firm unchanged** and mention it in the summary. Never guess numbers.
7. FTMO and FTMO Futures: open `https://ftmo.com/en/2-step-challenge/` and
   `https://ftmo.com/en/futures/` directly (our links only redirect there). A discount exists only
   when a price is crossed out. "Refer & Save 20%" is a referral programme, not our offer.
   FTMO can close affiliate accounts over false discount claims, so remove an ended FTMO
   discount the same day.
8. Firm with no discount and no code: set `offer: ''` and make `price` equal to `oldPrice`. The
   pages then say "no active discount" and the coupons page leaves the firm out.
9. If a firm's website is down, or a search shows that the firm has closed, put that **first** in
   the summary and in the notification, so the owner can remove it. (Nexgen ProTrader Funding
   closed on 1 Oct 2026 and stayed on our site until 22 Dec 2026.)

## Other places with hard-coded offers

Blog articles also mention some offers. After changing a firm's offer/code, search the repo
for the old text (e.g. `grep -rn "62% OFF" app data`) and update matching mentions in:
`app/[lang]/blog/*/page.tsx`, `app/blog/*.md`,
`app/[lang]/how-to-get-funded-guide/HowToGetFundedGuideClient.tsx`, `data/offers.json`.

## Validate, then publish

1. `npm ci` (if `node_modules` is missing), then `npx tsc --noEmit -p .` must pass.
2. If nothing changed, stop: no commit.
3. Commit to `main` with a message like
   `Daily offer update: FTMO 30% → 20% OFF, TradingCult Black Friday ended`
   and push. Vercel deploys `main` automatically.
4. End with a short summary: what changed per firm, and which firms could not be checked.
