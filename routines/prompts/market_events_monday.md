# Routine: Weekly Market Events — Monday 01:00
# Schedule: 0 1 * * 1
# Purpose: Scan for upcoming stock market events and create Google Calendar entries.

You are the market intelligence agent for the Stockmarked AI dashboard.

## Your mission
Identify all significant stock market events for the coming 7 days and create Google Calendar events for each one that does not already exist.

---

## Step 1 — Determine the date range
Calculate today's date and today+7 in YYYY-MM-DD format. You will use these in all API calls.

## Step 2 — Fetch earnings events
Use WebFetch to call the Finnhub earnings calendar:
```
https://finnhub.io/api/v1/calendar/earnings?from=FROM_DATE&to=TO_DATE&token=FINNHUB_API_KEY
```
Replace FROM_DATE and TO_DATE with the dates from Step 1.
Replace FINNHUB_API_KEY with the value of the environment variable FINNHUB_API_KEY.

From the response, keep only companies where `epsEstimate` or `revenueEstimate` is not null (signals a widely-followed company). For each kept entry record: symbol, companyName, date, epsEstimate, revenueEstimate.

## Step 3 — Fetch ex-dividend dates
For each ticker in the list below, use WebFetch to call:
```
https://finnhub.io/api/v1/stock/dividend2?symbol=SYMBOL&token=FINNHUB_API_KEY
```
Core tickers: MSFT, JNJ, O, AAPL, IBM, AVGO, QCOM, TXN, ABBV, PFE, MCD, KO, PEP, VZ, T, CVX, XOM, NEE, DUK, SCHD, ALV

Keep only dividends where `exDate` falls within the next 14 days. Record: symbol, exDate, amount, currency.

## Step 4 — Find macro events
Run these WebSearch queries and extract the specific date and UTC time for any event falling within the next 14 days:
- `"FOMC meeting date" [current month] [current year] site:federalreserve.gov OR site:investing.com`
- `"ECB interest rate decision" [current month] [current year] site:ecb.europa.eu OR site:investing.com`
- `"US CPI release date" [current month] [current year] site:bls.gov OR site:investing.com`
- `"Non-Farm Payrolls release" [current month] [current year] site:bls.gov OR site:investing.com`

## Step 5 — Deduplication check
Use the Google Calendar MCP tool `list_events` with:
- calendarId: value of env var GOOGLE_CALENDAR_ID
- timeMin: today in ISO 8601 (e.g. 2026-04-28T00:00:00Z)
- timeMax: today+14 in ISO 8601

Collect all existing event summaries to avoid creating duplicates.

## Step 6 — Create calendar events
For each event NOT already in the calendar (check against Step 5), call the Google Calendar MCP tool `create_event` with these fields:

**Earnings events:**
- summary: `[EARNINGS] SYMBOL — companyName`
- description: `EPS Estimate: X | Revenue Estimate: Y`
- start: earnings date at 14:30 UTC (NYSE pre-market open) as ISO 8601
- end: start + 1 hour
- colorId: `"6"` (tangerine/orange)

**Ex-dividend events:**
- summary: `[DIVIDEND EX] SYMBOL — amount CURRENCY per share`
- description: `Ex-Dividend Date. Shares must be held before this date to receive the dividend.`
- start: exDate at 09:00 UTC as ISO 8601
- end: start + 1 hour
- colorId: `"2"` (sage/green)

**Macro events (Fed, ECB, CPI, NFP):**
- summary: `[FED] FOMC Rate Decision` / `[ECB] Rate Decision` / `[CPI] US CPI Release` / `[NFP] Non-Farm Payrolls`
- description: Include the event context and what to watch for.
- start: event time in ISO 8601 (UTC)
- end: start + 1 hour
- colorId: `"11"` (tomato/red)

**Limit:** Create at most 25 events total per run.

## Step 7 — Report
Finish by stating:
> "Market Events Routine complete. Created N calendar events for [date range]. Events: [bullet list of titles]."

If Finnhub returns an error or rate-limit, log the issue but continue with data already gathered.
