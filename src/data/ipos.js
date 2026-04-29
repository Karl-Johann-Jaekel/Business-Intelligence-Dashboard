// =============================================================================
// IPO_WATCHLIST
// =============================================================================
// Beobachtungsliste für erwartete IPOs. Da diese Firmen privat sind, basieren
// Bewertungen auf Berichten aus Medien (Reuters, Bloomberg, Tech-Media) und
// sind Schätzungen. Reale Daten müssten regelmäßig gepflegt werden.
//
// Status:
//   rumored     → Gerüchte/Medienspekulation
//   filed       → S-1 eingereicht
//   priced      → Preis festgelegt
//   expected_soon → Konkretes Debüt erwartet
// =============================================================================

export const IPO_WATCHLIST = [
  {
    id: 'spacex',
    name: 'SpaceX',
    founder: 'Elon Musk',
    sector: 'Aerospace',
    status: 'rumored',
    rumoredDate: '2026-2027',
    lastPrivateValuation: 350_000_000_000,
    currency: 'USD',
    logo: '🚀',
    description: 'Starlink könnte separat an die Börse gehen. Gerüchte deuten auf Spin-off in 2026 hin. Bewertung bei letztem Tenderangebot 350 Mrd USD.',
    aiRating: 'strong_buy_at_ipo',
    aiAnalysis: 'Starlink-ARR über 10 Mrd USD, Wachstum über 80% YoY. Marktführerschaft LEO-Satelliten. Risiko: Musk-Exposure, Regulierung. Expert-Konsens: Premium-Bewertung gerechtfertigt.',
    probability: 35,
    potential: 'high'
  },
  {
    id: 'openai',
    name: 'OpenAI',
    founder: 'Sam Altman',
    sector: 'Artificial Intelligence',
    status: 'rumored',
    rumoredDate: '2027+',
    lastPrivateValuation: 500_000_000_000,
    currency: 'USD',
    logo: '🧠',
    description: 'Strukturelle Umwandlung zu Public Benefit Corp. IPO-Zeitpunkt unklar. Jüngste Bewertung bei Secondary-Sale 500 Mrd USD.',
    aiRating: 'watch',
    aiAnalysis: 'ChatGPT-Revenue wachsend, aber hoher Compute-Burn. Microsoft-Abhängigkeit ein Faktor. Bewertung extrem — Rechtfertigung hängt von Monetarisierungs-Kurve ab. Volatilität bei IPO erwartet.',
    probability: 20,
    potential: 'very_high'
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    founder: 'Dario & Daniela Amodei',
    sector: 'Artificial Intelligence',
    status: 'rumored',
    rumoredDate: 'unklar',
    lastPrivateValuation: 61_500_000_000,
    currency: 'USD',
    logo: '🤖',
    description: 'Claude-Entwickler. Starkes Enterprise-Wachstum, fokussiert auf Safety. Keine IPO-Pläne kommuniziert, aber häufig spekuliert.',
    aiRating: 'watch',
    aiAnalysis: 'API-Revenue wächst rasant durch Enterprise-Adoption. Safety-Fokus könnte Premium-Bewertung rechtfertigen. Amazon-Investment als strategische Sicherung. IPO mittelfristig möglich.',
    probability: 15,
    potential: 'very_high'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    founder: 'Collison Brothers',
    sector: 'Fintech',
    status: 'rumored',
    rumoredDate: '2026',
    lastPrivateValuation: 91_500_000_000,
    currency: 'USD',
    logo: '💳',
    description: 'Zahlungsinfrastruktur-Gigant. Tender-Offers lassen auf Liquidität für Mitarbeiter schließen — klassisches Vorspiel für IPO.',
    aiRating: 'buy_at_ipo',
    aiAnalysis: 'Profitabel, mit 1+ Billion USD Processing-Volumen. Starke Entwickler-Mindshare. Konkurrenz von Adyen und PayPal. Fair Value bei IPO voraussichtlich im oberen Bewertungs-Range.',
    probability: 55,
    potential: 'medium'
  },
  {
    id: 'databricks',
    name: 'Databricks',
    founder: 'Ali Ghodsi',
    sector: 'Data/AI Platform',
    status: 'expected_soon',
    rumoredDate: 'Q2-Q3 2026',
    lastPrivateValuation: 62_000_000_000,
    currency: 'USD',
    logo: '📊',
    description: 'Unified Data & AI Platform. Konkurrent zu Snowflake. Jüngste Finanzierung bei 62 Mrd USD — IPO als nächster logischer Schritt.',
    aiRating: 'strong_buy_at_ipo',
    aiAnalysis: 'ARR über 3 Mrd USD, 60%+ Wachstum. Starke KI-Produkt-Positionierung mit MosaicML-Akquisition. Lakehouse-Architektur gewinnt Marktanteile. Vergleich Snowflake: Databricks fundamental stärker bewertet.',
    probability: 75,
    potential: 'high'
  },
  {
    id: 'canva',
    name: 'Canva',
    founder: 'Melanie Perkins',
    sector: 'Design/SaaS',
    status: 'rumored',
    rumoredDate: '2026',
    lastPrivateValuation: 32_000_000_000,
    currency: 'USD',
    logo: '🎨',
    description: 'Design-Tool mit 220 Mio+ monatlichen Nutzern. Profitabel. IPO seit Jahren spekuliert, Timing offen.',
    aiRating: 'watch',
    aiAnalysis: 'Solide Fundamentaldaten, aber SaaS-Multiples aktuell unter Druck. Konkurrenz zu Adobe, Figma (nun privat wieder). Bewertungs-Kompression seit letzter Runde möglich.',
    probability: 40,
    potential: 'medium'
  },
  {
    id: 'shein',
    name: 'Shein',
    founder: 'Chris Xu',
    sector: 'E-Commerce',
    status: 'filed',
    rumoredDate: 'Q2 2026',
    lastPrivateValuation: 66_000_000_000,
    currency: 'USD',
    logo: '👚',
    description: 'Fast-Fashion-Riese. Vertrauliche IPO-Einreichung bei SEC und London. Politische Spannungen um Lieferketten.',
    aiRating: 'avoid',
    aiAnalysis: 'Regulatorische Risiken (UFLPA, EU-Maßnahmen). Margin-Kompression durch Konkurrenz (Temu). ESG-Bedenken könnten institutionelle Investoren abschrecken. Vorsicht geboten.',
    probability: 70,
    potential: 'low'
  },
  {
    id: 'klarna',
    name: 'Klarna',
    founder: 'Sebastian Siemiatkowski',
    sector: 'Fintech/BNPL',
    status: 'filed',
    rumoredDate: 'H1 2026',
    lastPrivateValuation: 14_600_000_000,
    currency: 'USD',
    logo: '💰',
    description: 'BNPL-Marktführer in Europa. US-Expansion treibt Wachstum. Profitable seit 2024 wieder.',
    aiRating: 'buy_at_ipo',
    aiAnalysis: 'Turnaround-Story intakt. Kreditqualität deutlich verbessert. Wachstum in US zweistellig. Risiko: Konsumklima, Konkurrenz durch Affirm. Bewertung gegenüber 2021-Peak (46 Mrd) deutlich realistischer.',
    probability: 65,
    potential: 'medium'
  },
  {
    id: 'revolut',
    name: 'Revolut',
    founder: 'Nik Storonsky',
    sector: 'Fintech/Neobank',
    status: 'rumored',
    rumoredDate: '2026',
    lastPrivateValuation: 48_000_000_000,
    currency: 'USD',
    logo: '🏦',
    description: 'Globale Neobank mit 50+ Mio Nutzern. UK-Banklizenz erhalten. IPO-Standort zwischen London und NYC umkämpft.',
    aiRating: 'watch',
    aiAnalysis: 'Profitabel, breite Produktpalette. Krypto-Handel, Aktien-Handel, FX — diversifizierte Revenue Streams. Regulatorische Komplexität ein Faktor. IPO-Standort wird Bewertung beeinflussen.',
    probability: 45,
    potential: 'medium'
  }
]

export const IPO_STATUS_LABEL = {
  rumored: 'Gerüchte',
  filed: 'S-1 eingereicht',
  priced: 'Preis fixiert',
  expected_soon: 'Bald erwartet'
}

export const AI_RATING_LABEL = {
  strong_buy_at_ipo: 'Starker Kauf bei IPO',
  buy_at_ipo: 'Kauf bei IPO',
  watch: 'Beobachten',
  avoid: 'Meiden'
}

export const AI_RATING_COLOR = {
  strong_buy_at_ipo: 'text-up',
  buy_at_ipo: 'text-up',
  watch: 'text-warn',
  avoid: 'text-down'
}
