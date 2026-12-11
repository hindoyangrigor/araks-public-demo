# ARAKS Multi-Exchange Market Intelligence · Public Demo

**G10 CP068 · PARTIAL · simulated scenarios**

ARAKS is an Armenian-first market research dashboard for Binance, Bybit and MEXC. The dashboard demonstrates separate Spot and perpetual Futures scopes, a coverage funnel, liquidity walls, buying and selling pressure, pressure-to-price response, independent Role Reversal tracks, and category filters. Choose a market, load its example scan, and inspect a row's stage history. Search, category and metric sorting are interactive.

## Run the showcase

Open `index.html` in Chrome. The demo can also run from any static site folder. For GitHub Pages, place these files at the selected publishing root. Relative assets and `.nojekyll` support project sites. The page has no service dependency, exchange access, analytics, credential input, or checkout.

The demo uses the real dashboard's HTML structure and styling. Its separate browser script reads hand-authored, fictitious scenarios from `fixtures.js`. The displayed priority and stage labels are scripted examples. Sorting orders the supplied values. An example showing strong buying and almost flat price is under **Binance → Spot → Price response**. The two independent Role Reversal examples are under **Binance → Futures → Role Reversal**. The MEXC Futures scenario shows unavailable coverage. No private mathematical engine, native signal algorithm, real market tape, or production backend is distributed here.

## Full edition

The full system pairs the HTML dashboard with a loopback Python service, independent exchange adapters, bounded scan state and native JavaScript research kernels. It implements adaptive screening and deep routes, coverage accounting, contextual metrics, and descriptive ranking. CP068 retains **PARTIAL** status. Role Reversal qualification is limited to eligible Binance USD-M USDT perpetuals. CP068 has bounded wall observations for Binance and Bybit Spot and supported perpetual markets and for MEXC Spot. MEXC Futures wall qualification remains open. Matched historical Spot flow and response are available on Binance. Equivalent Bybit and MEXC flow remains unavailable. Observations do not establish profitability or predictive EDGE.

In prior real-data Chrome testing, Spot screening succeeded for 530 of 539 Binance, 381 of 381 Bybit and 1209 of 1209 MEXC instruments. Deep automatic analysis stopped at the request budget. CP068 source regression and an independent numerical oracle agreed with the preserved source baseline. The static demo's test results are reported separately in the edition validation report.

The full version is available for professional evaluation, commercial licensing, and custom software development.

Contact: [hindoyangrigor@gmail.com](mailto:hindoyangrigor@gmail.com)
