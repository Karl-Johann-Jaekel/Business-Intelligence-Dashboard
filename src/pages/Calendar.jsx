import { useMemo, useState, useEffect } from 'react'
import { format, parseISO, differenceInDays } from 'date-fns'
import { de } from 'date-fns/locale'
import {
  TrendingUp, TrendingDown, Minus, Zap, Coins, Rocket, Building2,
  Filter, Sparkles, ChevronLeft, ChevronRight, CalendarDays, CheckCircle2, Circle
} from 'lucide-react'
import { getAllEvents } from '../data/calendarEvents.js'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { formatEUR } from '../utils/currency.js'
import {
  getWeekRange, shiftWeek, formatWeekRange, isInWeek,
  formatDayLabel, getDaysOfWeek
} from '../utils/dateHelpers.js'

const TYPE_FILTERS = [
  { value: 'all', label: 'Alle Events' },
  { value: 'earnings', label: 'Earnings' },
  { value: 'dividend', label: 'Dividenden' },
  { value: 'macro', label: 'Makro' },
  { value: 'ipo', label: 'IPOs' }
]

// Farbliche Unterscheidung pro Event-Typ:
// jeder Typ hat eigene Akzentfarbe, Border, Hintergrund-Tönung und Icon-Farbe
const TYPE_CONFIG = {
  earnings: {
    icon: TrendingUp,
    label: 'Earnings',
    accent: 'border-l-blue-500',
    iconBg: 'bg-blue-500/15 text-blue-400',
    cardBg: 'bg-blue-500/[0.04] hover:bg-blue-500/[0.07]',
    badgeBg: 'bg-blue-500/15 text-blue-300 border-blue-500/30'
  },
  dividend: {
    icon: Coins,
    label: 'Dividende',
    accent: 'border-l-emerald-500',
    iconBg: 'bg-emerald-500/15 text-emerald-400',
    cardBg: 'bg-emerald-500/[0.04] hover:bg-emerald-500/[0.07]',
    badgeBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
  },
  macro: {
    icon: Building2,
    label: 'Makro',
    accent: 'border-l-amber-500',
    iconBg: 'bg-amber-500/15 text-amber-400',
    cardBg: 'bg-amber-500/[0.04] hover:bg-amber-500/[0.07]',
    badgeBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30'
  },
  ipo: {
    icon: Rocket,
    label: 'IPO',
    accent: 'border-l-violet-500',
    iconBg: 'bg-violet-500/15 text-violet-400',
    cardBg: 'bg-violet-500/[0.04] hover:bg-violet-500/[0.07]',
    badgeBg: 'bg-violet-500/15 text-violet-300 border-violet-500/30'
  }
}

const TRACKED_KEY = 'stockmarked_tracked_events_v1'

