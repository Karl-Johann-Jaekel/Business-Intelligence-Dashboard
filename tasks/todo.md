# Stockmarked AI – Dashboard Plan

## Ziel
Lokales Stock Market Intelligence Dashboard, basierend auf TailAdmin-Layout,
mit Kalender, IPO-Tracker, Portfolio, Dividenden-Strategie und KI-Insights.

## Aufgaben

### Setup
- [x] Projekt-Ordnerstruktur
- [x] `package.json` mit Dependencies (React, Vite, Tailwind, Router, Recharts, Lucide, date-fns)
- [x] Vite-, Tailwind-, PostCSS-Konfiguration
- [x] `index.html` + Einstiegsdatei `main.jsx`
- [x] Globale Styles (`index.css`) – Dark Theme als Fintech-Standard

### Layout
- [x] Sidebar mit Navigation (6 Bereiche)
- [x] Header mit Live-Uhr & Marktstatus-Indicator
- [x] Responsives Grid-Layout

### Feature-Pages
- [x] Dashboard: Gesamtwert, Tageveränderung, Top-Positionen, nächste Dividenden, Kursverlauf-Chart
- [x] Börsenkalender: Earnings, Dividenden, Makro-Events (Fed, EZB) + KI-Einschätzung pro Event
- [x] IPO-Tracker: SpaceX, OpenAI, Anthropic, Stripe, Databricks usw. mit Status & Bewertung
- [x] Portfolio: Hinzufügen/Löschen/Bearbeiten (Ticker, Stück, Einstandspreis), localStorage-Persistenz
- [x] Dividenden: erwartete Jahresdividende gesamt + pro Position, Ausschüttungskalender
- [x] KI-Insights: Kaufgelegenheiten mit simulierten Experteneinschätzungen

### Daten
- [x] Mock-Aktiendaten (realistische Ticker, Preise, Dividenden-Yields)
- [x] Mock-Kalenderevents (Q1/Q2 2026 Earnings, Fed-Sitzungen)
- [x] Mock-IPO-Daten
- [x] Struktur so gestaltet, dass später echte APIs (Finnhub/Alpha Vantage) einsetzbar sind

### Dokumentation
- [x] README auf Deutsch mit Schritt-für-Schritt-Setup-Anleitung
- [x] Erklärung der Projektstruktur für React-Einsteiger
- [x] Hinweise zum Anbinden echter APIs später

## Review

### Was wurde umgesetzt
- Vollständiges React-18-Dashboard auf Vite-Basis mit 6 Feature-Seiten (Dashboard, Börsenkalender, IPO-Tracker, Portfolio, Dividenden, KI-Insights)
- Tailwind-basiertes Dark-Theme mit Fintech-Farbpalette (Up/Down/Brand-Tokens, eigene Fonts)
- Portfolio-Kontext mit localStorage-Persistenz (Schlüssel: `stockmarked_portfolio_v1`) + 4 vordefinierte Beispielpositionen (MSFT, JNJ, O, ALV.DE)
- 15 Aktien im Universum mit Dividenden-Metadaten (Yield, Jahresdividende, Zahlmonate)
- Kalender mit dynamischer Dividenden-Injection: zeigt echten Euro-Betrag pro Portfolio-Position am jeweiligen Termin
- 9 IPO-Kandidaten (SpaceX, OpenAI, Anthropic, Stripe, Databricks, Canva, Shein, Klarna, Revolut) mit Wahrscheinlichkeit, Bewertung, KI-Analyse
- 6 KI-generierte Kaufgelegenheiten mit These, Risiken, Katalysatoren, Analystenstimmen
- Dividenden-Seite: Monatschart (Recharts Bar), Jahresübersicht, Dividenden-Aristokraten-Count
- README auf Deutsch (~300 Zeilen) mit Node-Installation, React-Einführung, Projektstruktur, Anpassungs-Rezepten, API-Integrations-Leitfaden

