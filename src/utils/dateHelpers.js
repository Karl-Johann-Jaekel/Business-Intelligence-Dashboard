// =============================================================================
// utils/dateHelpers.js
// =============================================================================
// Kalenderwochen-Logik mit ISO-Wochen (Montag = Wochenstart).
// =============================================================================

import {
  startOfWeek,
  endOfWeek,
  addWeeks,
  format,
  getISOWeek,
  getISOWeekYear,
  isSameDay,
  parseISO,
  isWithinInterval
} from 'date-fns'
import { de } from 'date-fns/locale'

const WEEK_OPTIONS = { weekStartsOn: 1 } // Montag

export function getWeekRange(date) {
  return {
    start: startOfWeek(date, WEEK_OPTIONS),
    end: endOfWeek(date, WEEK_OPTIONS),
    weekNumber: getISOWeek(date),
    year: getISOWeekYear(date)
  }
}

export function shiftWeek(date, weeks) {
  return addWeeks(date, weeks)
}

export function formatWeekRange(date) {
  const { start, end, weekNumber, year } = getWeekRange(date)
  const startStr = format(start, 'd. MMM', { locale: de })
  const endStr = format(end, 'd. MMM yyyy', { locale: de })
  return { label: `KW ${weekNumber} · ${startStr} – ${endStr}`, weekNumber, year, start, end }
}

export function isInWeek(eventDate, weekStart, weekEnd) {
  const d = typeof eventDate === 'string' ? parseISO(eventDate) : eventDate
  return isWithinInterval(d, { start: weekStart, end: weekEnd })
}

export function formatDayLabel(date) {
  return format(date, 'EEE d.M.', { locale: de })
}

export function formatDateLong(date) {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'EEEE, d. MMMM yyyy', { locale: de })
}

export function getDaysOfWeek(date) {
  const start = startOfWeek(date, WEEK_OPTIONS)
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

export { isSameDay, parseISO }
