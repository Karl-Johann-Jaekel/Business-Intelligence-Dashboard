import { useState, useRef } from 'react'
import { Plus, Trash2, RotateCcw, Edit2, Check, X, Download, Upload } from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { STOCK_UNIVERSE, formatPercent } from '../data/stocks.js'
import { formatEUR, formatShares } from '../utils/currency.js'

export default function Portfolio() {
  const {
    holdings, addHolding, updateHolding, removeHolding, resetToDefault,
    totals, totalGain, totalGainPct, replaceAllHoldings
  } = usePortfolio()
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [editValues, setEditValues] = useState({ shares: 0, avgPrice: 0 })
  const fileInputRef = useRef(null)

  const startEdit = (holding) => {
    setEditingId(holding.id)
    setEditValues({ shares: holding.shares, avgPrice: holding.avgPrice })
  }

  const saveEdit = (id) => {
    updateHolding(id, {
      shares: parseFloat(editValues.shares) || 0,
      avgPrice: parseFloat(editValues.avgPrice) || 0
    })
    setEditingId(null)
  }

  const handleDelete = (id, name) => {
    if (confirm(`Möchtest du "${name}" wirklich aus dem Portfolio entfernen?`)) {
      removeHolding(id)
    }
  }

  const handleReset = () => {
    if (confirm('Portfolio auf Beispielwerte zurücksetzen?')) {
      resetToDefault()
    }
  }

  // Export: holdings (raw) als JSON-Datei downloaden
  const handleExport = () => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      holdings: holdings.map(h => ({
        ticker: h.ticker,
        shares: h.shares,
        avgPrice: h.avgPrice
      }))
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `stockmarked-portfolio-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Import: JSON-Datei einlesen und holdings ersetzen
  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result)
        if (!data.holdings || !Array.isArray(data.holdings)) {
          throw new Error('Ungültige Dateistruktur')
        }
        const ok = confirm(
          `${data.holdings.length} Position(en) gefunden. ` +
          'Aktuelles Portfolio überschreiben?'
        )
        if (ok) {
          replaceAllHoldings(data.holdings)
          alert('Import erfolgreich!')
        }
      } catch (err) {
        alert('Fehler beim Import: ' + err.message)
      }
    }
    reader.readAsText(file)
    e.target.value = '' // Reset für erneuten Import derselben Datei
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-white">Portfolio</h1>
          <p className="text-slate-400 text-sm mt-1">
            Verwalte deine Positionen · Daten lokal gespeichert · bis zu 6 Nachkommastellen
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={handleExport} className="btn-secondary flex items-center gap-2 text-sm" title="Portfolio als JSON-Datei sichern">
            <Download className="w-4 h-4" /> Export
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="btn-secondary flex items-center gap-2 text-sm" title="JSON-Datei importieren">
            <Upload className="w-4 h-4" /> Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
          <button onClick={handleReset} className="btn-secondary flex items-center gap-2 text-sm">
            <RotateCcw className="w-4 h-4" /> Zurücksetzen
          </button>
          <button onClick={() => setShowAddForm(!showAddForm)} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Position hinzufügen
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="label">Gesamtwert</div>
          <div className="font-display font-bold text-xl text-white mt-1">
            {formatEUR(totals.value)}
          </div>
        </div>
        <div className="card p-4">
          <div className="label">Einstandswert</div>
          <div className="font-display font-bold text-xl text-white mt-1">
            {formatEUR(totals.cost)}
          </div>
        </div>
        <div className="card p-4">
          <div className="label">Gewinn/Verlust</div>
          <div className={`font-display font-bold text-xl mt-1 ${totalGain >= 0 ? 'text-up' : 'text-down'}`}>
            {totalGain >= 0 ? '+' : ''}
            {formatEUR(totalGain)}
          </div>
        </div>
        <div className="card p-4">
          <div className="label">Rendite</div>
          <div className={`font-display font-bold text-xl mt-1 ${totalGainPct >= 0 ? 'text-up' : 'text-down'}`}>
            {formatPercent(totalGainPct)}
          </div>
        </div>
      </div>

      {/* Add Form */}
      {showAddForm && <AddHoldingForm onAdd={addHolding} onClose={() => setShowAddForm(false)} />}

      {/* Holdings Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-bg-soft border-b border-border">
              <tr className="text-left text-[10px] uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4 font-medium">Position</th>
                <th className="py-3 px-4 font-medium text-right">Stück</th>
                <th className="py-3 px-4 font-medium text-right">Einstand</th>
                <th className="py-3 px-4 font-medium text-right">Aktuell</th>
                <th className="py-3 px-4 font-medium text-right">Wert</th>
                <th className="py-3 px-4 font-medium text-right">G/V</th>
                <th className="py-3 px-4 font-medium text-right">Div. p.a.</th>
                <th className="py-3 px-4 font-medium text-center w-24">Aktion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {holdings.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    Portfolio ist leer. Klicke auf "Position hinzufügen" um zu starten.
                  </td>
                </tr>
              )}
              {holdings.map(h => {
                const isEditing = editingId === h.id
                return (
                  <tr key={h.id} className="hover:bg-bg-hover/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="font-mono text-xs text-brand-glow">{h.ticker}</div>
                      <div className="text-slate-200">{h.name}</div>
                      {h.sector && <div className="text-[10px] text-slate-500">{h.sector}</div>}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {isEditing ? (
                        <input
                          type="number"
                          step="0.000001"
                          min="0"
                          value={editValues.shares}
                          onChange={e => setEditValues(v => ({ ...v, shares: e.target.value }))}
                          className="input py-1 w-28 text-right text-xs"
                        />
                      ) : (
                        <span className="text-slate-300">{formatShares(h.shares)}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono">
                      {isEditing ? (
                        <input
                          type="number"
                          step="0.0001"
                          min="0"
                          value={editValues.avgPrice}
                          onChange={e => setEditValues(v => ({ ...v, avgPrice: e.target.value }))}
                          className="input py-1 w-28 text-right text-xs"
                        />
                      ) : (
                        <span className="text-slate-300">{formatEUR(h.avgPrice)}</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-slate-300">
                      {formatEUR(h.currentPrice)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-white font-medium">
                      {formatEUR(h.value)}
                    </td>
                    <td className={`py-3 px-4 text-right font-mono ${h.gain >= 0 ? 'text-up' : 'text-down'}`}>
                      <div>{h.gain >= 0 ? '+' : ''}{formatEUR(h.gain)}</div>
                      <div className="text-[10px]">{formatPercent(h.gainPct)}</div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="font-mono text-up">
                        {formatEUR(h.expectedAnnualDividend)}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {h.dividendYield.toFixed(2)}%
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-1">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => saveEdit(h.id)}
                              className="p-1.5 rounded text-up hover:bg-up/10"
                              title="Speichern"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1.5 rounded text-slate-400 hover:bg-bg-hover"
                              title="Abbrechen"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => startEdit(h)}
                              className="p-1.5 rounded text-slate-400 hover:text-brand-glow hover:bg-brand/10"
                              title="Bearbeiten"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(h.id, h.name)}
                              className="p-1.5 rounded text-slate-400 hover:text-down hover:bg-down/10"
                              title="Löschen"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-500 italic">
        💡 Tipp: Nutze <strong className="text-slate-400">Export</strong> um dein Portfolio als JSON-Datei zu sichern,
        und <strong className="text-slate-400">Import</strong> um es auf einem anderen Gerät wiederherzustellen.
        Stückzahlen können bis zu 6 Nachkommastellen genau angegeben werden (für Bruchteilsanteile / Sparpläne).
      </p>
    </div>
  )
}

function AddHoldingForm({ onAdd, onClose }) {
  const [ticker, setTicker] = useState(STOCK_UNIVERSE[0].ticker)
  const [shares, setShares] = useState('')
  const [avgPrice, setAvgPrice] = useState('')

  const selectedStock = STOCK_UNIVERSE.find(s => s.ticker === ticker)

  const handleTickerChange = (newTicker) => {
    setTicker(newTicker)
    const stock = STOCK_UNIVERSE.find(s => s.ticker === newTicker)
    if (stock && !avgPrice) setAvgPrice(stock.price.toString())
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const parsedShares = parseFloat(shares)
    const parsedPrice = parseFloat(avgPrice)
    if (!parsedShares || parsedShares <= 0) {
      alert('Bitte gültige Stückzahl eingeben')
      return
    }
    if (!parsedPrice || parsedPrice <= 0) {
      alert('Bitte gültigen Einstandspreis eingeben')
      return
    }
    onAdd({ ticker, shares: parsedShares, avgPrice: parsedPrice })
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5">
      <h3 className="font-display font-semibold text-white mb-4">Neue Position</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="label block mb-1.5">Aktie</label>
          <select
            value={ticker}
            onChange={e => handleTickerChange(e.target.value)}
            className="input"
          >
            {STOCK_UNIVERSE.map(s => (
              <option key={s.ticker} value={s.ticker}>
                {s.ticker} – {s.name}
              </option>
            ))}
          </select>
          {selectedStock && (
            <div className="text-[10px] text-slate-500 mt-1">
              Aktueller Kurs: {formatEUR(selectedStock.price)}
            </div>
          )}
        </div>
        <div>
          <label className="label block mb-1.5">Stückzahl (bis 6 Nachkommastellen)</label>
          <input
            type="number"
            step="0.000001"
            min="0"
            value={shares}
            onChange={e => setShares(e.target.value)}
            placeholder="z.B. 10 oder 0.245678"
            className="input"
          />
        </div>
        <div>
          <label className="label block mb-1.5">Einstandspreis pro Aktie (€)</label>
          <input
            type="number"
            step="0.0001"
            min="0"
            value={avgPrice}
            onChange={e => setAvgPrice(e.target.value)}
            placeholder={selectedStock ? selectedStock.price.toString() : '0.00'}
            className="input"
          />
        </div>
        <div className="flex items-end gap-2">
          <button type="submit" className="btn-primary flex-1">
            Hinzufügen
          </button>
          <button type="button" onClick={onClose} className="btn-secondary">
            Abbrechen
          </button>
        </div>
      </div>
    </form>
  )
}