### Verifikation
- `npm install` erfolgreich (174 Pakete installiert)
- `npm run build` erfolgreich ohne Warnings (3215 Module, 654 KB JS, 22 KB CSS)
- Ein JSX-Syntax-Fehler im Dividends-Tab (ungeschütztes `>`-Zeichen) wurde gefunden und behoben

### Bekannte Limitierungen
- Alle Daten sind Mock-Daten; API-Anbindung ist dokumentiert, aber nicht implementiert
- Keine Feiertagslogik in den Marktstatus-Indikatoren
- Bundle-Größe über 500 KB (Recharts + React Router) — für spätere Optimierung: Code-Splitting empfehlenswert

### Lieferartefakt
- ZIP-Datei ohne `node_modules` und `dist` → User installiert lokal mit `npm install`


---

## Iteration 2 — Anpassungen vom 26.04.2026

### Anforderungen
- [ ] 1. Alle Preise konsistent in EUR (auch Portfolio)
- [ ] 2. Börsenkalender als Wochenkalender mit KW-Tracking
- [ ] 3. Portfolio bis zu 6 Nachkommastellen + Export/Import (Speichern)
- [ ] 4. Dividenden-Kaufempfehlungen mit Begründung & Quellen
- [ ] 5. Karten farblich nach Event-Typ unterscheiden
- [ ] 6. Portfoliowert-Performance: 1T / 1W / 1M / 1J / Gesamt

### Umsetzung
- [ ] Helper utils/currency.js mit FX-Konstante und Konversion
- [ ] stocks.js auf EUR-Werte umrechnen (USD × 0.92, alle Felder)
- [ ] utils/dateHelpers.js mit ISO-KW-Logik (date-fns)
- [ ] Calendar.jsx neu: Wochennavigation, KW-Header, Tracking via localStorage
- [ ] Portfolio.jsx: step="0.000001", Export/Import als JSON-Datei
- [ ] data/dividendRecommendations.js neu mit Quellenangaben
- [ ] Dividends.jsx: Empfehlungs-Sektion ergänzen
- [ ] Calendar Cards: Typ-spezifische Akzentfarben
- [ ] Dashboard.jsx: Zeitraum-Tabs (1T/1W/1M/1J/Gesamt) mit Performance-Anzeige
- [ ] Build verifizieren

### Review Iteration 2

**Erledigt:**
- ✓ utils/currency.js mit FX_RATES und formatEUR/formatShares
- ✓ stocks.js: alle USD-Werte zu EUR umgerechnet (Kurs 0,92)
- ✓ utils/dateHelpers.js mit ISO-KW-Logik
- ✓ Calendar.jsx neu: Wochennavigation (← / → / Heute), KW-Header, Tracking-Checkboxes mit localStorage-Persistenz, Farb-Akzentleiste links pro Event-Typ (blue/emerald/amber/violet)
- ✓ Portfolio.jsx: step="0.000001", formatShares-Anzeige, Export-Button (JSON-Download), Import-Button (JSON-Upload mit confirm)
- ✓ PortfolioContext.replaceAllHoldings für Import
- ✓ data/dividendRecommendations.js mit 6 Empfehlungen, je 4-5 Begründungspunkten, Risiken, Quellenangaben
- ✓ Dividends.jsx: neue RecommendationsSection mit Filter (Alle/Kaufen/Beobachten), expand/collapse, "Zu Portfolio"-Button
- ✓ Dashboard.jsx: 5 Zeitraum-Tabs (1T/1W/1M/1J/GES) mit unterschiedlichen Datenpunkten und Volatilitäten, dynamischer Performance-Anzeige
- ✓ opportunities.js: USD-Preise umgerechnet
- ✓ Insights.jsx und Header auf formatEUR umgestellt
- ✓ calendarEvents.getAllEvents: Dividenden-Events ohne currency-Feld

**Build:** sauber, 3218 Module, 677 KB JS, 25 KB CSS

**Bekannte Limitierungen:**
- FX-Kurs ist hardcoded auf 0,92 — bei echter API-Anbindung dynamisch
- Performance-Charts pro Zeitraum sind synthetisch (deterministischer Seed)
- Tracking-Status Kalender ist pro Browser/Gerät (localStorage)