function loadTracked() {
  try {
    const raw = localStorage.getItem(TRACKED_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

export default function Calendar() {
  const { holdings } = usePortfolio()
  const [filter, setFilter] = useState('all')
  const [onlyPersonal, setOnlyPersonal] = useState(false)
  const [currentWeek, setCurrentWeek] = useState(new Date())
  const [trackedIds, setTrackedIds] = useState(loadTracked)

  // Tracking-Status persistieren
  useEffect(() => {
    localStorage.setItem(TRACKED_KEY, JSON.stringify([...trackedIds]))
  }, [trackedIds])

  function toggleTracked(id) {
    setTrackedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const allEvents = useMemo(() => getAllEvents(holdings), [holdings])
  const week = useMemo(() => getWeekRange(currentWeek), [currentWeek])
  const weekLabel = useMemo(() => formatWeekRange(currentWeek), [currentWeek])

  const eventsThisWeek = useMemo(() => {
    return allEvents
      .filter(e => isInWeek(e.date, week.start, week.end))
      .filter(e => filter === 'all' || e.type === filter)
      .filter(e => {
        if (!onlyPersonal) return true
        if (e.type === 'dividend') return e.shares > 0
        if (e.type === 'earnings') return holdings.some(h => h.ticker === e.ticker)
        return false
      })
      .sort((a, b) => parseISO(a.date) - parseISO(b.date))
  }, [allEvents, week, filter, onlyPersonal, holdings])

  // Pro Tag der Woche gruppieren
  const eventsByDay = useMemo(() => {
    const days = getDaysOfWeek(currentWeek)
    return days.map(day => ({
      date: day,
      events: eventsThisWeek.filter(e =>
        format(parseISO(e.date), 'yyyy-MM-dd') === format(day, 'yyyy-MM-dd')
      )
    }))
  }, [currentWeek, eventsThisWeek])

  const totalCount = eventsThisWeek.length
  const trackedCount = eventsThisWeek.filter(e => trackedIds.has(e.id)).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-display font-bold text-white">Börsenkalender</h1>
        <p className="text-slate-400 text-sm mt-1">
          Wichtige Termine pro Kalenderwoche — abhakbar zum Tracken
        </p>
      </div>

      {/* Wochen-Navigation */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setCurrentWeek(d => shiftWeek(d, -1))}
          className="p-2 rounded-lg bg-bg-hover hover:bg-bg-soft text-slate-300 transition-colors"
          aria-label="Vorherige Woche"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCurrentWeek(new Date())}
          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-brand/20 text-brand-glow hover:bg-brand/30 transition-colors"
        >
          Heute
        </button>
        <button
          onClick={() => setCurrentWeek(d => shiftWeek(d, 1))}
          className="p-2 rounded-lg bg-bg-hover hover:bg-bg-soft text-slate-300 transition-colors"
          aria-label="Nächste Woche"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 ml-2">
          <CalendarDays className="w-4 h-4 text-brand-glow" />
          <h2 className="text-base font-display font-semibold text-white">
            {weekLabel.label}
          </h2>
        </div>
        <div className="ml-auto flex items-center gap-3 text-xs text-slate-400">
          <span>
            <span className="text-up font-semibold tabular-nums">{trackedCount}</span> /{' '}
            <span className="text-slate-300 tabular-nums">{totalCount}</span> verfolgt
          </span>
        </div>
      </div>

      {/* Filter-Bar */}
      <div className="card p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-slate-400">
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filter:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TYPE_FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filter === f.value
                  ? 'bg-brand text-white'
                  : 'bg-bg-hover text-slate-400 hover:text-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={onlyPersonal}
              onChange={e => setOnlyPersonal(e.target.checked)}
              className="accent-brand"
            />
            Nur meine Positionen
          </label>
        </div>
      </div>

      {/* Tagesweise Anzeige */}
      {totalCount === 0 && (
        <div className="card p-12 text-center">
          <CalendarDays className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 font-medium">Keine Events in dieser Woche.</p>
          <p className="text-slate-500 text-sm mt-1">
            Springe mit den Pfeil-Buttons zu einer anderen Kalenderwoche.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {eventsByDay.map(({ date, events }) => {
          if (events.length === 0) return null
          const isToday = format(date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
          return (
            <section key={date.toISOString()} className="space-y-2">
              <div className="flex items-center gap-3 px-1">
                <div className={`text-xs font-mono uppercase tracking-wider ${
                  isToday ? 'text-brand-glow' : 'text-slate-500'
                }`}>
                  {formatDayLabel(date)}
                </div>
                {isToday && (
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-brand/20 text-brand-glow">
                    Heute
                  </span>
                )}
                <div className="flex-1 h-px bg-border-subtle" />
                <div className="text-xs text-slate-500 font-mono">
                  {events.length} Event{events.length !== 1 ? 's' : ''}
                </div>
              </div>
              <div className="space-y-2">
                {events.map(event => (
                  <EventCard
                    key={event.id}
                    event={event}
                    tracked={trackedIds.has(event.id)}
                    onToggleTracked={() => toggleTracked(event.id)}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function EventCard({ event, tracked, onToggleTracked }) {
  const config = TYPE_CONFIG[event.type] || TYPE_CONFIG.earnings
  const Icon = config.icon
  const today = new Date()
  const daysUntil = differenceInDays(parseISO(event.date), today)
  const isToday = daysUntil === 0

  const sentimentIcon = {
    bullish: <TrendingUp className="w-3 h-3" />,
    bearish: <TrendingDown className="w-3 h-3" />,
    neutral: <Minus className="w-3 h-3" />
  }
  const sentimentBadge = {
    bullish: 'badge-up',
    bearish: 'badge-down',
    neutral: 'badge-neutral'
  }

  const impactBadge = {
    high: 'badge-down',
    medium: 'badge-warn',
    low: 'badge-neutral',
    personal: 'badge-brand'
  }
  const impactLabel = {
    high: 'Hoch',
    medium: 'Mittel',
    low: 'Niedrig',
    personal: 'Persönlich'
  }

  return (
    <div className={`card p-5 card-hover border-l-4 ${config.accent} ${config.cardBg} ${
      tracked ? 'opacity-60' : ''
    } transition-all`}>
      <div className="flex items-start gap-4">
        {/* Tracking-Checkbox */}
        <button
          onClick={onToggleTracked}
          className="flex-shrink-0 mt-1 transition-transform hover:scale-110"
          aria-label={tracked ? 'Als unverfolgt markieren' : 'Als verfolgt markieren'}
          title={tracked ? 'Bereits verfolgt — Klick zum Zurücksetzen' : 'Als verfolgt markieren'}
        >
          {tracked
            ? <CheckCircle2 className="w-6 h-6 text-up" />
            : <Circle className="w-6 h-6 text-slate-600 hover:text-slate-400" />
          }
        </button>

        {/* Datum-Badge */}
        <div className="flex flex-col items-center justify-center w-14 flex-shrink-0 bg-bg-soft border border-border-subtle rounded-lg py-2 px-2">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">
            {format(parseISO(event.date), 'MMM', { locale: de })}
          </div>
          <div className="font-display font-bold text-2xl text-white tabular-nums leading-none">
            {format(parseISO(event.date), 'dd')}
          </div>
          {event.time && (
            <div className="text-[9px] font-mono text-slate-500 mt-1">{event.time}</div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <div className={`w-6 h-6 rounded-md ${config.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <h3 className={`font-display font-semibold text-white ${tracked ? 'line-through' : ''}`}>
                  {event.title}
                </h3>
                {event.ticker && (
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border ${config.badgeBg}`}>
                    {event.ticker}
                  </span>
                )}
                <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${config.badgeBg} font-mono`}>
                  {config.label}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {event.impact && (
                <span className={`badge ${impactBadge[event.impact]}`}>
                  Impact: {impactLabel[event.impact]}
                </span>
              )}
              {event.sentiment && event.type !== 'dividend' && (
                <span className={`badge ${sentimentBadge[event.sentiment]}`}>
                  {sentimentIcon[event.sentiment]}
                  {event.sentiment === 'bullish' && 'Bullish'}
                  {event.sentiment === 'bearish' && 'Bearish'}
                  {event.sentiment === 'neutral' && 'Neutral'}
                </span>
              )}
              {event.expectedMove && (
                <span className="badge badge-brand">
                  <Zap className="w-3 h-3" /> {event.expectedMove}
                </span>
              )}
              {isToday && <span className="badge badge-up live-dot">HEUTE</span>}
            </div>
          </div>

          {/* Dividenden-Block: persönlicher Betrag */}
          {event.type === 'dividend' && event.shares > 0 && (
            <div className="mt-3 p-3 bg-up/5 border border-up/20 rounded-lg flex items-center justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-up font-mono">Deine Ausschüttung</div>
                <div className="text-xs text-slate-400">
                  {event.shares} Aktien × {formatEUR(event.perShare, 4)}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-xl text-up">
                  +{formatEUR(event.totalPayout)}
                </div>
              </div>
            </div>
          )}

          {/* KI-Einschätzung */}
          {event.aiInsight && (
            <div className="mt-3 flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-md bg-gradient-to-br from-brand to-purple-500 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-brand-glow font-mono mb-1">
                  KI-Einschätzung
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{event.aiInsight}</p>
              </div>
            </div>
          )}

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <div className="flex gap-1.5 mt-3 flex-wrap">
              {event.tags.map(tag => (
                <span key={tag} className="text-[10px] text-slate-500 bg-bg-soft px-2 py-0.5 rounded">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
