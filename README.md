# 📈 Stockmarked AI — Business-Intelligence-Dashboard

Ein modernes Dashboard zum Verfolgen von Aktien, Dividenden, IPOs und Börsenterminen — mit KI-gestützten Einschätzungen zu Chancen und Risiken.

---

## 🎯 Was kann das Dashboard?

- **Dashboard-Übersicht**: Portfoliowert, Tagesperformance, erwartete Jahresdividenden auf einen Blick
- **Börsenkalender**: Quartalszahlen, Dividenden-Termine, Makro-Events (Fed, EZB, CPI), IPO-Launches — mit KI-Einschätzung zu möglichen Kursbewegungen
- **IPO-Tracker**: SpaceX, OpenAI, Anthropic, Stripe, Databricks, Canva, Klarna u.v.m. — inkl. Wahrscheinlichkeit und Bewertungsschätzung
- **Portfolio-Manager**: Positionen manuell erfassen, bearbeiten, löschen (lokal im Browser gespeichert)
- **Dividenden-Strategie**: Monatliche Auszahlungen visualisiert, erwartete Jahresdividende pro Position, Dividenden-Aristokraten markiert
- **Exakte Dividendenbeträge im Kalender**: Für Aktien in deinem Portfolio wird beim Dividendentermin automatisch dein persönlicher Auszahlungsbetrag angezeigt
- **KI-Insights**: Günstige Kaufgelegenheiten mit These, Risiken, Katalysatoren und Experten-Meinungen

---

## 🚀 Schnellstart (3 Schritte)

### 1️⃣ Node.js installieren (falls noch nicht vorhanden)

Node.js ist die Laufzeitumgebung, die das Dashboard im Hintergrund ausführt.

