import { useState } from 'react'
import { Brain, TrendingUp, Target, AlertTriangle, Sparkles, Check } from 'lucide-react'
import {
  AI_OPPORTUNITIES,
  CONVICTION_COLOR,
  CONVICTION_LABEL,
  HORIZON_LABEL,
  CATEGORY_LABEL
} from '../data/opportunities.js'
import { formatPercent } from '../data/stocks.js'
import { formatEUR } from '../utils/currency.js'
import { usePortfolio } from '../context/PortfolioContext.jsx'

export default function Insights() {
  const [convictionFilter, setConvictionFilter] = useState('all')
  const [horizonFilter, setHorizonFilter] = useState('all')
  const { holdings, addHolding } = usePortfolio()

  const filtered = AI_OPPORTUNITIES.filter(o => {
    if (convictionFilter !== 'all' && o.conviction !== convictionFilter) return false
    if (horizonFilter !== 'all' && o.horizon !== horizonFilter) return false
    return true
  })

  const inPortfolio = (ticker) => holdings.some(h => h.ticker === ticker)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand to-purple-500 flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-display font-bold text-white">KI-Insights</h1>
          </div>
          <p className="text-slate-400 text-sm mt-2">
            Günstige Kaufgelegenheiten mit KI-generierten Experteneinschätzungen
          </p>
        </div>

        <div className="card px-4 py-3 max-w-sm">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">KI-Modus</div>
          <div className="text-sm text-slate-200 mt-1">
            <span className="text-brand-glow">●</span> Simulierte Analysen aktiv
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Für echte KI-Analysen: Anthropic-API im Code anbinden (siehe README)
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="card p-4 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Überzeugung:</span>
          <div className="flex gap-1">
            {[
              { v: 'all', l: 'Alle' },
              { v: 'high', l: 'Hoch' },
              { v: 'medium', l: 'Mittel' },
              { v: 'low', l: 'Niedrig' }
            ].map(({ v, l }) => (
              <button
                key={v}
                onClick={() => setConvictionFilter(v)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  convictionFilter === v ? 'bg-brand text-white' : 'bg-bg-hover text-slate-400 hover:text-slate-100'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Horizont:</span>
          <div className="flex gap-1">
            {[
              { v: 'all', l: 'Alle' },
              { v: 'short', l: 'Kurz' },
              { v: 'medium', l: 'Mittel' },
              { v: 'long', l: 'Lang' }
            ].map(({ v, l }) => (
              <button
                key={v}
                onClick={() => setHorizonFilter(v)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  horizonFilter === v ? 'bg-brand text-white' : 'bg-bg-hover text-slate-400 hover:text-slate-100'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunities */}
      <div className="space-y-4">
        {filtered.map(opp => (
          <OpportunityCard
            key={opp.id}
            opp={opp}
            inPortfolio={inPortfolio(opp.ticker)}
            onAdd={(ticker, price) => {
              const shares = prompt(`Wieviele Aktien von ${ticker} hinzufügen?`, '10')
              if (shares && parseFloat(shares) > 0) {
                addHolding({ ticker, shares: parseFloat(shares), avgPrice: price })
              }
            }}
          />
        ))}

        {filtered.length === 0 && (
          <div className="card p-12 text-center text-slate-500">
            Keine Gelegenheiten mit den aktuellen Filtern.
          </div>
        )}
      </div>
    </div>
  )
}

function OpportunityCard({ opp, inPortfolio, onAdd }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="card p-5 card-hover">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className={`badge ${CONVICTION_COLOR[opp.conviction]}`}>
              <Sparkles className="w-3 h-3" />
              {CONVICTION_LABEL[opp.conviction]}
            </span>
            <span className="badge badge-neutral">{HORIZON_LABEL[opp.horizon]}</span>
            <span className="badge badge-brand">{CATEGORY_LABEL[opp.category]}</span>
            {inPortfolio && (
              <span className="badge badge-up">
                <Check className="w-3 h-3" /> Im Portfolio
              </span>
            )}
          </div>
          <h3 className="font-display font-bold text-lg text-white mt-2">{opp.headline}</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-mono text-xs text-brand-glow">{opp.ticker}</span>
            <span className="text-slate-400 text-sm">· {opp.name}</span>
          </div>
        </div>

        {/* Preis/Ziel */}
        <div className="flex gap-4 items-start">
          <div className="text-right">
            <div className="label">Aktuell</div>
            <div className="font-display font-semibold text-white">{formatEUR(opp.currentPrice)}</div>
          </div>
          <div className="text-right">
            <div className="label">Kursziel</div>
            <div className="font-display font-semibold text-up">{formatEUR(opp.targetPrice)}</div>
          </div>
          <div className="text-right">
            <div className="label">Upside</div>
            <div className="font-display font-bold text-xl text-up flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {formatPercent(opp.upside)}
            </div>
          </div>
        </div>
      </div>

      {/* Thesis */}
      <div className="flex gap-3 mt-4">
        <div className="flex-shrink-0 w-7 h-7 rounded-md bg-gradient-to-br from-brand to-purple-500 flex items-center justify-center">
          <Brain className="w-3.5 h-3.5 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-[10px] uppercase tracking-wider text-brand-glow font-mono mb-1">
            KI-These
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">{opp.thesis}</p>
        </div>
      </div>

      {/* Expand Button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-3 text-xs text-brand-glow hover:underline"
      >
        {expanded ? 'Weniger anzeigen ↑' : 'Risiken, Katalysatoren & Analysten-Stimmen anzeigen ↓'}
      </button>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-border-subtle space-y-4">
          {/* Risiken */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-7 h-7 rounded-md bg-down/15 flex items-center justify-center">
              <AlertTriangle className="w-3.5 h-3.5 text-down" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wider text-down font-mono mb-1">Risiken</div>
              <p className="text-sm text-slate-300">{opp.risks}</p>
            </div>
          </div>

          {/* Katalysatoren */}
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-7 h-7 rounded-md bg-up/15 flex items-center justify-center">
              <Target className="w-3.5 h-3.5 text-up" />
            </div>
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wider text-up font-mono mb-1">Katalysatoren</div>
              <p className="text-sm text-slate-300">{opp.catalysts}</p>
            </div>
          </div>

          {/* Expert Voices */}
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono mb-2">
              Analysten-Stimmen
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {opp.expertVoices.map((voice, idx) => {
                const ratingColor =
                  ['Buy', 'Strong Buy', 'Overweight', 'Outperform'].includes(voice.rating)
                    ? 'text-up'
                    : ['Sell', 'Underperform'].includes(voice.rating)
                    ? 'text-down'
                    : 'text-slate-300'
                return (
                  <div key={idx} className="bg-bg-soft rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-200">{voice.source}</span>
                      <span className={`text-xs font-mono ${ratingColor}`}>{voice.rating}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs text-slate-500">Kursziel</span>
                      <span className="font-mono text-sm text-white">
                        {formatEUR(voice.targetPrice)}
                      </span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1">{voice.date}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Add-to-portfolio Action */}
          {!inPortfolio && (
            <div className="flex justify-end">
              <button
                onClick={() => onAdd(opp.ticker, opp.currentPrice)}
                className="btn-primary text-sm"
              >
                Zum Portfolio hinzufügen
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
