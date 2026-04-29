import { useMemo, useState } from 'react'
import {
  Coins, Calendar, TrendingUp, Award, Sparkles, ExternalLink, ChevronDown, ChevronUp, Lightbulb
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { formatPercent } from '../data/stocks.js'
import { formatEUR, formatShares } from '../utils/currency.js'
import { DIVIDEND_RECOMMENDATIONS, getRatingColor } from '../data/dividendRecommendations.js'

const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez']

export default function Dividends() {
  const { holdings, totals, portfolioYield, addHolding } = usePortfolio()

  const monthlyDividends = useMemo(() => {
    const months = Array.from({ length: 12 }, (_, i) => ({
      month: MONTHS[i],
      monthIdx: i + 1,
      amount: 0,
      positions: []
    }))

    holdings.forEach(h => {
      if (!h.payoutMonths || h.payoutMonths.length === 0) return
      const perPayout = h.expectedAnnualDividend / h.payoutMonths.length
      h.payoutMonths.forEach(m => {
        months[m - 1].amount += perPayout
        months[m - 1].positions.push({
          ticker: h.ticker,
          amount: perPayout
        })
      })
    })

    return months
  }, [holdings])

  const avgMonthly = totals.expectedAnnualDividend / 12

  const topDividendStocks = [...holdings]
    .filter(h => h.expectedAnnualDividend > 0)
    .sort((a, b) => b.expectedAnnualDividend - a.expectedAnnualDividend)

  const aristocrats = holdings.filter(h => h.dividendYield > 3).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-display font-bold text-white">Dividenden-Strategie</h1>
        <p className="text-slate-400 text-sm mt-1">
          Erwartete jährliche Ausschüttungen + KI-Kaufempfehlungen mit Quellen
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card p-5 bg-gradient-to-br from-up/5 to-transparent border-up/20">
          <div className="flex items-start justify-between mb-3">
            <div className="label">Erwartet p.a.</div>
            <Coins className="w-5 h-5 text-up" />
          </div>
          <div className="font-display font-bold text-3xl text-up tabular-nums">
            {formatEUR(totals.expectedAnnualDividend)}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            ~ {formatEUR(avgMonthly)} / Monat im Schnitt
          </div>
        </div>
        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="label">Portfolio-Rendite</div>
            <TrendingUp className="w-5 h-5 text-brand-glow" />
          </div>
          <div className="font-display font-bold text-3xl text-white tabular-nums">
            {portfolioYield.toFixed(2)}%
          </div>
          <div className="text-xs text-slate-500 mt-1">Dividende / Marktwert</div>
        </div>
        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="label">Income-Positionen</div>
            <Award className="w-5 h-5 text-warn" />
          </div>
          <div className="font-display font-bold text-3xl text-white tabular-nums">
            {topDividendStocks.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">{aristocrats} mit Rendite &gt; 3%</div>
        </div>
        <div className="card p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="label">Stärkster Monat</div>
            <Calendar className="w-5 h-5 text-brand" />
          </div>
          <div className="font-display font-bold text-3xl text-white tabular-nums">
            {monthlyDividends.reduce((best, m) => (m.amount > best.amount ? m : best), { amount: 0 }).month || '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {formatEUR(Math.max(...monthlyDividends.map(m => m.amount)))}
          </div>
        </div>
      </div>

      {/* Monats-Diagramm */}
      <div className="card p-6">
        <div className="flex items-start justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-white">Ausschüttungs-Kalender</h3>
            <p className="text-xs text-slate-500 mt-0.5">Erwartete Dividenden pro Monat</p>
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyDividends} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <XAxis dataKey="month" stroke="#475569" fontSize={11} axisLine={false} tickLine={false} />
              <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false}
                tickFormatter={v => `${v.toFixed(0)}€`} />
              <Tooltip
                contentStyle={{
                  background: '#111826',
                  border: '1px solid #243047',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
                labelStyle={{ color: '#94a3b8' }}
                formatter={v => [formatEUR(v), 'Dividenden']}
                cursor={{ fill: 'rgba(59,130,246,0.05)' }}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {monthlyDividends.map((entry, idx) => (
                  <Cell
                    key={idx}
                    fill={entry.amount >= avgMonthly * 1.2 ? '#22c55e' : entry.amount >= avgMonthly * 0.5 ? '#3b82f6' : '#475569'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex items-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-up"></div>
            <span className="text-slate-400">Überdurchschnittlich</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-brand"></div>
            <span className="text-slate-400">Durchschnitt</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-slate-500"></div>
            <span className="text-slate-400">Wenig/keine</span>
          </div>
        </div>
      </div>

      {/* Tabelle: Dividenden pro Position */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="card p-6 lg:col-span-3">
          <h3 className="font-display font-semibold text-white mb-4">Dividende pro Position</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[10px] uppercase tracking-wider text-slate-500 border-b border-border-subtle">
                  <th className="py-2 font-medium">Aktie</th>
                  <th className="py-2 font-medium text-right">Stück</th>
                  <th className="py-2 font-medium text-right">Div./Aktie</th>
                  <th className="py-2 font-medium text-right">Rendite</th>
                  <th className="py-2 font-medium text-right">Jahressumme</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {topDividendStocks.map(h => (
                  <tr key={h.id} className="hover:bg-bg-hover/40">
                    <td className="py-3">
                      <div className="font-mono text-xs text-brand-glow">{h.ticker}</div>
                      <div className="text-slate-200 text-sm">{h.name}</div>
                    </td>
                    <td className="py-3 text-right font-mono text-slate-300">{formatShares(h.shares)}</td>
                    <td className="py-3 text-right font-mono text-slate-300">
                      {formatEUR(h.annualDividendPerShare, 4)}
                    </td>
                    <td className="py-3 text-right">
                      <span className={`badge ${h.dividendYield > 4 ? 'badge-up' : h.dividendYield > 2 ? 'badge-brand' : 'badge-neutral'}`}>
                        {h.dividendYield.toFixed(2)}%
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono font-semibold text-up">
                      {formatEUR(h.expectedAnnualDividend)}
                    </td>
                  </tr>
                ))}
                {topDividendStocks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-500">
                      Keine dividendenzahlenden Positionen im Portfolio.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <h3 className="font-display font-semibold text-white mb-4">Monatsdetails</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {monthlyDividends.map(m => (
              <div key={m.monthIdx} className="border-l-2 border-border pl-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-display font-semibold text-slate-200">{m.month}</span>
                  <span className={`font-mono font-semibold ${m.amount > 0 ? 'text-up' : 'text-slate-500'}`}>
                    {m.amount > 0 ? `+${formatEUR(m.amount)}` : '—'}
                  </span>
                </div>
                {m.positions.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {m.positions.map((p, i) => (
                      <span key={i} className="text-[10px] font-mono text-slate-400 bg-bg-soft px-1.5 py-0.5 rounded">
                        {p.ticker} +{p.amount.toFixed(2)}€
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KI-Kaufempfehlungen */}
      <RecommendationsSection
        portfolioTickers={new Set(holdings.map(h => h.ticker))}
        onAddToPortfolio={addHolding}
      />

      <p className="text-xs text-slate-500 italic">
        💡 Hinweis: Beträge sind Brutto-Schätzungen. Quellensteuer (z.B. 15% US-Dividenden) und Abgeltungssteuer
        (25% + Soli) sind nicht berücksichtigt. Die Empfehlungen sind exemplarisch und stellen keine Anlageberatung dar.
      </p>
    </div>
  )
}

// =============================================================================
// Empfehlungs-Sektion
// =============================================================================
function RecommendationsSection({ portfolioTickers, onAddToPortfolio }) {
  const [filter, setFilter] = useState('alle')
  const [expandedId, setExpandedId] = useState(null)

  const filtered = filter === 'alle'
    ? DIVIDEND_RECOMMENDATIONS
    : DIVIDEND_RECOMMENDATIONS.filter(r => r.rating === filter)

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            Kaufempfehlungen für Dividendenaktien
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Recherche-basierte Anregungen mit Begründung und Quellenangaben
          </p>
        </div>
        <div className="flex gap-1.5 bg-bg-soft p-1 rounded-lg border border-border-subtle">
          {[
            { v: 'alle', l: 'Alle' },
            { v: 'kaufen', l: 'Kaufen' },
            { v: 'beobachten', l: 'Beobachten' }
          ].map(f => (
            <button
              key={f.v}
              onClick={() => setFilter(f.v)}
              className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${
                filter === f.v
                  ? 'bg-brand text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {f.l}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(rec => (
          <RecommendationCard
            key={rec.id}
            recommendation={rec}
            inPortfolio={portfolioTickers.has(rec.ticker)}
            isExpanded={expandedId === rec.id}
            onToggleExpand={() => setExpandedId(expandedId === rec.id ? null : rec.id)}
            onAdd={(shares, avgPrice) => onAddToPortfolio({ ticker: rec.ticker, shares, avgPrice })}
          />
        ))}
      </div>
    </section>
  )
}

function RecommendationCard({ recommendation, inPortfolio, isExpanded, onToggleExpand, onAdd }) {
  const r = recommendation
  const ratingColor = getRatingColor(r.rating)

  const handleAdd = () => {
    const sharesStr = prompt(`Wie viele Aktien von ${r.ticker} möchtest du hinzufügen? (bis zu 6 Nachkommastellen)`)
    if (!sharesStr) return
    const shares = parseFloat(sharesStr)
    if (!shares || shares <= 0) {
      alert('Ungültige Stückzahl')
      return
    }
    const priceStr = prompt(`Einstandspreis pro Aktie in EUR? (Vorschlag: ${r.fairValue.toFixed(2)}€)`, r.fairValue.toFixed(2))
    if (!priceStr) return
    const price = parseFloat(priceStr)
    if (!price || price <= 0) {
      alert('Ungültiger Preis')
      return
    }
    onAdd(shares, price)
  }

  return (
    <div className="card p-5 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs text-brand-glow">{r.ticker}</span>
            <h3 className="font-display font-semibold text-white">{r.name}</h3>
          </div>
          <p className="text-sm text-slate-300 mt-2">{r.thesis}</p>
        </div>
        <span className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded border font-mono ${ratingColor}`}>
          {r.rating}
        </span>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3 mb-3 text-xs">
        <div className="bg-bg-soft rounded-lg p-2">
          <div className="text-slate-500 text-[10px] uppercase">Rendite</div>
          <div className="font-mono font-semibold text-up">{r.targetYield.toFixed(2)}%</div>
        </div>
        <div className="bg-bg-soft rounded-lg p-2">
          <div className="text-slate-500 text-[10px] uppercase">Fairer Wert</div>
          <div className="font-mono font-semibold text-slate-200">{formatEUR(r.fairValue)}</div>
        </div>
        <div className="bg-bg-soft rounded-lg p-2">
          <div className="text-slate-500 text-[10px] uppercase">Horizont</div>
          <div className="font-mono font-semibold text-slate-200">{r.timeframe}</div>
        </div>
      </div>

      {/* AI-Begründung */}
      <div className="flex gap-3 p-3 bg-brand/5 border border-brand/20 rounded-lg mb-3">
        <Sparkles className="w-4 h-4 text-brand-glow flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <div className="text-[10px] uppercase tracking-wider text-brand-glow font-mono mb-1">
            KI-Begründung (Top-Punkte)
          </div>
          <ul className="text-sm text-slate-300 space-y-1">
            {r.reasoning.slice(0, isExpanded ? r.reasoning.length : 3).map((point, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-brand-glow flex-shrink-0">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Erweiterte Details */}
      {isExpanded && (
        <>
          <div className="mb-3 p-3 bg-down/5 border border-down/20 rounded-lg">
            <div className="text-[10px] uppercase tracking-wider text-down font-mono mb-2">
              Risiken
            </div>
            <ul className="text-sm text-slate-300 space-y-1">
              {r.risks.map((risk, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-down flex-shrink-0">⚠</span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-3">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-mono mb-2">
              Quellen
            </div>
            <div className="space-y-1.5">
              {r.sources.map((src, i) => (
                <a
                  key={i}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs p-2 bg-bg-soft rounded-lg hover:bg-bg-hover transition-colors group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-brand-glow flex-shrink-0" />
                    <span className="text-slate-300 group-hover:text-brand-glow truncate">
                      {src.label}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 flex-shrink-0 ml-2">{src.date}</span>
                </a>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Footer-Buttons */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={onToggleExpand}
          className="flex-1 btn-secondary flex items-center justify-center gap-1 text-xs"
        >
          {isExpanded ? <><ChevronUp className="w-3 h-3" /> Weniger</> : <><ChevronDown className="w-3 h-3" /> Risiken & Quellen</>}
        </button>
        {!inPortfolio ? (
          <button onClick={handleAdd} className="flex-1 btn-primary text-xs">
            Zu Portfolio
          </button>
        ) : (
          <span className="flex-1 text-center text-xs text-up py-2 px-3 bg-up/10 rounded-lg border border-up/20">
            ✓ im Portfolio
          </span>
        )}
      </div>
    </div>
  )
}
