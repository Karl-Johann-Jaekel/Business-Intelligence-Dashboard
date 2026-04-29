// =============================================================================
// AI_OPPORTUNITIES
// =============================================================================
// Alle Preise in EUR (USD-Werte mit Kurs 0,92 umgerechnet, siehe utils/currency.js)
// =============================================================================

export const AI_OPPORTUNITIES = [
  {
    id: 'opp-bas',
    ticker: 'BAS.DE',
    name: 'BASF SE',
    currentPrice: 46.82,
    targetPrice: 58.00,
    upside: 23.9,
    conviction: 'high',
    horizon: 'medium',
    category: 'dividend_value',
    headline: 'Zyklischer Value mit 7.3% Dividendenrendite',
    thesis: 'BASF handelt nahe Mehrjahres-Tiefs. Chemie-Zyklus zeigt erste Stabilisierungszeichen. Dividendenrendite von 7.3% ist bei leicht sinkendem Zinsniveau ein starker Anker. Management hält an Dividende fest — Pay-out-Ratio verkraftbar.',
    risks: 'Energiekosten in Deutschland, China-Exposure, zyklisches Geschäft. Dividende nicht 100% krisensicher.',
    catalysts: 'Q1-Zahlen 28. April, mögliche Restrukturierung Offshore-Wind-Geschäft, Zinsbewegung',
    expertVoices: [
      { source: 'Deutsche Bank', rating: 'Buy', targetPrice: 56, date: '2026-03-18' },
      { source: 'JPMorgan', rating: 'Overweight', targetPrice: 62, date: '2026-03-22' },
      { source: 'Goldman', rating: 'Neutral', targetPrice: 48, date: '2026-04-01' }
    ]
  },
  {
    id: 'opp-vz',
    ticker: 'VZ',
    name: 'Verizon Communications',
    currentPrice: 39.44,
    targetPrice: 47.84,
    upside: 21.3,
    conviction: 'medium',
    horizon: 'long',
    category: 'dividend_aristocrat',
    headline: 'Defensive Cashcow mit 6.3% Rendite',
    thesis: 'Verizon bietet Dividendenrendite über 6%, konservatives Geschäftsmodell, kontinuierliches Dividendenwachstum über 17 Jahre. Post-Peak-Capex-Zyklus: freier Cashflow wird 2026/27 wachsen. Bei sinkenden Zinsen Neubewertungs-Potenzial.',
    risks: '5G-Capex war hoch, Wettbewerb mit T-Mobile und AT&T. Wachstum strukturell begrenzt.',
    catalysts: 'Fed-Zinssenkungen, Capex-Rückgang sichtbar in Q2, mögliches Aktienrückkaufprogramm',
    expertVoices: [
      { source: 'Morgan Stanley', rating: 'Equal Weight', targetPrice: 41.40, date: '2026-03-15' },
      { source: 'UBS', rating: 'Buy', targetPrice: 47.84, date: '2026-03-28' },
      { source: 'Citi', rating: 'Buy', targetPrice: 46.00, date: '2026-04-05' }
    ]
  },
  {
    id: 'opp-alv',
    ticker: 'ALV.DE',
    name: 'Allianz SE',
    currentPrice: 310.45,
    targetPrice: 360.00,
    upside: 16.0,
    conviction: 'high',
    horizon: 'medium',
    category: 'quality_income',
    headline: 'Versicherungsgigant: Zins-Gewinner mit Qualität',
    thesis: 'Allianz profitiert vom höheren Zinsniveau durch bessere Anlageerträge. Combined Ratio diszipliniert unter 95%. Dividendenrendite ~4.9% + Aktienrückkäufe. Asset-Management-Geschäft (PIMCO) mit stabilen Flows. 15 € Dividende am 12.05.',
    risks: 'Schadensereignisse (Naturkatastrophen), Zinsumkehr abrupt, politische Risiken in Emerging Markets',
    catalysts: 'Dividendentermin 12.05., Q1-Zahlen 08.05., Capital Markets Day Herbst 2026',
    expertVoices: [
      { source: 'Barclays', rating: 'Overweight', targetPrice: 355, date: '2026-04-02' },
      { source: 'Jefferies', rating: 'Buy', targetPrice: 370, date: '2026-03-25' },
      { source: 'Exane BNP', rating: 'Outperform', targetPrice: 348, date: '2026-04-10' }
    ]
  },
  {
    id: 'opp-pep',
    ticker: 'PEP',
    name: 'PepsiCo Inc.',
    currentPrice: 145.75,
    targetPrice: 165.60,
    upside: 13.6,
    conviction: 'medium',
    horizon: 'long',
    category: 'dividend_aristocrat',
    headline: 'Dividendenaristokrat nach Rücksetzer',
    thesis: 'PepsiCo notiert 20% unter Höchstständen. 51 Jahre Dividendensteigerungen. Frito-Lay-Segment weiterhin profitabel trotz GLP-1-Narrativ. Bewertung jetzt attraktiv nach Multiple-Kompression. Qualitäts-Compounder zu fairem Preis.',
    risks: 'GLP-1-Medikamente könnten Snack-Konsum reduzieren. Konsum-Schwäche in USA/Europa. FX-Headwinds.',
    catalysts: 'Q2-Zahlen Juli, neue Produkteinführungen, mögliche Aktienrückkäufe',
    expertVoices: [
      { source: 'Morgan Stanley', rating: 'Overweight', targetPrice: 170.20, date: '2026-03-20' },
      { source: 'Bernstein', rating: 'Market-Perform', targetPrice: 158.24, date: '2026-04-03' },
      { source: 'Wells Fargo', rating: 'Buy', targetPrice: 174.80, date: '2026-03-30' }
    ]
  },
  {
    id: 'opp-o',
    ticker: 'O',
    name: 'Realty Income',
    currentPrice: 53.47,
    targetPrice: 62.56,
    upside: 17.0,
    conviction: 'medium',
    horizon: 'long',
    category: 'monthly_dividend',
    headline: 'Monatsausschütter bei attraktiver Bewertung',
    thesis: 'Monatliche Dividende, 5.5% Rendite, über 30 Jahre ohne Kürzung. Zinsgewitter hat REITs unter Druck gesetzt — Rebound-Potenzial bei Zinssenkungen beträchtlich. Mieter-Qualität erstklassig (Walmart, 7-Eleven, Dollar Tree).',
    risks: 'Zinsumfeld entscheidend, E-Commerce-Druck auf Einzelhandels-Mieter, Akquisitionen könnten Qualität verwässern.',
    catalysts: 'Jede Fed-Zinssenkung, Stabilisierung 10y-Renditen, Q1-Zahlen',
    expertVoices: [
      { source: 'BoA', rating: 'Buy', targetPrice: 60.72, date: '2026-03-12' },
      { source: 'Stifel', rating: 'Buy', targetPrice: 64.40, date: '2026-03-28' },
      { source: 'RBC', rating: 'Sector Perform', targetPrice: 55.20, date: '2026-04-08' }
    ]
  },
  {
    id: 'opp-muv2',
    ticker: 'MUV2.DE',
    name: 'Münchener Rück',
    currentPrice: 485.20,
    targetPrice: 550.00,
    upside: 13.4,
    conviction: 'high',
    horizon: 'medium',
    category: 'quality_income',
    headline: 'Best-in-Class Rückversicherer',
    thesis: 'Profitabler Zyklus in der Rückversicherung hält an. Starke Preisdurchsetzung bei Verlängerungen. Solvency-Quote erlaubt großzügige Kapitalrückflüsse. 19 € Dividende am 28.04.',
    risks: 'Überraschende Mega-Katastrophen, Kapitalmarkt-Verluste, Klimawandel-Reserving',
    catalysts: 'Dividendentermin 28.04., Mid-Year-Renewals Juli, Investorentag',
    expertVoices: [
      { source: 'Berenberg', rating: 'Buy', targetPrice: 560, date: '2026-03-22' },
      { source: 'Goldman', rating: 'Buy', targetPrice: 540, date: '2026-04-01' },
      { source: 'HSBC', rating: 'Buy', targetPrice: 555, date: '2026-03-18' }
    ]
  }
]

export const CONVICTION_COLOR = {
  high: 'bg-up/15 text-up',
  medium: 'bg-brand/15 text-brand-glow',
  low: 'bg-warn/15 text-warn'
}

export const CONVICTION_LABEL = {
  high: 'Hohe Überzeugung',
  medium: 'Mittlere Überzeugung',
  low: 'Niedrige Überzeugung'
}

export const HORIZON_LABEL = {
  short: 'Kurzfristig (0-3M)',
  medium: 'Mittelfristig (3-12M)',
  long: 'Langfristig (1J+)'
}

export const CATEGORY_LABEL = {
  dividend_value: 'Value + Dividende',
  dividend_aristocrat: 'Dividendenaristokrat',
  quality_income: 'Qualitäts-Income',
  monthly_dividend: 'Monatsausschütter',
  growth: 'Wachstum'
}
