// =============================================================================
// CALENDAR_EVENTS
// =============================================================================
// Statische Termine mit KI-Einschätzungen. In der Produktion würden diese aus
// einer API kommen (z.B. Earnings-Kalender von Finnhub). Die KI-Einschätzungen
// könnten live über die Anthropic-API generiert werden (siehe README).
//
// Typen:
//   earnings  → Quartalszahlen eines Unternehmens
//   dividend  → Dividenden-Termin (wird dynamisch aus STOCK_UNIVERSE ergänzt)
//   macro     → Makro-Event (Fed, EZB, Inflationsdaten)
//   ipo       → IPO-Debüt
//
// Sentiment: bullish | bearish | neutral
// Impact:    high | medium | low
// =============================================================================

export const CALENDAR_EVENTS = [
  // --- Earnings ---
  {
    id: 'e-msft-q3',
    date: '2026-04-29',
    time: '22:00',
    type: 'earnings',
    ticker: 'MSFT',
    title: 'Microsoft Q3 Earnings',
    impact: 'high',
    sentiment: 'bullish',
    aiInsight: 'KI-Konsens: Azure-Wachstum dürfte über 30% bleiben, Copilot-Monetarisierung als positiver Trigger. Erwartete EPS-Überraschung +2 bis +4%. Historisch folgt auf Beats eine Kursreaktion von +3% im Durchschnitt.',
    expectedMove: '±4.2%',
    tags: ['Cloud', 'KI', 'Enterprise']
  },
  {
    id: 'e-aapl-q2',
    date: '2026-05-01',
    time: '22:30',
    type: 'earnings',
    ticker: 'AAPL',
    title: 'Apple Q2 Earnings',
    impact: 'high',
    sentiment: 'neutral',
    aiInsight: 'iPhone-Absatzzahlen in China bleiben ein Risikofaktor. Services-Umsatz dürfte Rekord erreichen. Management-Guidance zu Apple Intelligence wird im Fokus stehen. Erwartete Kursreaktion moderat.',
    expectedMove: '±3.8%',
    tags: ['Consumer Tech', 'Services']
  },
  {
    id: 'e-googl-q1',
    date: '2026-04-28',
    time: '22:00',
    type: 'earnings',
    ticker: 'GOOGL',
    title: 'Alphabet Q1 Earnings',
    impact: 'high',
    sentiment: 'bullish',
    aiInsight: 'Such-Umsatz trotzt KI-Konkurrenz. YouTube-Werbung und Google Cloud Beschleunigung erwartet. Gemini-Integration als Wachstumstreiber. Analysten-Ziel +12% im Mittel.',
    expectedMove: '±5.1%',
    tags: ['Search', 'Cloud', 'KI']
  },
  {
    id: 'e-nvda-q1',
    date: '2026-05-21',
    time: '22:00',
    type: 'earnings',
    ticker: 'NVDA',
    title: 'NVIDIA Q1 Earnings',
    impact: 'high',
    sentiment: 'bullish',
    aiInsight: 'Blackwell-Rampup im Fokus. Hyperscaler-Capex auf Rekordniveau. Hohe Volatilität zu erwarten — Optionsmarkt preist ±8% Bewegung ein. Vorsichtige Guidance könnte trotz starker Zahlen zu Kursrückgang führen.',
    expectedMove: '±8.3%',
    tags: ['KI-Chips', 'High Volatility']
  },
  {
    id: 'e-sap-q1',
    date: '2026-04-22',
    time: '08:00',
    type: 'earnings',
    ticker: 'SAP.DE',
    title: 'SAP Q1 Earnings',
    impact: 'medium',
    sentiment: 'bullish',
    aiInsight: 'Cloud-Umsatz dürfte erstmals 50% des Gesamt-Revenues überschreiten. Transformation zu SaaS-Modell nähert sich Abschluss. RISE-with-SAP Momentum positiv für 2026-Guidance.',
    expectedMove: '±3.5%',
    tags: ['Enterprise Software', 'Cloud']
  },
  {
    id: 'e-alv-q1',
    date: '2026-05-08',
    time: '07:00',
    type: 'earnings',
    ticker: 'ALV.DE',
    title: 'Allianz Q1 Zahlen',
    impact: 'medium',
    sentiment: 'neutral',
    aiInsight: 'Schaden-/Kostenquote sowie Asset-Management-Flows im Fokus. Zinsumfeld weiterhin supportive für operatives Ergebnis. Aktienrückkauf-Ankündigung möglich.',
    expectedMove: '±2.1%',
    tags: ['Versicherung', 'Income']
  },

  // --- Makro-Events ---
  {
    id: 'm-fed-may',
    date: '2026-05-06',
    time: '20:00',
    type: 'macro',
    title: 'Fed Zinsentscheidung',
    impact: 'high',
    sentiment: 'neutral',
    aiInsight: 'Konsens: Zinssenkung um 25 Bp eingepreist. Risiko: hawkishe Rhetorik von Powell bei Pressekonferenz könnte Tech-Aktien drücken. Dot-Plot für Rest 2026 entscheidend.',
    expectedMove: 'S&P: ±1.5%',
    tags: ['Zinsen', 'Makro', 'USA']
  },
  {
    id: 'm-ecb-jun',
    date: '2026-06-05',
    time: '14:15',
    type: 'macro',
    title: 'EZB Zinsentscheidung',
    impact: 'high',
    sentiment: 'bullish',
    aiInsight: 'Weitere Zinssenkung wahrscheinlich. Euro-Schwäche würde DAX-Exporteure (Siemens, BASF, SAP) stützen. Inflation bleibt moderat über Zielwert.',
    expectedMove: 'DAX: ±1.2%',
    tags: ['Zinsen', 'Makro', 'EU']
  },
  {
    id: 'm-cpi-may',
    date: '2026-05-13',
    time: '14:30',
    type: 'macro',
    title: 'US CPI Inflationsdaten',
    impact: 'high',
    sentiment: 'neutral',
    aiInsight: 'Erwartet: 2.5% YoY Gesamt-Inflation, 3.1% Kerninflation. Höhere Werte würden Zinssenkungs-Erwartungen einpreisen. Starker Einfluss auf Bond-Märkte und zinssensitive Sektoren (Immobilien, Banken).',
    expectedMove: 'Bonds: ±0.8%',
    tags: ['Inflation', 'Makro']
  },
  {
    id: 'm-nfp-may',
    date: '2026-05-02',
    time: '14:30',
    type: 'macro',
    title: 'US Arbeitsmarktdaten (NFP)',
    impact: 'medium',
    sentiment: 'neutral',
    aiInsight: 'Erwartung: +180k Jobs, Lohnwachstum +0.3% MoM. Ein deutlich schwächerer Wert könnte Rezessionsängste schüren — gleichzeitig aber Zinssenkungen beschleunigen.',
    expectedMove: 'S&P: ±0.7%',
    tags: ['Arbeitsmarkt', 'Makro']
  },

  // --- IPO-Events ---
  {
    id: 'ipo-databricks',
    date: '2026-06-12',
    type: 'ipo',
    ticker: 'DBRX',
    title: 'Databricks IPO (erwartet)',
    impact: 'high',
    sentiment: 'bullish',
    aiInsight: 'Erwartete Bewertung USD 65-80 Mrd. Stark diversifizierte Datenplattform-Ökosysteme. Nachfrage institutioneller Investoren hoch. Vergleich: Snowflake bei IPO bei 33 Mrd. bewertet.',
    expectedMove: 'Erste Tage: ±20%',
    tags: ['IPO', 'Data', 'KI']
  }
]

