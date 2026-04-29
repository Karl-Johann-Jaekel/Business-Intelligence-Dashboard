// =============================================================================
// priceService.js — Twelve Data live price fetcher
// =============================================================================
// Fetches a batch quote for all stocks in one API call.
// Free tier: 800 calls/day — fetching only on load + manual refresh is safe.
//
// API key: set VITE_TWELVE_DATA_API_KEY in .env
// Get a free key at: https://twelvedata.com/account/new
// =============================================================================

import { FX_RATES } from '../utils/currency.js'

const API_KEY = import.meta.env.VITE_TWELVE_DATA_API_KEY
const BASE_URL = 'https://api.twelvedata.com'

// Returns true if a usable API key is configured
export function hasApiKey() {
  return Boolean(API_KEY) && API_KEY !== 'your_api_key_here'
}

/**
 * Fetches live prices for the given stocks in a single batch request.
 * Returns a map: { [ticker]: { price: number (EUR), change: number (%) } }
 * Returns null if no API key is configured (caller should fall back to static prices).
 */
export async function fetchLivePrices(stocks) {
  if (!hasApiKey()) return null

  // Build comma-separated list of API symbols (Twelve Data format)
  const symbols = stocks.map(s => s.apiSymbol ?? s.ticker).join(',')

  const url = `${BASE_URL}/quote?symbol=${encodeURIComponent(symbols)}&apikey=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Twelve Data HTTP ${res.status}`)

  const raw = await res.json()

  // Single-symbol responses come back as the object itself, not wrapped
  const dataMap = stocks.length === 1
    ? { [stocks[0].apiSymbol ?? stocks[0].ticker]: raw }
    : raw

  const result = {}

  for (const stock of stocks) {
    const key = stock.apiSymbol ?? stock.ticker
    const q = dataMap[key]

    // Skip if API returned an error code for this symbol
    if (!q || q.code || !q.close) continue

    const nativePrice = parseFloat(q.close)
    if (isNaN(nativePrice)) continue

    // Convert native price to EUR
    let priceEUR
    switch (stock.originalCurrency) {
      case 'USD': priceEUR = nativePrice * FX_RATES.USD; break
      case 'CHF': priceEUR = nativePrice * FX_RATES.CHF; break
      case 'GBP': priceEUR = nativePrice * FX_RATES.GBP; break
      case 'GBp': priceEUR = (nativePrice / 100) * FX_RATES.GBP; break // pence → GBP → EUR
      default:    priceEUR = nativePrice // already EUR
    }

    result[stock.ticker] = {
      price: priceEUR,
      change: parseFloat(q.percent_change ?? 0)
    }
  }

  return result
}
