// =============================================================================
// utils/currency.js
// =============================================================================
// Zentrale Wechselkurs-Logik. Alle Preise werden im Dashboard in EUR angezeigt.
// In dieser Datei kannst du den Wechselkurs zentral anpassen — er wird überall
// in der App verwendet. Für eine spätere echte API-Anbindung kann die Funktion
// durch einen Live-Kurs (z. B. von exchangerate.host) ersetzt werden.
// =============================================================================

// Aktuell angenommener Wechselkurs (Stand April 2026)
// 1 USD = X EUR  →  bei Bedarf hier zentral ändern
export const FX_RATES = {
  USD: 0.92,
  EUR: 1.0,
  GBP: 1.18,
  CHF: 1.04
}

/**
 * Wandelt einen Geldbetrag von beliebiger Originalwährung in EUR um.
 */
export function toEUR(amount, fromCurrency = 'EUR') {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return null
  const rate = FX_RATES[fromCurrency] ?? 1
  return amount * rate
}

/**
 * Formatiert einen Betrag als EUR mit deutscher Lokalisierung.
 * fractionDigits steuert Nachkommastellen (Standard 2, kann höher z.B. für
 * Stückzahlen auf bis zu 6 Stellen).
 */
export function formatEUR(value, fractionDigits = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: fractionDigits,
    minimumFractionDigits: 2
  }).format(value)
}

/**
 * Formatiert eine Stückzahl mit bis zu 6 Nachkommastellen,
 * lässt aber überflüssige Nullen am Ende weg.
 */
export function formatShares(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—'
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 6
  }).format(value)
}
