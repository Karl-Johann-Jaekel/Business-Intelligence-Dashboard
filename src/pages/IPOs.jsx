import { useState } from 'react'
import { Rocket, TrendingUp, Clock, AlertCircle, DollarSign, ExternalLink } from 'lucide-react'
import { IPO_WATCHLIST, IPO_STATUS_LABEL, AI_RATING_LABEL, AI_RATING_COLOR } from '../data/ipos.js'

const STATUS_BADGE = {
  rumored: 'badge-neutral',
  filed: 'badge-warn',
  priced: 'badge-up',
  expected_soon: 'badge-brand'
}

const POTENTIAL_LABEL = {
  very_high: 'Sehr hoch',
  high: 'Hoch',
  medium: 'Mittel',
  low: 'Niedrig'
}

const POTENTIAL_COLOR = {
  very_high: 'text-up',
  high: 'text-up',
  medium: 'text-warn',
  low: 'text-down'
}

function formatLargeNumber(n, currency = 'USD') {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(0)} Mrd ${currency}`
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} Mio ${currency}`
  return `${n} ${currency}`
}

export default function IPOs() {
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('probability')

  const filtered = IPO_WATCHLIST.filter(ipo => {
    if (filter === 'all') return true
    if (filter === 'soon') return ipo.status === 'expected_soon' || ipo.status === 'filed'
    return ipo.status === filter
  })

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'probability') return b.probability - a.probability
    if (sortBy === 'valuation') return b.lastPrivateValuation - a.lastPrivateValuation
    return 0
  })

  const highProb = IPO_WATCHLIST.filter(i => i.probability >= 60).length
  const totalValuation = IPO_WATCHLIST.reduce((sum, i) => sum + i.lastPrivateValuation, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">IPO-Tracker</h1>
          <p className="text-slate-400 text-sm mt-1">
            Beobachtung erwarteter Börsengänge mit KI-Einschätzungen
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-3">
          <div className="card px-4 py-2">
            <div className="label">Beobachtet</div>
            <div className="font-display font-bold text-xl text-white">{IPO_WATCHLIST.length}</div>
          </div>
          <div className="card px-4 py-2">
            <div className="label">Hoch wahrscheinlich</div>
            <div className="font-display font-bold text-xl text-up">{highProb}</div>
          </div>
          <div className="card px-4 py-2">
            <div className="label">Σ Bewertung</div>
            <div className="font-display font-bold text-xl text-brand-glow">
              {formatLargeNumber(totalValuation)}
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="flex gap-1.5 flex-wrap">
          {[
            { v: 'all', l: 'Alle' },
            { v: 'expected_soon', l: 'Bald erwartet' },
            { v: 'filed', l: 'Eingereicht' },
            { v: 'rumored', l: 'Gerüchte' },
            { v: 'soon', l: 'Konkret (bald/filed)' }
          ].map(({ v, l }) => (
            <button
              key={v}
              onClick={() => setFilter(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === v ? 'bg-brand text-white' : 'bg-bg-hover text-slate-400 hover:text-slate-100'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-slate-400">Sortieren:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="input py-1 text-xs w-auto"
          >
            <option value="probability">Wahrscheinlichkeit</option>
            <option value="valuation">Bewertung</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {sorted.map(ipo => (
          <IPOCard key={ipo.id} ipo={ipo} />
        ))}
      </div>
    </div>
  )
}

function IPOCard({ ipo }) {
  return (
    <div className="card p-5 card-hover flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-bg-hover flex items-center justify-center text-2xl">
            {ipo.logo}
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white leading-tight">{ipo.name}</h3>
            <p className="text-xs text-slate-500">{ipo.sector}</p>
          </div>
        </div>
        <span className={`badge ${STATUS_BADGE[ipo.status]}`}>
          {IPO_STATUS_LABEL[ipo.status]}
        </span>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-bg-soft rounded-lg p-3">
          <div className="label">Bewertung (privat)</div>
          <div className="font-display font-semibold text-white mt-1">
            {formatLargeNumber(ipo.lastPrivateValuation, ipo.currency)}
          </div>
        </div>
        <div className="bg-bg-soft rounded-lg p-3">
          <div className="label">IPO-Zeitpunkt</div>
          <div className="font-display font-semibold text-white mt-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {ipo.rumoredDate}
          </div>
        </div>
      </div>

      {/* Probability Bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-1.5">
          <span className="label">Wahrscheinlichkeit IPO {new Date().getFullYear()}</span>
          <span className="text-xs font-mono text-brand-glow font-semibold">{ipo.probability}%</span>
        </div>
        <div className="h-1.5 bg-bg-soft rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand to-up rounded-full transition-all"
            style={{ width: `${ipo.probability}%` }}
          />
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-slate-400 mb-4 flex-1">{ipo.description}</p>

      {/* AI Analysis */}
      <div className="bg-brand/5 border border-brand/20 rounded-lg p-3 mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] uppercase tracking-wider text-brand-glow font-mono">
            KI-Einschätzung
          </span>
          <span className={`text-xs font-semibold ${AI_RATING_COLOR[ipo.aiRating]}`}>
            {AI_RATING_LABEL[ipo.aiRating]}
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{ipo.aiAnalysis}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
        <div className="flex items-center gap-1.5">
          <TrendingUp className={`w-3.5 h-3.5 ${POTENTIAL_COLOR[ipo.potential]}`} />
          <span className="text-xs text-slate-400">
            Potenzial: <span className={POTENTIAL_COLOR[ipo.potential]}>{POTENTIAL_LABEL[ipo.potential]}</span>
          </span>
        </div>
        <span className="text-[10px] text-slate-500">Gründer: {ipo.founder}</span>
      </div>
    </div>
  )
}