// Kombiniert Kalender-Events mit Dividenden-Events aus STOCK_UNIVERSE
// Dividenden-Events werden dynamisch für Positionen im Portfolio erzeugt
import { STOCK_UNIVERSE } from './stocks.js'

export function getAllEvents(portfolioHoldings = []) {
  const dividendEvents = STOCK_UNIVERSE.map(stock => {
    const holding = portfolioHoldings.find(h => h.ticker === stock.ticker)
    const shares = holding ? holding.shares : 0
    const totalPayout = shares * stock.nextDividendAmount
    return {
      id: `d-${stock.ticker}`,
      date: stock.nextDividendDate,
      type: 'dividend',
      ticker: stock.ticker,
      title: `${stock.name} Dividende`,
      impact: shares > 0 ? 'personal' : 'low',
      sentiment: 'neutral',
      perShare: stock.nextDividendAmount,
      shares,
      totalPayout,
      aiInsight: shares > 0
        ? `Du erhältst voraussichtlich ${totalPayout.toFixed(2)} € aus dieser Ausschüttung (${shares} Aktien × ${stock.nextDividendAmount.toFixed(4)} €).`
        : `Dividende ${stock.nextDividendAmount.toFixed(4)} € pro Aktie. Füge die Aktie deinem Portfolio hinzu, um die Auszahlung zu tracken.`,
      tags: ['Dividende']
    }
  })

  return [...CALENDAR_EVENTS, ...dividendEvents].sort((a, b) =>
    a.date.localeCompare(b.date)
  )
}
