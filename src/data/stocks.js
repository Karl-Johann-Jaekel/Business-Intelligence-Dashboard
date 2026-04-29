// =============================================================================
// STOCK_UNIVERSE — Comprehensive dividend stock universe (~85 titles)
// =============================================================================
// Static fields: dividendYield, annualDividendPerShare, nextDividendDate,
//                nextDividendAmount, payoutMonths — change at most quarterly.
// Dynamic fields: price, change — overridden by live API fetch at runtime.
//
// apiSymbol: Twelve Data exchange format for non-US tickers.
//   German (XETRA): "ALV:XETRA"   Swiss (SIX): "NOVN:SIX"
//   UK (LSE):       "SHEL:LSE"    US/ETF: omit (ticker used directly)
//
// All dividend amounts are in the stock's originalCurrency.
// All prices stored here are in EUR (pre-converted static fallbacks).
// =============================================================================

import { formatEUR } from '../utils/currency.js'

export const STOCK_UNIVERSE = [

  // ---------------------------------------------------------------------------
  // US — Technology
  // ---------------------------------------------------------------------------
  {
    ticker: 'MSFT', name: 'Microsoft Corp.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 416.01, change: 0.82,
    dividendYield: 0.74, annualDividendPerShare: 3.05,
    nextDividendDate: '2026-05-14', nextDividendAmount: 0.76,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'AAPL', name: 'Apple Inc.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 210.44, change: -0.34,
    dividendYield: 0.45, annualDividendPerShare: 0.94,
    nextDividendDate: '2026-05-09', nextDividendAmount: 0.24,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'NVDA', name: 'NVIDIA Corp.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 127.16, change: 2.15,
    dividendYield: 0.03, annualDividendPerShare: 0.04,
    nextDividendDate: '2026-06-27', nextDividendAmount: 0.01,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 158.41, change: 0.62,
    dividendYield: 0.46, annualDividendPerShare: 0.74,
    nextDividendDate: '2026-06-10', nextDividendAmount: 0.18,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'IBM', name: 'IBM Corp.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 207.00, change: 0.45,
    dividendYield: 3.23, annualDividendPerShare: 6.68,
    nextDividendDate: '2026-06-10', nextDividendAmount: 1.67,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'AVGO', name: 'Broadcom Inc.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 211.00, change: 1.12,
    dividendYield: 4.47, annualDividendPerShare: 9.44,
    nextDividendDate: '2026-06-30', nextDividendAmount: 2.36,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'QCOM', name: 'Qualcomm Inc.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 142.00, change: 0.88,
    dividendYield: 2.45, annualDividendPerShare: 3.48,
    nextDividendDate: '2026-06-19', nextDividendAmount: 0.87,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'TXN', name: 'Texas Instruments', sector: 'Technology',
    originalCurrency: 'USD',
    price: 161.00, change: 0.34,
    dividendYield: 3.08, annualDividendPerShare: 4.96,
    nextDividendDate: '2026-05-12', nextDividendAmount: 1.36,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'INTC', name: 'Intel Corp.', sector: 'Technology',
    originalCurrency: 'USD',
    price: 21.00, change: -0.55,
    dividendYield: 2.38, annualDividendPerShare: 0.50,
    nextDividendDate: '2026-06-01', nextDividendAmount: 0.125,
    payoutMonths: [3, 6, 9, 12]
  },

  // ---------------------------------------------------------------------------
  // US — Healthcare
  // ---------------------------------------------------------------------------
  {
    ticker: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 149.45, change: 0.18,
    dividendYield: 3.12, annualDividendPerShare: 4.66,
    nextDividendDate: '2026-05-21', nextDividendAmount: 1.17,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'ABT', name: 'Abbott Laboratories', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 125.00, change: 0.22,
    dividendYield: 1.88, annualDividendPerShare: 2.36,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.59,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'ABBV', name: 'AbbVie Inc.', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 175.00, change: 0.55,
    dividendYield: 3.87, annualDividendPerShare: 6.76,
    nextDividendDate: '2026-05-15', nextDividendAmount: 1.69,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'MDT', name: 'Medtronic plc', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 86.00, change: 0.15,
    dividendYield: 3.44, annualDividendPerShare: 2.96,
    nextDividendDate: '2026-07-18', nextDividendAmount: 0.74,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'BDX', name: 'Becton Dickinson', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 201.00, change: -0.28,
    dividendYield: 1.83, annualDividendPerShare: 3.68,
    nextDividendDate: '2026-06-30', nextDividendAmount: 0.92,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'CVS', name: 'CVS Health Corp.', sector: 'Healthcare',
    originalCurrency: 'USD',
    price: 60.00, change: -0.42,
    dividendYield: 4.43, annualDividendPerShare: 2.66,
    nextDividendDate: '2026-05-01', nextDividendAmount: 0.665,
    payoutMonths: [2, 5, 8, 11]
  },

  // ---------------------------------------------------------------------------
  // US — Consumer Staples
  // ---------------------------------------------------------------------------
  {
    ticker: 'KO', name: 'Coca-Cola Co.', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 65.58, change: 0.12,
    dividendYield: 2.88, annualDividendPerShare: 1.88,
    nextDividendDate: '2026-06-13', nextDividendAmount: 0.47,
    payoutMonths: [4, 7, 10, 12]
  },
  {
    ticker: 'PEP', name: 'PepsiCo Inc.', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 145.75, change: 0.44,
    dividendYield: 3.65, annualDividendPerShare: 5.32,
    nextDividendDate: '2026-06-06', nextDividendAmount: 1.33,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'PG', name: 'Procter & Gamble', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 158.55, change: 0.28,
    dividendYield: 2.43, annualDividendPerShare: 3.85,
    nextDividendDate: '2026-04-24', nextDividendAmount: 0.97,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'WMT', name: 'Walmart Inc.', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 95.00, change: 0.33,
    dividendYield: 1.02, annualDividendPerShare: 0.97,
    nextDividendDate: '2026-07-07', nextDividendAmount: 0.2425,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'CL', name: 'Colgate-Palmolive', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 97.00, change: 0.18,
    dividendYield: 2.27, annualDividendPerShare: 2.16,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.54,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'KMB', name: 'Kimberly-Clark', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 130.00, change: 0.08,
    dividendYield: 3.75, annualDividendPerShare: 4.88,
    nextDividendDate: '2026-07-03', nextDividendAmount: 1.22,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'HRL', name: 'Hormel Foods', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 29.00, change: -0.22,
    dividendYield: 3.93, annualDividendPerShare: 1.14,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.285,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'MCD', name: "McDonald's Corp.", sector: 'Consumer Discretionary',
    originalCurrency: 'USD',
    price: 287.00, change: 0.55,
    dividendYield: 2.45, annualDividendPerShare: 7.04,
    nextDividendDate: '2026-06-16', nextDividendAmount: 1.76,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'TGT', name: 'Target Corp.', sector: 'Consumer Discretionary',
    originalCurrency: 'USD',
    price: 101.00, change: -0.85,
    dividendYield: 4.32, annualDividendPerShare: 4.36,
    nextDividendDate: '2026-06-10', nextDividendAmount: 1.12,
    payoutMonths: [3, 6, 9, 12]
  },

  // ---------------------------------------------------------------------------
  // US — Financials & Insurance
  // ---------------------------------------------------------------------------
  {
    ticker: 'AFL', name: 'Aflac Inc.', sector: 'Financial Services',
    originalCurrency: 'USD',
    price: 117.00, change: 0.42,
    dividendYield: 1.88, annualDividendPerShare: 2.20,
    nextDividendDate: '2026-06-02', nextDividendAmount: 0.55,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'TROW', name: 'T. Rowe Price Group', sector: 'Financial Services',
    originalCurrency: 'USD',
    price: 104.00, change: 0.28,
    dividendYield: 4.77, annualDividendPerShare: 4.96,
    nextDividendDate: '2026-06-30', nextDividendAmount: 1.24,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'SPGI', name: 'S&P Global Inc.', sector: 'Financial Services',
    originalCurrency: 'USD',
    price: 470.00, change: 0.95,
    dividendYield: 0.83, annualDividendPerShare: 3.88,
    nextDividendDate: '2026-06-12', nextDividendAmount: 0.97,
    payoutMonths: [3, 6, 9, 12]
  },

  // ---------------------------------------------------------------------------
  // US — Industrials
  // ---------------------------------------------------------------------------
  {
    ticker: 'MMM', name: '3M Co.', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 130.00, change: 0.38,
    dividendYield: 2.15, annualDividendPerShare: 2.80,
    nextDividendDate: '2026-06-12', nextDividendAmount: 0.70,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'EMR', name: 'Emerson Electric', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 104.00, change: 0.22,
    dividendYield: 2.04, annualDividendPerShare: 2.12,
    nextDividendDate: '2026-06-10', nextDividendAmount: 0.53,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'ITW', name: 'Illinois Tool Works', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 238.00, change: 0.55,
    dividendYield: 2.20, annualDividendPerShare: 5.24,
    nextDividendDate: '2026-07-14', nextDividendAmount: 1.31,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'CAT', name: 'Caterpillar Inc.', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 320.00, change: 1.25,
    dividendYield: 1.63, annualDividendPerShare: 5.20,
    nextDividendDate: '2026-05-20', nextDividendAmount: 1.41,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'GD', name: 'General Dynamics', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 250.00, change: 0.78,
    dividendYield: 2.24, annualDividendPerShare: 5.60,
    nextDividendDate: '2026-07-10', nextDividendAmount: 1.40,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'SWK', name: 'Stanley Black & Decker', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 88.00, change: -0.45,
    dividendYield: 3.77, annualDividendPerShare: 3.32,
    nextDividendDate: '2026-06-17', nextDividendAmount: 0.83,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'SYY', name: 'Sysco Corp.', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 80.00, change: 0.12,
    dividendYield: 2.80, annualDividendPerShare: 2.24,
    nextDividendDate: '2026-07-24', nextDividendAmount: 0.56,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'NUE', name: 'Nucor Corp.', sector: 'Industrials',
    originalCurrency: 'USD',
    price: 134.00, change: 0.65,
    dividendYield: 1.61, annualDividendPerShare: 2.16,
    nextDividendDate: '2026-05-08', nextDividendAmount: 0.54,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'LOW', name: "Lowe's Companies", sector: 'Consumer Discretionary',
    originalCurrency: 'USD',
    price: 240.00, change: 0.88,
    dividendYield: 1.88, annualDividendPerShare: 4.50,
    nextDividendDate: '2026-05-07', nextDividendAmount: 1.15,
    payoutMonths: [2, 5, 8, 11]
  },

  // ---------------------------------------------------------------------------
  // US — Energy
  // ---------------------------------------------------------------------------
  {
    ticker: 'XOM', name: 'ExxonMobil Corp.', sector: 'Energy',
    originalCurrency: 'USD',
    price: 108.00, change: 0.55,
    dividendYield: 3.22, annualDividendPerShare: 3.48,
    nextDividendDate: '2026-06-10', nextDividendAmount: 0.99,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'CVX', name: 'Chevron Corp.', sector: 'Energy',
    originalCurrency: 'USD',
    price: 147.00, change: 0.88,
    dividendYield: 4.08, annualDividendPerShare: 6.00,
    nextDividendDate: '2026-06-10', nextDividendAmount: 1.71,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'EPD', name: 'Enterprise Products Partners', sector: 'Energy',
    originalCurrency: 'USD',
    price: 31.00, change: 0.22,
    dividendYield: 6.65, annualDividendPerShare: 2.06,
    nextDividendDate: '2026-05-14', nextDividendAmount: 0.525,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'KMI', name: 'Kinder Morgan', sector: 'Energy',
    originalCurrency: 'USD',
    price: 25.00, change: 0.15,
    dividendYield: 4.60, annualDividendPerShare: 1.15,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.2875,
    payoutMonths: [2, 5, 8, 11]
  },

  // ---------------------------------------------------------------------------
  // US — Telecom
  // ---------------------------------------------------------------------------
  {
    ticker: 'VZ', name: 'Verizon Communications', sector: 'Telecom',
    originalCurrency: 'USD',
    price: 39.44, change: 0.08,
    dividendYield: 6.32, annualDividendPerShare: 2.49,
    nextDividendDate: '2026-04-30', nextDividendAmount: 0.6775,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'T', name: 'AT&T Inc.', sector: 'Telecom',
    originalCurrency: 'USD',
    price: 22.00, change: 0.05,
    dividendYield: 5.05, annualDividendPerShare: 1.11,
    nextDividendDate: '2026-05-01', nextDividendAmount: 0.2775,
    payoutMonths: [2, 5, 8, 11]
  },

  // ---------------------------------------------------------------------------
  // US — Tobacco / High Yield
  // ---------------------------------------------------------------------------
  {
    ticker: 'MO', name: 'Altria Group', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 55.00, change: 0.18,
    dividendYield: 7.42, annualDividendPerShare: 4.08,
    nextDividendDate: '2026-07-10', nextDividendAmount: 1.02,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'PM', name: 'Philip Morris International', sector: 'Consumer Staples',
    originalCurrency: 'USD',
    price: 135.00, change: 0.44,
    dividendYield: 4.00, annualDividendPerShare: 5.40,
    nextDividendDate: '2026-07-09', nextDividendAmount: 1.35,
    payoutMonths: [1, 4, 7, 10]
  },

  // ---------------------------------------------------------------------------
  // US — Chemicals & Materials
  // ---------------------------------------------------------------------------
  {
    ticker: 'LIN', name: 'Linde plc', sector: 'Chemicals',
    originalCurrency: 'USD',
    price: 430.00, change: 1.05,
    dividendYield: 1.33, annualDividendPerShare: 5.70,
    nextDividendDate: '2026-06-17', nextDividendAmount: 1.50,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'SHW', name: 'Sherwin-Williams', sector: 'Chemicals',
    originalCurrency: 'USD',
    price: 315.00, change: 0.75,
    dividendYield: 0.89, annualDividendPerShare: 2.80,
    nextDividendDate: '2026-06-05', nextDividendAmount: 0.74,
    payoutMonths: [3, 6, 9, 12]
  },

  // ---------------------------------------------------------------------------
  // US REITs
  // ---------------------------------------------------------------------------
  {
    ticker: 'O', name: 'Realty Income Corp.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 53.47, change: -0.24,
    dividendYield: 5.48, annualDividendPerShare: 2.928,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.264,
    payoutMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    ticker: 'NNN', name: 'NNN REIT Inc.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 44.00, change: -0.18,
    dividendYield: 5.18, annualDividendPerShare: 2.28,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.58,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'WPC', name: 'W. P. Carey Inc.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 56.00, change: 0.22,
    dividendYield: 6.36, annualDividendPerShare: 3.56,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.89,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'STAG', name: 'STAG Industrial', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 36.00, change: 0.12,
    dividendYield: 4.11, annualDividendPerShare: 1.48,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.1233,
    payoutMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    ticker: 'AMT', name: 'American Tower Corp.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 195.00, change: 0.55,
    dividendYield: 3.32, annualDividendPerShare: 6.48,
    nextDividendDate: '2026-07-11', nextDividendAmount: 1.62,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'CCI', name: 'Crown Castle Inc.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 95.00, change: -0.35,
    dividendYield: 5.60, annualDividendPerShare: 5.32,
    nextDividendDate: '2026-06-27', nextDividendAmount: 1.33,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'SPG', name: 'Simon Property Group', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 165.00, change: 0.88,
    dividendYield: 5.09, annualDividendPerShare: 8.40,
    nextDividendDate: '2026-06-28', nextDividendAmount: 2.10,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'PSA', name: 'Public Storage', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 310.00, change: 0.42,
    dividendYield: 3.87, annualDividendPerShare: 12.00,
    nextDividendDate: '2026-06-25', nextDividendAmount: 3.00,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'DLR', name: 'Digital Realty Trust', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 145.00, change: 0.65,
    dividendYield: 3.45, annualDividendPerShare: 5.00,
    nextDividendDate: '2026-06-30', nextDividendAmount: 1.25,
    payoutMonths: [1, 4, 7, 10]
  },
  {
    ticker: 'PLD', name: 'Prologis Inc.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 115.00, change: 0.38,
    dividendYield: 3.27, annualDividendPerShare: 3.76,
    nextDividendDate: '2026-06-15', nextDividendAmount: 0.94,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'WELL', name: 'Welltower Inc.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 130.00, change: 0.55,
    dividendYield: 2.31, annualDividendPerShare: 3.00,
    nextDividendDate: '2026-05-20', nextDividendAmount: 0.75,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'OHI', name: 'Omega Healthcare Investors', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 37.00, change: 0.08,
    dividendYield: 7.68, annualDividendPerShare: 2.84,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.71,
    payoutMonths: [2, 5, 8, 11]
  },
  {
    ticker: 'ADC', name: 'Agree Realty Corp.', sector: 'Real Estate',
    originalCurrency: 'USD',
    price: 68.00, change: 0.22,
    dividendYield: 4.41, annualDividendPerShare: 3.00,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.25,
    payoutMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },

  // ---------------------------------------------------------------------------
  // US — BDCs (Business Development Companies)
  // ---------------------------------------------------------------------------
  {
    ticker: 'MAIN', name: 'Main Street Capital', sector: 'Financial Services',
    originalCurrency: 'USD',
    price: 49.00, change: 0.35,
    dividendYield: 6.73, annualDividendPerShare: 3.30,
    nextDividendDate: '2026-05-15', nextDividendAmount: 0.275,
    payoutMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  },
  {
    ticker: 'ARCC', name: 'Ares Capital Corp.', sector: 'Financial Services',
    originalCurrency: 'USD',
    price: 21.00, change: 0.12,
    dividendYield: 9.14, annualDividendPerShare: 1.92,
    nextDividendDate: '2026-06-30', nextDividendAmount: 0.48,
    payoutMonths: [1, 4, 7, 10]
  },

  // ---------------------------------------------------------------------------
  // US — Dividend ETFs
  // ---------------------------------------------------------------------------
  {
    ticker: 'SCHD', name: 'Schwab US Dividend Equity ETF', sector: 'ETF',
    originalCurrency: 'USD',
    price: 27.00, change: 0.22,
    dividendYield: 4.04, annualDividendPerShare: 1.09,
    nextDividendDate: '2026-06-25', nextDividendAmount: 0.27,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'VYM', name: 'Vanguard High Dividend Yield ETF', sector: 'ETF',
    originalCurrency: 'USD',
    price: 125.00, change: 0.38,
    dividendYield: 2.84, annualDividendPerShare: 3.55,
    nextDividendDate: '2026-06-23', nextDividendAmount: 0.89,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'DVY', name: 'iShares Select Dividend ETF', sector: 'ETF',
    originalCurrency: 'USD',
    price: 124.00, change: 0.15,
    dividendYield: 4.84, annualDividendPerShare: 6.00,
    nextDividendDate: '2026-06-29', nextDividendAmount: 1.50,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'HDV', name: 'iShares Core High Dividend ETF', sector: 'ETF',
    originalCurrency: 'USD',
    price: 108.00, change: 0.28,
    dividendYield: 3.57, annualDividendPerShare: 3.85,
    nextDividendDate: '2026-06-29', nextDividendAmount: 0.96,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'DGRO', name: 'iShares Core Dividend Growth ETF', sector: 'ETF',
    originalCurrency: 'USD',
    price: 57.00, change: 0.33,
    dividendYield: 2.32, annualDividendPerShare: 1.32,
    nextDividendDate: '2026-06-29', nextDividendAmount: 0.33,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'NOBL', name: 'ProShares S&P 500 Div. Aristocrats', sector: 'ETF',
    originalCurrency: 'USD',
    price: 94.00, change: 0.42,
    dividendYield: 1.91, annualDividendPerShare: 1.80,
    nextDividendDate: '2026-06-25', nextDividendAmount: 0.45,
    payoutMonths: [3, 6, 9, 12]
  },

  // ---------------------------------------------------------------------------
  // Germany — XETRA
  // apiSymbol uses Twelve Data exchange notation: TICKER:XETRA
  // ---------------------------------------------------------------------------
  {
    ticker: 'ALV.DE', name: 'Allianz SE', sector: 'Financial Services',
    originalCurrency: 'EUR', apiSymbol: 'ALV:XETRA',
    price: 310.45, change: 0.92,
    dividendYield: 4.86, annualDividendPerShare: 15.10,
    nextDividendDate: '2026-05-12', nextDividendAmount: 15.10,
    payoutMonths: [5]
  },
  {
    ticker: 'MUV2.DE', name: 'Münchener Rück', sector: 'Insurance',
    originalCurrency: 'EUR', apiSymbol: 'MUV2:XETRA',
    price: 485.20, change: 0.28,
    dividendYield: 3.92, annualDividendPerShare: 19.00,
    nextDividendDate: '2026-04-28', nextDividendAmount: 19.00,
    payoutMonths: [4]
  },
  {
    ticker: 'BAS.DE', name: 'BASF SE', sector: 'Chemicals',
    originalCurrency: 'EUR', apiSymbol: 'BAS:XETRA',
    price: 46.82, change: -0.18,
    dividendYield: 7.26, annualDividendPerShare: 3.40,
    nextDividendDate: '2026-05-02', nextDividendAmount: 3.40,
    payoutMonths: [5]
  },
  {
    ticker: 'SAP.DE', name: 'SAP SE', sector: 'Technology',
    originalCurrency: 'EUR', apiSymbol: 'SAP:XETRA',
    price: 242.80, change: 1.34,
    dividendYield: 1.04, annualDividendPerShare: 2.52,
    nextDividendDate: '2026-05-18', nextDividendAmount: 2.52,
    payoutMonths: [5]
  },
  {
    ticker: 'SIE.DE', name: 'Siemens AG', sector: 'Industrials',
    originalCurrency: 'EUR', apiSymbol: 'SIE:XETRA',
    price: 196.54, change: -0.55,
    dividendYield: 2.78, annualDividendPerShare: 5.45,
    nextDividendDate: '2026-02-11', nextDividendAmount: 5.45,
    payoutMonths: [2]
  },
  {
    ticker: 'DTE.DE', name: 'Deutsche Telekom AG', sector: 'Telecom',
    originalCurrency: 'EUR', apiSymbol: 'DTE:XETRA',
    price: 30.00, change: 0.18,
    dividendYield: 2.57, annualDividendPerShare: 0.77,
    nextDividendDate: '2026-04-24', nextDividendAmount: 0.77,
    payoutMonths: [4]
  },
  {
    ticker: 'BMW.DE', name: 'Bayerische Motoren Werke AG', sector: 'Consumer Discretionary',
    originalCurrency: 'EUR', apiSymbol: 'BMW:XETRA',
    price: 75.00, change: 0.55,
    dividendYield: 5.87, annualDividendPerShare: 4.40,
    nextDividendDate: '2026-05-16', nextDividendAmount: 4.40,
    payoutMonths: [5]
  },
  {
    ticker: 'MBG.DE', name: 'Mercedes-Benz Group AG', sector: 'Consumer Discretionary',
    originalCurrency: 'EUR', apiSymbol: 'MBG:XETRA',
    price: 55.00, change: 0.38,
    dividendYield: 7.82, annualDividendPerShare: 4.30,
    nextDividendDate: '2026-04-30', nextDividendAmount: 4.30,
    payoutMonths: [4]
  },
  {
    ticker: 'RWE.DE', name: 'RWE AG', sector: 'Utilities',
    originalCurrency: 'EUR', apiSymbol: 'RWE:XETRA',
    price: 32.00, change: 0.22,
    dividendYield: 3.44, annualDividendPerShare: 1.10,
    nextDividendDate: '2026-05-04', nextDividendAmount: 1.10,
    payoutMonths: [5]
  },
  {
    ticker: 'EON.DE', name: 'E.ON SE', sector: 'Utilities',
    originalCurrency: 'EUR', apiSymbol: 'EOAN:XETRA',
    price: 13.00, change: 0.08,
    dividendYield: 4.08, annualDividendPerShare: 0.53,
    nextDividendDate: '2026-05-18', nextDividendAmount: 0.53,
    payoutMonths: [5]
  },
  {
    ticker: 'BEI.DE', name: 'Beiersdorf AG', sector: 'Consumer Staples',
    originalCurrency: 'EUR', apiSymbol: 'BEI:XETRA',
    price: 155.00, change: 0.35,
    dividendYield: 0.65, annualDividendPerShare: 1.00,
    nextDividendDate: '2026-04-25', nextDividendAmount: 1.00,
    payoutMonths: [4]
  },
  {
    ticker: 'HEI.DE', name: 'HeidelbergMaterials AG', sector: 'Industrials',
    originalCurrency: 'EUR', apiSymbol: 'HEI:XETRA',
    price: 100.00, change: 0.55,
    dividendYield: 2.60, annualDividendPerShare: 2.60,
    nextDividendDate: '2026-05-08', nextDividendAmount: 2.60,
    payoutMonths: [5]
  },
  {
    ticker: 'VNA.DE', name: 'Vonovia SE', sector: 'Real Estate',
    originalCurrency: 'EUR', apiSymbol: 'VNA:XETRA',
    price: 28.00, change: 0.15,
    dividendYield: 3.21, annualDividendPerShare: 0.90,
    nextDividendDate: '2026-04-30', nextDividendAmount: 0.90,
    payoutMonths: [4]
  },
  {
    ticker: 'FRE.DE', name: 'Fresenius SE & Co. KGaA', sector: 'Healthcare',
    originalCurrency: 'EUR', apiSymbol: 'FRE:XETRA',
    price: 36.00, change: 0.22,
    dividendYield: 1.67, annualDividendPerShare: 0.60,
    nextDividendDate: '2026-05-16', nextDividendAmount: 0.60,
    payoutMonths: [5]
  },
  {
    ticker: 'DBK.DE', name: 'Deutsche Bank AG', sector: 'Financial Services',
    originalCurrency: 'EUR', apiSymbol: 'DBK:XETRA',
    price: 22.00, change: 0.35,
    dividendYield: 2.05, annualDividendPerShare: 0.45,
    nextDividendDate: '2026-05-22', nextDividendAmount: 0.45,
    payoutMonths: [5]
  },

  // ---------------------------------------------------------------------------
  // Switzerland — SIX Exchange
  // Prices stored in EUR (converted from CHF at 1 CHF = 1.04 EUR)
  // ---------------------------------------------------------------------------
  {
    ticker: 'NOVN.SW', name: 'Novartis AG', sector: 'Healthcare',
    originalCurrency: 'CHF', apiSymbol: 'NOVN:SIX',
    price: 95.00, change: 0.28,
    dividendYield: 3.68, annualDividendPerShare: 3.50,
    nextDividendDate: '2026-03-18', nextDividendAmount: 3.50,
    payoutMonths: [3]
  },
  {
    ticker: 'NESN.SW', name: 'Nestlé SA', sector: 'Consumer Staples',
    originalCurrency: 'CHF', apiSymbol: 'NESN:SIX',
    price: 85.00, change: 0.18,
    dividendYield: 3.65, annualDividendPerShare: 3.10,
    nextDividendDate: '2026-04-07', nextDividendAmount: 3.10,
    payoutMonths: [4]
  },
  {
    ticker: 'ROG.SW', name: 'Roche Holding AG', sector: 'Healthcare',
    originalCurrency: 'CHF', apiSymbol: 'ROG:SIX',
    price: 240.00, change: 0.42,
    dividendYield: 4.00, annualDividendPerShare: 9.60,
    nextDividendDate: '2026-03-24', nextDividendAmount: 9.60,
    payoutMonths: [3]
  },

  // ---------------------------------------------------------------------------
  // United Kingdom — LSE (prices in GBp pence → stored as EUR)
  // ---------------------------------------------------------------------------
  {
    ticker: 'SHEL.L', name: 'Shell plc', sector: 'Energy',
    originalCurrency: 'GBp', apiSymbol: 'SHEL:LSE',
    price: 32.00, change: 0.45,
    dividendYield: 4.03, annualDividendPerShare: 1.29,
    nextDividendDate: '2026-06-19', nextDividendAmount: 0.358,
    payoutMonths: [3, 6, 9, 12]
  },
  {
    ticker: 'AZN.L', name: 'AstraZeneca plc', sector: 'Healthcare',
    originalCurrency: 'GBp', apiSymbol: 'AZN:LSE',
    price: 135.00, change: 0.55,
    dividendYield: 1.67, annualDividendPerShare: 2.26,
    nextDividendDate: '2026-09-12', nextDividendAmount: 1.01,
    payoutMonths: [3, 9]
  },
  {
    ticker: 'GSK.L', name: 'GSK plc', sector: 'Healthcare',
    originalCurrency: 'GBp', apiSymbol: 'GSK:LSE',
    price: 18.00, change: 0.12,
    dividendYield: 3.11, annualDividendPerShare: 0.56,
    nextDividendDate: '2026-07-09', nextDividendAmount: 0.156,
    payoutMonths: [1, 4, 7, 10]
  },
]

// Re-export formatting helpers — all calls automatically go through EUR formatting
export function formatCurrency(value, _currency, _locale) {
  return formatEUR(value)
}

export function formatPercent(value, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(digits)}%`
}
