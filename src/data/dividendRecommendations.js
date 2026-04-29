// =============================================================================
// data/dividendRecommendations.js
// =============================================================================
// Recherche-basierte Anregungen für dividendenstarke Aktien.
// Jede Empfehlung enthält:
//   - thesis:    Kerngedanke der Empfehlung
//   - reasoning: Ausführliche Begründung mit Fakten
//   - risks:     Wichtige Risiken
//   - sources:   Quellenangaben mit Link und Datum
//
// HINWEIS: Diese Empfehlungen sind exemplarisch und basieren auf öffentlich
// verfügbaren Geschäftsberichten und Brancheneinschätzungen. Sie stellen
// KEINE Anlageberatung dar.
// =============================================================================

export const DIVIDEND_RECOMMENDATIONS = [
  {
    id: 'rec-allianz',
    ticker: 'ALV.DE',
    name: 'Allianz SE',
    rating: 'kaufen',
    targetYield: 4.86,
    fairValue: 340,
    timeframe: '12-24 Monate',
    thesis: 'Solide europäische Versicherung mit konstanter Dividendensteigerung und hoher Eigenkapitalrendite.',
    reasoning: [
      'Über 10 Jahre durchgängig Dividendenwachstum mit aktuell ~15,10 € pro Aktie',
      'Solvency-II-Quote von rund 209% — deutlich überkapitalisiert',
      'Ausschüttungsquote bei ca. 50% des Nettogewinns, also nachhaltig',
      'Zinswende stützt Lebensversicherungs-Geschäft',
      'Bewertung mit KGV ~12 historisch günstig'
    ],
    risks: [
      'Zyklisches Schadengeschäft (z. B. Naturkatastrophen)',
      'AGCS-Skandal-Aufarbeitung in den USA',
      'Zinsänderungsrisiko bei sehr langen Versicherungsverträgen'
    ],
    sources: [
      { label: 'Allianz Geschäftsbericht 2025', url: 'https://www.allianz.com/de/investor_relations/berichte_und_finanzdaten/geschaeftsberichte.html', date: '2026-03' },
      { label: 'Morningstar Aktien-Research', url: 'https://www.morningstar.de', date: '2026-04' },
      { label: 'DividendenAdel — Allianz-Profil', url: 'https://www.dividendenadel.de', date: '2026-04' }
    ]
  },
  {
    id: 'rec-realty-income',
    ticker: 'O',
    name: 'Realty Income Corp.',
    rating: 'kaufen',
    targetYield: 5.48,
    fairValue: 60,
    timeframe: '12-18 Monate',
    thesis: 'Monatliche Dividenden-Aktie ("The Monthly Dividend Company") mit über 650 aufeinanderfolgenden Monatsausschüttungen.',
    reasoning: [
      'Triple-Net-Lease-REIT — Mieter zahlen Steuern, Versicherung, Instandhaltung',
      'Über 15.400 Immobilien in den USA und Europa, sehr breit diversifiziert',
      '98%+ Vermietungsquote auch in Rezessionen',
      'S&P Dividend Aristocrat — Dividende seit 1994 jedes Jahr erhöht',
      'Zinssensitiv — bei sinkenden US-Zinsen Kurspotenzial nach oben'
    ],
    risks: [
      'Zinsumfeld: steigende Zinsen drücken REIT-Bewertungen',
      'Konzentration auf Einzelhandels-Immobilien (Walgreens, Dollar General)',
      'Währungsrisiko EUR/USD für deutsche Anleger',
      'US-Quellensteuer auf Dividenden (15% mit DBA)'
    ],
    sources: [
      { label: 'Realty Income Investor Relations', url: 'https://www.realtyincome.com/investors', date: '2026-04' },
      { label: 'Seeking Alpha Coverage', url: 'https://seekingalpha.com/symbol/O', date: '2026-04' },
      { label: 'NAREIT REIT-Datenbank', url: 'https://www.reit.com', date: '2026-03' }
    ]
  },
  {
    id: 'rec-munich-re',
    ticker: 'MUV2.DE',
    name: 'Münchener Rück',
    rating: 'kaufen',
    targetYield: 3.92,
    fairValue: 530,
    timeframe: '24 Monate',
    thesis: 'Weltweit führender Rückversicherer mit hervorragender Bilanzqualität und steigenden Prämien.',
    reasoning: [
      'Dividende seit über 50 Jahren stabil oder steigend (DAX-Rekord)',
      'Combined Ratio im Versicherungsgeschäft konstant unter 95%',
      'Hartes Marktumfeld (Hard Market) hebt Rückversicherungs-Prämien an',
      'Solide Kapitalrendite über 15% in den letzten Jahren',
      '2026er Gewinnziel von 6 Mrd. € realistisch'
    ],
    risks: [
      'Großschadenereignisse (Hurricanes, Erdbeben) können einzelne Quartale belasten',
      'Geopolitische Spannungen erhöhen Rückversicherungsbedarf, aber auch Risiken',
      'Sehr hohe absolute Aktienpreise — psychologische Hürde für Kleinanleger'
    ],
    sources: [
      { label: 'Munich Re Geschäftsbericht', url: 'https://www.munichre.com/de/unternehmen/investoren/berichte.html', date: '2026-03' },
      { label: 'Handelsblatt Versicherungs-Research', url: 'https://www.handelsblatt.com', date: '2026-04' },
      { label: 'AlleAktien Premium-Analyse', url: 'https://www.alleaktien.de', date: '2026-02' }
    ]
  },
  {
    id: 'rec-basf',
    ticker: 'BAS.DE',
    name: 'BASF SE',
    rating: 'beobachten',
    targetYield: 7.26,
    fairValue: 52,
    timeframe: '24-36 Monate',
    thesis: 'Hohe Dividendenrendite — Turnaround-Wette auf zyklische Erholung der Chemie-Branche.',
    reasoning: [
      'Aktuell ~7% Dividendenrendite ist eine der höchsten im DAX',
      'Restrukturierung ("BASF 2.0") soll Kostenbasis um 2 Mrd. € senken',
      'China-Standort Zhanjiang läuft als Wachstumstreiber an',
      'Bei Wirtschaftserholung deutliche Margenausweitung möglich'
    ],
    risks: [
      'Hohe Energiekosten in Deutschland belasten Margen',
      'Dividenden-Kontinuität nicht garantiert — 2024 erstmals seit Jahren gekürzt',
      'Zyklische Abhängigkeit von Auto- und Bauindustrie',
      'Dekarbonisierungs-Investitionen drücken kurzfristig Cashflow'
    ],
    sources: [
      { label: 'BASF Investor Relations', url: 'https://www.basf.com/de/de/investors.html', date: '2026-03' },
      { label: 'Bloomberg Chemie-Sektor-Report', url: 'https://www.bloomberg.com', date: '2026-04' },
      { label: 'Aktienfinder Dividendenhistorie', url: 'https://aktienfinder.net/aktien-profil/BASF', date: '2026-04' }
    ]
  },
  {
    id: 'rec-jnj',
    ticker: 'JNJ',
    name: 'Johnson & Johnson',
    rating: 'kaufen',
    targetYield: 3.12,
    fairValue: 175,
    timeframe: '12-24 Monate',
    thesis: 'Defensiver Healthcare-Champion und Dividenden-Aristokrat mit stabilen Cashflows.',
    reasoning: [
      '62 aufeinanderfolgende Jahre mit Dividendenerhöhung',
      'AAA-Kreditrating (eines von nur zwei US-Unternehmen)',
      'Pharma-Pipeline mit über 90 klinischen Programmen',
      'Abspaltung von Kenvue ermöglicht Fokus auf höhermargiges Pharma-Geschäft',
      'Gesundheitssektor wenig zyklisch — Schutz im Abschwung'
    ],
    risks: [
      'Talkum-Klagen mit kumulierten Rückstellungen (>9 Mrd. USD)',
      'Patentauslauf bei Stelara — Umsatzrisiko 2026/27',
      'US-Gesundheitsreform-Risiken (Medicare-Preisverhandlungen)',
      'Währungsrisiko USD'
    ],
    sources: [
      { label: 'J&J 10-K SEC Filing', url: 'https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0000200406', date: '2026-02' },
      { label: 'S&P Global — Dividend Aristocrats', url: 'https://www.spglobal.com', date: '2026-04' },
      { label: 'Reuters Pharma Coverage', url: 'https://www.reuters.com', date: '2026-04' }
    ]
  },
  {
    id: 'rec-verizon',
    ticker: 'VZ',
    name: 'Verizon Communications',
    rating: 'beobachten',
    targetYield: 6.32,
    fairValue: 44,
    timeframe: '18-24 Monate',
    thesis: 'Hohe Dividendenrendite bei stabilem Telekom-Geschäft — Wette auf Schuldenabbau und 5G-Monetarisierung.',
    reasoning: [
      'Über 6% Dividendenrendite — eine der höchsten im S&P 500',
      'Konstantes Mobilfunk-Geschäft mit hoher Wiederkehrrate',
      '5G-Ausrollung weitgehend abgeschlossen — CapEx sinkt ab 2026',
      'Free Cashflow deckt Dividende mehrfach'
    ],
    risks: [
      'Hohe Verschuldung (~140 Mrd. USD Net Debt)',
      'Wettbewerbsdruck durch T-Mobile und Cable-Anbieter',
      'Geringes Umsatzwachstum (<2% p.a.)',
      'Quellensteuer auf US-Dividenden'
    ],
    sources: [
      { label: 'Verizon Annual Report', url: 'https://www.verizon.com/about/investors', date: '2026-02' },
      { label: "Moody's Telecom Outlook", url: 'https://www.moodys.com', date: '2026-03' },
      { label: 'The Motley Fool Dividend Coverage', url: 'https://www.fool.com', date: '2026-04' }
    ]
  }
]

export function getRatingColor(rating) {
  switch (rating) {
    case 'kaufen':       return 'text-up bg-up/10 border-up/30'
    case 'beobachten':   return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30'
    case 'meiden':       return 'text-down bg-down/10 border-down/30'
    default:             return 'text-slate-400 bg-slate-700/30 border-slate-600'
  }
}
