import { useEffect, useState } from 'react'
import { Bell, Search, Moon, RefreshCw } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext.jsx'
import { formatEUR } from '../../utils/currency.js'
import { hasApiKey } from '../../services/priceService.js'

function getMarketStatus(now) {
  const day = now.getUTCDay()
  const hours = now.getUTCHours()
  const minutes = now.getUTCMinutes()
  const timeUTC = hours + minutes / 60

  const statuses = []
  // NYSE/NASDAQ: 13:30 UTC - 20:00 UTC, Mo-Fr
  if (day >= 1 && day <= 5 && timeUTC >= 13.5 && timeUTC < 20) {
    statuses.push({ market: 'NYSE', state: 'open' })
  } else {
    statuses.push({ market: 'NYSE', state: 'closed' })
  }
  // XETRA: 08:00 UTC - 16:30 UTC, Mo-Fr
  if (day >= 1 && day <= 5 && timeUTC >= 8 && timeUTC < 16.5) {
    statuses.push({ market: 'XETRA', state: 'open' })
  } else {
    statuses.push({ market: 'XETRA', state: 'closed' })
  }
  return statuses
}

export default function Header() {
  const [now, setNow] = useState(new Date())
  const { totals, totalGain, totalGainPct, refreshPrices, isRefreshing, lastUpdated, pricesError } = usePortfolio()

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const markets = getMarketStatus(now)
  const anyOpen = markets.some(m => m.state === 'open')

  return (
    <header className="h-16 bg-bg-soft/80 backdrop-blur-md border-b border-border-subtle px-6 flex items-center justify-between sticky top-0 z-40">
      {/* Left: Search */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Ticker, Event oder IPO suchen..."
            className="input pl-9 w-80"
          />
        </div>
      </div>

      {/* Right: Market status + portfolio value + clock */}
      <div className="flex items-center gap-6">
        {/* Portfolio-Wert Mini */}
        <div className="hidden md:flex flex-col items-end text-right">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Portfolio</div>
          <div className="flex items-center gap-2">
            <span className="font-display font-semibold text-slate-100 text-sm">
              {formatEUR(totals.value)}
            </span>
            <span className={`text-xs font-mono ${totalGain >= 0 ? 'text-up' : 'text-down'}`}>
              {totalGain >= 0 ? '+' : ''}
              {totalGainPct.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* Trenner */}
        <div className="h-8 w-px bg-border" />

        {/* Markt-Status */}
        <div className="hidden lg:flex items-center gap-3">
          {markets.map(m => (
            <div key={m.market} className="flex items-center gap-1.5">
              <div
                className={`w-2 h-2 rounded-full ${
                  m.state === 'open' ? 'bg-up live-dot' : 'bg-slate-600'
                }`}
              />
              <span className="text-xs font-mono text-slate-400">{m.market}</span>
            </div>
          ))}
        </div>

        {/* Uhr */}
        <div className="font-mono text-sm text-slate-300 tabular-nums">
          {now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </div>

        {/* Live price refresh */}
        {hasApiKey() && (
          <div className="flex flex-col items-end gap-0.5">
            <button
              onClick={refreshPrices}
              disabled={isRefreshing}
              title={pricesError ? `Fehler: ${pricesError}` : 'Kurse aktualisieren'}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors
                ${pricesError
                  ? 'text-red-400 hover:bg-red-900/20'
                  : 'text-slate-400 hover:bg-bg-hover hover:text-slate-100'}
                disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span>{isRefreshing ? 'Laden…' : 'Live'}</span>
            </button>
            {lastUpdated && !isRefreshing && (
              <span className="text-[10px] text-slate-600 font-mono pr-1">
                {lastUpdated.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })}
              </span>
            )}
          </div>
        )}

        {/* Icons */}
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-lg hover:bg-bg-hover text-slate-400 hover:text-slate-100 transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand rounded-full"></span>
          </button>
          <button className="p-2 rounded-lg hover:bg-bg-hover text-slate-400 hover:text-slate-100 transition-colors">
            <Moon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
