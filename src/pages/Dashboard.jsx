import { useMemo, useState } from 'react'
import { TrendingUp, TrendingDown, Briefcase, Coins, CalendarClock, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { formatPercent } from '../data/stocks.js'
import { formatEUR } from '../utils/currency.js'
import { getAllEvents } from '../data/calendarEvents.js'
import { differenceInDays, parseISO, format } from 'date-fns'
import { de } from 'date-fns/locale'

// =============================================================================
// Zeitraum-Konfigurationen für die Performance-Tabs
// =============================================================================
// Jeder Zeitraum hat:
//   - points:      Anzahl der Datenpunkte für den Chart
//   - tickFormat:  Wie die X-Achse beschriftet wird
//   - startFactor: Wie viel niedriger der Startwert relativ zum aktuellen Wert ist
//                  (Simuliert grobe Performance-Bandbreite pro Zeitraum)
//   - volatility:  Schwankungsbreite pro Schritt
//
// Bei einer echten API würde man hier echte historische Daten einlesen.
// =============================================================================
const TIMEFRAMES = {
  '1T': { points: 24, label: '1 Tag',     tickEvery: 4,  startFactor: 0.997, volatility: 0.003, suffix: 'h' },
  '1W': { points: 7,  label: '1 Woche',   tickEvery: 1,  startFactor: 0.985, volatility: 0.008, suffix: 'T' },
  '1M': { points: 30, label: '1 Monat',   tickEvery: 5,  startFactor: 0.95,  volatility: 0.012, suffix: 'T' },
  '1J': { points: 52, label: '1 Jahr',    tickEvery: 8,  startFactor: 0.78,  volatility: 0.025, suffix: 'W' },
  'GES': { points: 60, label: 'Gesamt',   tickEvery: 12, startFactor: 0.55,  volatility: 0.030, suffix: 'M' }
}

// Deterministischer Seed je Timeframe & Wert, damit der Chart bei Tab-Wechsel
// nicht immer komplett neue Zahlen zeigt
function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function generateChartData(currentValue, timeframeKey) {
  const tf = TIMEFRAMES[timeframeKey]
  const seed = Math.floor(currentValue) + timeframeKey.charCodeAt(0) * 100
  const rnd = seededRandom(seed)
  const data = []
  let v = currentValue * tf.startFactor
  const drift = (currentValue - v) / tf.points
  for (let i = 0; i < tf.points; i++) {
    const change = (rnd() - 0.5) * tf.volatility
    v = v * (1 + change) + drift * 0.6
    data.push({
      idx: i,
      label: timeframeKey === '1T' ? `${i}${tf.suffix}` :
             timeframeKey === '1W' ? `T${i + 1}` :
             timeframeKey === '1M' ? `T-${tf.points - i}` :
             timeframeKey === '1J' ? `W${i + 1}` :
             `M-${tf.points - i}`,
      value: Math.round(v)
    })
  }
  // Letzten Wert auf aktuellen Portfoliowert kalibrieren
  data[data.length - 1].value = currentValue
  return data
}

export default function Dashboard() {
  const { holdings, totals, totalGain, totalGainPct, portfolioYield } = usePortfolio()
  const today = new Date()
  const [timeframe, setTimeframe] = useState('1M')

  const chartData = useMemo(
    () => generateChartData(totals.value, timeframe),
    [totals.value, timeframe]
  )

  // Performance für gewählten Zeitraum berechnen
  const tfStartValue = chartData[0]?.value ?? totals.value
  const tfGain = totals.value - tfStartValue
  const tfGainPct = tfStartValue > 0 ? (tfGain / tfStartValue) * 100 : 0

  // Top 5 Positionen nach Wert
  const topHoldings = [...holdings].sort((a, b) => b.value - a.value).slice(0, 5)

  // Nächste 5 Events
  const allEvents = getAllEvents(holdings)
  const upcomingEvents = allEvents
    .filter(e => parseISO(e.date) >= today)
    .slice(0, 5)

  // Nächste Dividenden-Ausschüttungen
  const upcomingDividends = holdings
    .filter(h => h.nextDividendAmount > 0)
    .map(h => ({
      ticker: h.ticker,
      name: h.name,
      date: h.nextDividendDate,
      amount: h.shares * h.nextDividendAmount
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4)

  return (
    <div className="space-y-6">
      {/* Seiten-Überschrift */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-1">
            Willkommen zurück · {format(today, 'EEEE, d. MMMM yyyy', { locale: de })}
          </p>
        </div>
      </div>

      {/* KPI Kacheln */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Portfoliowert"
          value={formatEUR(totals.value)}
          delta={`${totalGain >= 0 ? '+' : ''}${formatEUR(totalGain)}`}
          deltaPct={totalGainPct}
          icon={Briefcase}
        />
        <KpiCard
          label={`Performance ${TIMEFRAMES[timeframe].label}`}
          value={formatPercent(tfGainPct)}
          delta={`${tfGain >= 0 ? '+' : ''}${formatEUR(tfGain)}`}
          deltaPct={tfGainPct}
          icon={tfGainPct >= 0 ? TrendingUp : TrendingDown}
        />
        <KpiCard
          label="Jährliche Dividenden"
          value={formatEUR(totals.expectedAnnualDividend)}
          delta={`${portfolioYield.toFixed(2)}% Rendite`}
          neutral
          icon={Coins}
        />
        <KpiCard
          label="Positionen"
          value={holdings.length.toString()}
          delta={`${new Set(holdings.map(h => h.sector)).size} Sektoren`}
          neutral
          icon={CalendarClock}
        />
      </div>

      {/* Chart + Top Holdings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart mit Zeitraum-Tabs */}
        <div className="card p-6 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
            <div>
              <h3 className="font-display font-semibold text-white">Portfolio-Wert</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Zeitraum: {TIMEFRAMES[timeframe].label} · Simulierter Verlauf
              </p>
            </div>
            <div className="flex flex-wrap gap-1 bg-bg-soft p-1 rounded-lg border border-border-subtle">
              {Object.keys(TIMEFRAMES).map(key => (
                <button
                  key={key}
                  onClick={() => setTimeframe(key)}
                  className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-colors ${
                    timeframe === key
                      ? 'bg-brand text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* Performance-Banner für gewählten Zeitraum */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-2xl font-display font-bold text-white tabular-nums">
              {formatEUR(totals.value)}
            </span>
            <span className={`text-sm font-mono font-semibold ${tfGainPct >= 0 ? 'text-up' : 'text-down'}`}>
              {tfGainPct >= 0 ? '▲' : '▼'} {formatPercent(tfGainPct)}
            </span>
            <span className={`text-xs ${tfGain >= 0 ? 'text-up/80' : 'text-down/80'}`}>
              {tfGain >= 0 ? '+' : ''}{formatEUR(tfGain)} in {TIMEFRAMES[timeframe].label}
            </span>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={tfGainPct >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={tfGainPct >= 0 ? '#22c55e' : '#ef4444'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="label" stroke="#475569" fontSize={10} axisLine={false} tickLine={false}
                  interval={Math.max(0, Math.floor(chartData.length / 8))} />
                <YAxis stroke="#475569" fontSize={10} axisLine={false} tickLine={false}
                  tickFormatter={v => `${(v / 1000).toFixed(0)}k`} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{
                    background: '#111826',
                    border: '1px solid #243047',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                  labelStyle={{ color: '#94a3b8' }}
                  formatter={v => [formatEUR(v), 'Wert']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={tfGainPct >= 0 ? '#22c55e' : '#ef4444'}
                  strokeWidth={2}
                  fill="url(#portfolioGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Nächste Dividenden */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-white">Nächste Dividenden</h3>
            <Link to="/dividenden" className="text-xs text-brand-glow hover:underline flex items-center gap-1">
              Alle <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingDividends.length === 0 && (
              <p className="text-sm text-slate-500 italic">Keine anstehenden Ausschüttungen.</p>
            )}
            {upcomingDividends.map(d => {
              const daysUntil = differenceInDays(parseISO(d.date), today)
              return (
                <div key={d.ticker} className="flex items-start justify-between pb-3 border-b border-border-subtle last:border-0 last:pb-0">
                  <div>
                    <div className="font-mono text-xs text-brand-glow">{d.ticker}</div>
                    <div className="text-sm text-slate-200 font-medium">{d.name}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">
                      {format(parseISO(d.date), 'dd.MM.yyyy')} · in {daysUntil} Tagen
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-semibold text-up text-sm">
                      +{formatEUR(d.amount)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Top Holdings + Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-white">Top Positionen</h3>
            <Link to="/portfolio" className="text-xs text-brand-glow hover:underline flex items-center gap-1">
              Alle <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[10px] uppercase tracking-wider text-slate-500 border-b border-border-subtle">
                  <th className="py-2 px-2 font-medium">Position</th>
                  <th className="py-2 px-2 font-medium text-right">Stk.</th>
                  <th className="py-2 px-2 font-medium text-right">Kurs</th>
                  <th className="py-2 px-2 font-medium text-right">Wert</th>
                  <th className="py-2 px-2 font-medium text-right">G/V</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {topHoldings.map(h => (
                  <tr key={h.id} className="hover:bg-bg-hover/50">
                    <td className="py-3 px-2">
                      <div className="font-mono text-xs text-brand-glow">{h.ticker}</div>
                      <div className="text-slate-200 text-sm">{h.name}</div>
                    </td>
                    <td className="py-3 px-2 text-right text-slate-300 font-mono text-xs">{h.shares}</td>
                    <td className="py-3 px-2 text-right text-slate-300 font-mono text-xs">
                      {formatEUR(h.currentPrice)}
                    </td>
                    <td className="py-3 px-2 text-right font-mono text-sm text-white font-medium">
                      {formatEUR(h.value)}
                    </td>
                    <td className={`py-3 px-2 text-right font-mono text-xs ${h.gain >= 0 ? 'text-up' : 'text-down'}`}>
                      {formatPercent(h.gainPct)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-white">Kommende Events</h3>
            <Link to="/kalender" className="text-xs text-brand-glow hover:underline flex items-center gap-1">
              Kalender <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map(e => {
              const daysUntil = differenceInDays(parseISO(e.date), today)
              return (
                <div key={e.id} className="border-l-2 border-brand pl-3 py-1">
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {format(parseISO(e.date), 'dd. MMM', { locale: de })} · in {daysUntil}T
                  </div>
                  <div className="text-sm text-slate-200 font-medium">{e.title}</div>
                  {e.ticker && <div className="text-[10px] font-mono text-brand-glow">{e.ticker}</div>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function KpiCard({ label, value, delta, deltaPct, icon: Icon, neutral }) {
  const isPositive = deltaPct !== undefined ? deltaPct >= 0 : null
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="label">{label}</div>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${neutral ? 'bg-slate-500/10 text-slate-400' : isPositive ? 'bg-up/10 text-up' : 'bg-down/10 text-down'}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="font-display font-bold text-2xl text-white tabular-nums">{value}</div>
      <div className={`text-xs mt-1 font-mono ${neutral ? 'text-slate-500' : isPositive ? 'text-up' : 'text-down'}`}>
        {delta}
      </div>
    </div>
  )
}
