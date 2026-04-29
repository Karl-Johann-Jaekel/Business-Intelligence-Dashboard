import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { STOCK_UNIVERSE } from '../data/stocks.js'
import { fetchLivePrices, hasApiKey } from '../services/priceService.js'

// =============================================================================
// PortfolioContext
// =============================================================================
// Zentrale Datenquelle für das Portfolio. Jede Seite kann per usePortfolio()
// auf Daten und Aktionen zugreifen. Persistenz via localStorage.
//
// Live-Kurse: werden beim App-Start und bei manuellem Refresh geladen.
// Ohne API-Key (VITE_TWELVE_DATA_API_KEY) laufen alle Preise auf statische
// Fallback-Werte aus stocks.js.
// =============================================================================

const STORAGE_KEY = 'stockmarked_portfolio_v1'

const PortfolioContext = createContext(null)

const initialHoldings = [
  { id: '1', ticker: 'MSFT',   shares: 10, avgPrice: 380 },
  { id: '2', ticker: 'JNJ',    shares: 25, avgPrice: 155 },
  { id: '3', ticker: 'O',      shares: 50, avgPrice: 55  },
  { id: '4', ticker: 'ALV.DE', shares: 8,  avgPrice: 240 }
]

export function PortfolioProvider({ children }) {
  const [holdings, setHoldings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : initialHoldings
    } catch {
      return initialHoldings
    }
  })

  // Live-price state
  // livePrices: { [ticker]: { price: number (EUR), change: number (%) } }
  const [livePrices, setLivePrices]     = useState({})
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated]   = useState(null)
  const [pricesError, setPricesError]   = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings))
  }, [holdings])

  // Fetch live prices for all stocks in STOCK_UNIVERSE in one API call
  const refreshPrices = useCallback(async () => {
    if (!hasApiKey()) return
    setIsRefreshing(true)
    setPricesError(null)
    try {
      const prices = await fetchLivePrices(STOCK_UNIVERSE)
      if (prices && Object.keys(prices).length > 0) {
        setLivePrices(prices)
        setLastUpdated(new Date())
      }
    } catch (err) {
      setPricesError(err.message)
    } finally {
      setIsRefreshing(false)
    }
  }, [])

  // Fetch on mount
  useEffect(() => {
    refreshPrices()
  }, [refreshPrices])

  // --- Holdings CRUD ---

  const addHolding = (holding) => {
    setHoldings(prev => [...prev, { ...holding, id: Date.now().toString() }])
  }

  const updateHolding = (id, updates) => {
    setHoldings(prev => prev.map(h => (h.id === id ? { ...h, ...updates } : h)))
  }

  const removeHolding = (id) => {
    setHoldings(prev => prev.filter(h => h.id !== id))
  }

  const resetToDefault = () => setHoldings(initialHoldings)

  const replaceAllHoldings = (newHoldings) => {
    const cleaned = newHoldings
      .filter(h => h && h.ticker)
      .map(h => ({
        id: h.id || (Date.now().toString() + Math.random().toString(36).slice(2, 7)),
        ticker: h.ticker,
        shares: parseFloat(h.shares) || 0,
        avgPrice: parseFloat(h.avgPrice) || 0
      }))
    setHoldings(cleaned)
  }

  // --- Enrich holdings with live or static prices ---

  const enrichedHoldings = holdings.map(h => {
    const stock = STOCK_UNIVERSE.find(s => s.ticker === h.ticker)
    if (!stock) {
      return {
        ...h,
        name: h.ticker,
        currentPrice: h.avgPrice,
        dividendYield: 0,
        annualDividendPerShare: 0,
        value: h.shares * h.avgPrice,
        cost: h.shares * h.avgPrice,
        gain: 0,
        gainPct: 0,
        expectedAnnualDividend: 0
      }
    }

    // Prefer live price if available, fall back to static
    const liveData = livePrices[h.ticker]
    const currentPrice = liveData?.price ?? stock.price
    const change       = liveData?.change ?? stock.change

    const value    = h.shares * currentPrice
    const cost     = h.shares * h.avgPrice
    const gain     = value - cost
    const gainPct  = cost > 0 ? (gain / cost) * 100 : 0
    const expectedAnnualDividend = h.shares * stock.annualDividendPerShare

    return {
      ...h,
      name: stock.name,
      currentPrice,
      change,
      dividendYield: stock.dividendYield,
      annualDividendPerShare: stock.annualDividendPerShare,
      sector: stock.sector,
      originalCurrency: stock.originalCurrency,
      value,
      cost,
      gain,
      gainPct,
      expectedAnnualDividend,
      nextDividendDate:   stock.nextDividendDate,
      nextDividendAmount: stock.nextDividendAmount,
      payoutMonths:       stock.payoutMonths,
      isLive: Boolean(liveData)
    }
  })

  // Portfolio totals
  const totals = enrichedHoldings.reduce(
    (acc, h) => ({
      value:                   acc.value + h.value,
      cost:                    acc.cost  + h.cost,
      expectedAnnualDividend:  acc.expectedAnnualDividend + h.expectedAnnualDividend
    }),
    { value: 0, cost: 0, expectedAnnualDividend: 0 }
  )
  const totalGain    = totals.value - totals.cost
  const totalGainPct = totals.cost > 0 ? (totalGain / totals.cost) * 100 : 0
  const portfolioYield = totals.value > 0 ? (totals.expectedAnnualDividend / totals.value) * 100 : 0

  const value = {
    holdings:         enrichedHoldings,
    rawHoldings:      holdings,
    addHolding,
    updateHolding,
    removeHolding,
    resetToDefault,
    replaceAllHoldings,
    totals,
    totalGain,
    totalGainPct,
    portfolioYield,
    // Live price state
    refreshPrices,
    isRefreshing,
    lastUpdated,
    pricesError,
    hasLivePrices: Object.keys(livePrices).length > 0
  }

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext)
  if (!ctx) throw new Error('usePortfolio muss innerhalb von <PortfolioProvider> verwendet werden')
  return ctx
}
