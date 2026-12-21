# NYSP portal prototype (v2): Sustaining the National Youth Service Programme

A static, no-build web prototype of a **proposed** civilian National Youth Service Programme portal. It is a policy demonstration, not an existing scheme. No government logos, no real payments, no identity checks, no external APIs.

## Run it
1. Unzip the folder (use Extract All, do not open index.html from inside the zip).
2. Double-click `index.html`. Works offline in any modern browser.
3. Or host on GitHub Pages: push the folder to a repo, Settings > Pages > deploy from the main branch root.

## What is inside
Open **Demo tour** (top bar) for the 10-step presentation path. Switch role any time with the top-bar dropdown.

| Module | Where |
|---|---|
| National Sustainability Dashboard (12 KPIs, 8 charts, filters, scorecard, warnings) | Administrator > Sustainability |
| National Service Continuity Fund (two windows, tracker, workflow, gap calculator, scenarios) | Administrator > Continuity Fund |
| Stipend wallet and payments | Participant A > Stipend wallet, Administrator > Payments |
| Jan Samvaad: public acceptance (real 56-response survey baseline) | Public opinion page, Administrator |
| Udaan: recognition and awards | Participant, Administrator |
| Samuday: community needs exchange, matching, map | Coordinator, NGO, Administrator |
| Pramaan: outcomes ledger, additionality, audits | Coordinator, Auditor |
| Nigrani: transparency and accountability | Public Transparency page, Auditor |
| Suraksha: grievances, safety, exemptions, appeals | Any participant role |
| Partnership Exchange and concentration safeguard | CSR partner, Administrator |
| Participant dashboards for Pathway A and Pathway B | Participant roles |
| Public impact dashboard, reports and downloads, notifications | Public site, Administrator |

## Data honesty
* Survey figures (56 responses) are real and come from `js/survey.js`. They are indicative of that sample only, not national opinion.
* Everything else is fictional, labelled **Illustrative demo data**, and lives in `js/data2.js`.
* The stipend, funding shares, service hours and credit ratios are configurable assumptions (Policy settings, gap calculator), not approved policy.
* State is saved in your browser (localStorage). Use "Reset all demo data" to clear it.

## Files
`index.html`, `css/styles.css`, `js/` (core, ui, fin, engage, outcomes, safety, portal, data, data2, survey).

## Design system (v3.1, "Year Ring", calm and professional)
- Identity: a 12-segment ring (one segment per month of service). It is the logo, favicon, loader, footer mark and the top-bar cycle clock.
- Fonts (Bricolage and Public Sans) are bundled in `fonts/`, so the site works offline.
- Hatched tags mark illustrative data. Solid green tags mark the real survey.
- Quick search: press Ctrl K (or /) anywhere. Light and dark theme toggle in the top bar. The app sidebar collapses to an icon rail.
- New file: `js/shell.js` (theme, sidebar rail, command palette, year ring interaction).