1. Gehe auf **https://nodejs.org**
2. Lade die **LTS-Version** herunter (empfohlen, stabiler als „Current")
3. Installiere Node.js mit den Standardeinstellungen
4. Prüfe im Terminal (Windows: PowerShell / Mac: Terminal), ob es funktioniert hat:
   ```bash
   node --version
   npm --version
   ```
   Beide Befehle sollten eine Versionsnummer ausgeben (z. B. `v20.11.0`).

### 2️⃣ Abhängigkeiten installieren

Öffne ein Terminal **im Projektordner** `stockmarked_ai` und führe aus:

```bash
npm install
```

Das lädt alle Pakete (React, Tailwind, Recharts etc.) herunter. Dauert ~30 Sekunden beim ersten Mal.

> 💡 **Terminal im richtigen Ordner öffnen:**
> - **Windows**: Im Explorer den Ordner öffnen → Adressleiste → `cmd` eintippen → Enter
> - **Mac**: Im Finder den Ordner rechtsklicken → „Dienste" → „Neues Terminal im Ordner"
> - **VS Code**: Ordner öffnen → Terminal → Neues Terminal (automatisch im richtigen Pfad)

### 3️⃣ Dashboard starten

```bash
npm run dev
```

Du siehst eine Ausgabe wie:
```
  VITE v5.4.11  ready in 420 ms
  ➜  Local:   http://localhost:5173/
```

Öffne **http://localhost:5173** im Browser — fertig! 🎉

Zum **Beenden** des Servers: `Strg + C` im Terminal.

---

## 🧑‍🎓 Kurze React-Einführung für Einsteiger

Keine Sorge — du musst React nicht beherrschen, um das Dashboard zu nutzen. Falls du aber selbst etwas anpassen willst, hier das Wichtigste:

### Was ist React?
React ist eine JavaScript-Bibliothek von Facebook (Meta), mit der man **Benutzeroberflächen aus wiederverwendbaren Bausteinen** („Komponenten") baut. Statt eine riesige HTML-Datei zu schreiben, zerlegst du die Seite in kleine Teile (z. B. „Sidebar", „Header", „KPI-Karte") und setzt sie zusammen.

### Wichtige Dateitypen im Projekt
| Endung | Was ist das? |
|---|---|
| `.jsx` | React-Komponente (HTML + JavaScript gemischt) |
| `.js` | Reines JavaScript (Daten, Hilfsfunktionen) |
| `.css` | Stylesheets (Farben, Abstände, Layout) |

### Projektstruktur im Überblick

```
stockmarked_ai/
├── public/                  # Statische Dateien (Favicon etc.)
├── src/                     # Der gesamte Quellcode
│   ├── main.jsx             # Einstiegspunkt — startet die App
│   ├── App.jsx              # Definiert die Routen (URLs → Seiten)
│   ├── index.css            # Globale Styles & Tailwind-Import
│   │
│   ├── components/layout/   # Wiederverwendete Bausteine
│   │   ├── Layout.jsx       # Gesamtstruktur (Sidebar + Hauptbereich)
│   │   ├── Sidebar.jsx      # Navigationsleiste links
│   │   └── Header.jsx       # Kopfzeile mit Marktstatus & Uhr
│   │
│   ├── pages/               # Eine Datei pro Seite im Dashboard
│   │   ├── Dashboard.jsx    # Startseite
│   │   ├── Calendar.jsx     # Börsenkalender
│   │   ├── IPOs.jsx         # IPO-Tracker
│   │   ├── Portfolio.jsx    # Portfolio-Verwaltung
│   │   ├── Dividends.jsx    # Dividendenstrategie
│   │   └── Insights.jsx     # KI-Kaufgelegenheiten
│   │
│   ├── context/
│   │   └── PortfolioContext.jsx   # Zentraler Zustand für dein Portfolio
│   │
│   └── data/                # Die eingebauten Beispieldaten
│       ├── stocks.js        # Aktien-Universum (Kurse, Dividenden)
│       ├── calendarEvents.js# Kalender-Events + KI-Einschätzungen
│       ├── ipos.js          # IPO-Watchlist
│       └── opportunities.js # KI-generierte Kaufgelegenheiten
│
├── index.html               # HTML-Gerüst (lädt die App)
├── package.json             # Liste aller Pakete + Scripts
├── vite.config.js           # Build-Konfiguration (Vite = Dev-Server)
└── tailwind.config.js       # Farbthema & Design-Tokens
```

### Wie ist der „Datenfluss" aufgebaut?

1. **`main.jsx`** startet die App und legt einen `PortfolioProvider` um alles → jede Seite kann so auf dein Portfolio zugreifen.
2. **`App.jsx`** definiert, welche Seite bei welcher URL angezeigt wird (z. B. `/portfolio` → `Portfolio.jsx`).
3. **`PortfolioContext.jsx`** verwaltet deine Positionen und speichert sie im **`localStorage`** deines Browsers — du verlierst nichts, auch wenn du den Browser schließt.
4. Jede Seite **liest** die Daten aus dem Context und stellt sie dar.

---

## ✏️ Eigene Anpassungen — Rezepte

### Eigene Aktie zum Aktien-Universum hinzufügen
Öffne `src/data/stocks.js` und füge ein neues Objekt zum `STOCK_UNIVERSE`-Array hinzu:

```js
{
  ticker: 'ASML.AS',
  name: 'ASML Holding',
  currency: 'EUR',
  sector: 'Halbleiter',
  price: 680.50,
  change: 1.2,
  dividendYield: 0.9,
  annualDividendPerShare: 6.40,
  nextDividendDate: '2026-05-15',
  nextDividendAmount: 1.60,
  payoutMonths: [2, 5, 8, 11],
}
```

Danach kannst du sie im Portfolio-Tab hinzufügen.

### Farben / Design anpassen
In `tailwind.config.js` unter `theme.extend.colors` findest du die Farbpalette. Beispiel: `up: '#22c55e'` (grün für Kursanstiege). Einfach ändern und speichern — die Seite lädt automatisch neu.

### Eine neue Seite hinzufügen
1. Neue Datei z. B. `src/pages/News.jsx` anlegen (siehe bestehende Seiten als Vorlage).
2. In `src/App.jsx` eine neue Route ergänzen: `<Route path="/news" element={<News />} />`.
3. In `src/components/layout/Sidebar.jsx` einen neuen Navigationslink hinzufügen.

---

## 🔌 Später: Echte APIs anbinden (optional)

Aktuell sind alle Daten **Beispieldaten** im Ordner `src/data/`. Wenn du später echte Börsendaten willst:

| Zweck | Anbieter | Hinweis |
|---|---|---|
| Aktienkurse & Dividenden | **Finnhub** (finnhub.io) | Kostenloser Tier reicht für private Nutzung |
| Quartalszahlen-Termine | **Alpha Vantage** (alphavantage.co) | Gratis-API-Key per E-Mail |
| Makroevents (Fed, EZB) | **TradingEconomics** / **Investing.com Calendar** | Teilweise Scraping nötig |
| KI-Einschätzungen | **Anthropic Claude API** (api.anthropic.com) | Ersetzt die Hardcoded-Texte in `calendarEvents.js` / `opportunities.js` |

**Grobe Vorgehensweise für Claude-API-Integration:**
1. API-Key unter https://console.anthropic.com erstellen
2. In der Projekt-Root eine Datei `.env` anlegen: `VITE_ANTHROPIC_API_KEY=dein_key`
3. In einer neuen Datei `src/utils/ai.js` eine `fetch`-Funktion gegen `https://api.anthropic.com/v1/messages` schreiben
4. In `Calendar.jsx` / `Insights.jsx` die Hardcoded-Strings durch Aufrufe dieser Funktion ersetzen

> ⚠️ **Wichtig**: API-Keys gehören **nicht** in den öffentlichen Code. Für produktive Nutzung brauchst du einen kleinen Backend-Proxy, damit der Key nicht im Browser landet.

---

## 📦 Nützliche Befehle

| Befehl | Wofür? |
|---|---|
| `npm install` | Pakete (einmalig) installieren |
| `npm run dev` | Entwicklungsserver starten (mit Hot-Reload) |
| `npm run build` | Produktions-Build erzeugen (Ordner `dist/`) |
| `npm run preview` | Produktions-Build lokal testen |

---

## 🛠️ Fehlerbehebung

**„npm: command not found"**
→ Node.js ist nicht installiert oder das Terminal wurde nach der Installation nicht neu geöffnet. Terminal schließen und neu öffnen, dann nochmal probieren.

**Port 5173 ist belegt**
→ Vite startet automatisch auf dem nächsten freien Port (z. B. 5174). Einfach die angezeigte URL benutzen.

**Dashboard zeigt nichts / weiße Seite**
→ Browser-Konsole öffnen (F12 → Tab „Konsole"). Meist ist es ein Tippfehler in einer JSX-Datei. Die Fehlermeldung zeigt dir die Datei und Zeile.

**Portfolio weg nach Browser-Update**
→ Dein Portfolio liegt im `localStorage` unter dem Schlüssel `stockmarked_portfolio_v1`. Wenn du die Browser-Daten gelöscht hast, ist es auch weg. Tipp: Im Portfolio-Tab gibt es „Auf Standard zurücksetzen", um die Beispieldaten wieder zu laden.

**Build-Fehler mit „JSX / esbuild"**
→ Meistens ein nicht-entkommenes Zeichen wie `<`, `>` oder `{` im Text. Im JSX-Text durch `&lt;` / `&gt;` ersetzen.

---

## 📌 Hinweise zur Nutzung

- Alle angezeigten Kurse, Termine und KI-Einschätzungen in dieser Version sind **Beispieldaten** zur Demonstration der Oberfläche
- Das Dashboard stellt **keine Anlageberatung** dar — die Inhalte sind rein zu Demo-Zwecken
- Dividendenbeträge werden **vor Steuern** (brutto) angezeigt; je nach Wohnsitz fallen Kapitalertragsteuer + Soli (ggf. Kirchensteuer) an
- Börsenplätze & Handelszeiten im Header basieren auf Standardzeiten (NYSE 15:30–22:00 MEZ, XETRA 09:00–17:30 MEZ) — ohne Feiertagsberücksichtigung

---

## 🤖 Claude Code Routinen

Zwei automatisierte Agenten laufen im Hintergrund und halten Kalender und Notion aktuell.

### Routine 1 — Markt-Events (jeden Montag, 01:00 Uhr)

Scannt wöchentlich das Web nach bevorstehenden Börsenterminen und trägt sie automatisch in deinen Google Kalender ein:
- **Quartalszahlen** (Earnings) — mit EPS- und Umsatzschätzungen
- **Ex-Dividenden-Termine** — für alle Core-Ticker (MSFT, JNJ, O, ALV u.v.m.)
- **Makro-Events** — Fed/EZB-Zinsentscheide, US-CPI, Non-Farm Payrolls

Farb-Kodierung: 🟠 Earnings | 🟢 Dividenden | 🔴 Makro

**Prompt-Datei:** `routines/prompts/market_events_monday.md`

### Routine 2 — Dividend Intelligence Briefing (täglich, 00:00 Uhr)

Erstellt täglich eine neue Notion-Seite mit einer vollständigen Dividenden-Analyse:
- Portfolio-Übersichtstabelle (Yield, Div/Share, Payout Ratio, nächster Ex-Termin)
- Alle Ex-Dividenden-Termine der nächsten 30 Tage
- Notable Yield-Änderungen
- Makro-Zinskontext (2-3 Sätze)
- Bis zu 5 konkrete Handlungsempfehlungen (BUY / HOLD / WATCH / TRIM)

Seitenformat: `Dividend Intelligence Briefing — YYYY-MM-DD` (historisches Archiv)

**Prompt-Datei:** `routines/prompts/dividend_briefing_daily.md`

### Setup der Routinen

1. Kopiere `.env.example` nach `.env` und trage deine Keys ein (Finnhub, Google Calendar ID, Notion Page ID)
2. Registriere die Routinen in Claude Code:
   ```
   CronCreate mit Inhalt aus routines/prompts/market_events_monday.md   → 0 1 * * 1
   CronCreate mit Inhalt aus routines/prompts/dividend_briefing_daily.md → 0 0 * * *
   ```
3. Teste manuell, indem du den Prompt-Inhalt in eine Claude-Session einfügst
4. Prüfe mit `CronList`, ob beide Jobs aktiv sind

Alle benötigten API-Keys und Setup-Schritte sind in `.env.example` dokumentiert.

---

## 📂 Techstack

- **React 18** — UI-Bibliothek
- **Vite** — ultraschneller Dev-Server
- **Tailwind CSS** — Utility-first Styling
- **React Router** — Navigation zwischen Seiten
- **Recharts** — Charts/Diagramme
- **Lucide React** — Icons
- **date-fns** — Datumsformatierung

---

Viel Spaß beim Erkunden! Bei Fragen einfach in den Quellcode schauen — jede Datei hat deutsche Kommentare. 🚀
