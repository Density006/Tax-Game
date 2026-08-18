# First Job, No Clue

**A playable crash course in Australian tax and superannuation, for anyone about to start their first job.**

Made by Nate and Isiah.

Six shifts, one bin chicken, and a final boss named Debra from Payroll who is still fairly sure the
Super Guarantee is 9.5%.

It answers one question properly: *when it comes to tax and super, what do I actually need to do when
I am ready to start my first job?*

---

## What it teaches (and where it hides the teaching)

| Shift | Game | Concepts covered |
| --- | --- | --- |
| 01 | **The TFN Heist** (swipe legit vs dodgy) | What a tax file number is, applying free through the ATO with myID / Australia Post / Services Australia, the 28 day window, the 47% no-TFN withholding rate, claiming the tax-free threshold on one job only, TFN scams, sham contracting via an ABN |
| 02 | **The Lasagne of Taxation** (live bracket lab + quiz) | Marginal vs average rates, the 2026-27 brackets, why the $18,200 tax-free threshold is not the whole story (offsets plus the automatic $1,000 deduction make about $23,867 of wages tax free), the Medicare levy and its 10c phase-in, the "sneaky 22% zone" between $37,500 and $45,000, PAYG withholding vs your final assessment, HELP repayments |
| 03 | **Payslip CSI** (find the eight planted errors) | Every line of a payslip, award and junior rates, casual loading, penalty rates, unlawful deductions, no-TFN withholding, the 12% Super Guarantee, accrued vs actually paid super, the payslip-within-one-working-day rule |
| 04 | **The Time Machine** (compounding simulator) | Super Guarantee on qualifying earnings, why overtime is still excluded, the under-18 30 hour rule, fund choice and stapling, the 15% contributions tax, LISTO, contribution caps, preservation age 60, First Home Super Saver, and a live model of what fees do to 43 years of compounding |
| 05 | **Deduction or Delusion** (sort the receipts) | The three golden rules of deductions, uniforms vs conventional clothing, travel between workplaces vs commuting, apportioning phone and laptop use, the new $1,000 standard deduction, fines, tax agent fees, working-from-home rates, lodging and non-lodgment advice |
| Boss | **Debra From Payroll** (15 questions, 3 lives) | Everything above, under pressure |
| Bonus | **The Toolbox** | An eight step first-job checklist, junior minimum wages by age (with the FWC change coming on 1 December 2026), an age-aware payslip calculator (gross, PAYG, net, super, annual projection) that warns you if your rate is under your legal minimum, a numbers cheat sheet, and links to the ATO, Fair Work and Moneysmart |

The maths is real, not hand-waved: `js/tax.js` implements the bracket calculation, the Low Income Tax
Offset taper, the Medicare levy phase-in, marginal rate composition, PAYG withholding by pay cycle,
Super Guarantee on qualifying earnings (so excluding overtime), the junior minimum wage scale by age,
and a month-by-month compounding projection net of fees and contributions tax.

## Deploying to Vercel from GitHub

This is a static site with **no build step and no dependencies**, so deployment is about as simple as
it gets:

1. Push this repository to GitHub.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command empty and Output Directory as the repository root.
4. Deploy.

`vercel.json` only sets `cleanUrls` and a couple of cache headers, so nothing else needs configuring.
Every push to the branch redeploys automatically.

## Running it locally

There is no bundler, but the app uses ES modules, so it needs to be served over HTTP rather than
opened as a `file://` URL:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

## Project structure

```
index.html            shell, HUD, and a no-JavaScript fallback that still answers the question
vercel.json           cleanUrls plus cache headers
css/base.css          design tokens, reset, buttons, toasts, confetti, print styles
css/game.css          screens, the two characters, and each minigame
js/app.js             hash router, title screen, shift board, certificate
js/tax.js             the tax and super engine (brackets, LITO, Medicare, PAYG, SG, compounding)
js/data.js            all content: cards, quizzes, payslip traps, deductions, boss questions, jokes
js/state.js           XP, streaks, completion, saved to localStorage
js/audio.js           WebAudio sound effects, generated in code, no audio files
js/fx.js              confetti, toasts, damage numbers, count-up animations
js/ui.js              DOM helpers, Bruce and Debra as inline SVG, shared layout pieces
js/levels/*.js        one module per shift, lazy loaded on navigation
```

No analytics, no cookies, no network calls except the Google Fonts stylesheet. Progress lives in the
player's own `localStorage`.

## Accuracy and the boring disclaimer

Figures are for the **2026-27 Australian financial year** and assume a single resident with no
dependants: 15% on income from $18,201 to $45,000, 30% to $135,000, 37% to $190,000 and 45% above,
a 2% Medicare levy, a 12% Super Guarantee, a 15% contributions tax, a $32,500 concessional cap and a
$26.44 national minimum wage.

Under 21 the legal minimum wage is a percentage of the adult rate set by your age, so the game teaches
that too: award-free it runs from 36.8% under 16 ($9.73 an hour) to 97.7% at 20 ($25.84), the 25%
casual loading goes on top of the junior rate, and retail and fast food awards use their own scale
(45 to 50% under 16, then 50, 60, 70, 80 and 90% by birthday) applied to a higher adult base. From
1 December 2026 the Fair Work Commission is phasing junior rates out for 18 to 20 year olds in the
retail, fast food and pharmacy awards, with the full adult rate after six months of service. Nothing
changes for under 18s.

The **$18,200 tax-free threshold has not moved since 2012**, and the game says so. What has changed is
what stacks on top: the Low Income Tax Offset takes the nil-tax point to $22,867 of taxable income, the
automatic $1,000 standard deduction lifts that to roughly $23,867 of actual wages, and the new $250
Working Australians Tax Offset raises it again from 2027-28.

Everything was checked against the official sources for 2026-27, which brought in several changes:
the second bracket fell from 16% to 15% on 1 July 2026 (and is legislated to reach 14% on 1 July
2027), contribution caps rose to $32,500 and $130,000, payday super replaced the quarterly deadlines
with a 7 business day rule and replaced "ordinary time earnings" with "qualifying earnings" as the
super base (overtime is still excluded), the HELP threshold moved to $69,528, and a standard $1,000
work-related expenses deduction replaced the old $300 no-receipts rule.

Rates and thresholds keep moving. Medicare levy low-income thresholds are indexed a year in arrears,
so the ones here ($28,011 shading in to $35,013) are the latest published. PAYG numbers are
estimates: real payroll uses the ATO withholding schedules, which round differently.

This is general educational information and comedy, **not personal financial or tax advice**. The
authoritative sources are [ato.gov.au](https://www.ato.gov.au),
[fairwork.gov.au](https://www.fairwork.gov.au) and [moneysmart.gov.au](https://moneysmart.gov.au).

## Accessibility notes

Keyboard playable throughout (arrow keys drive the swipe deck and the receipt sorter), visible focus
styles, `aria-live` feedback, real buttons rather than clickable divs, `prefers-reduced-motion`
respected, and no horizontal scrolling down to 390px wide.
