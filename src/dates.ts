/** Turns "mm-yyyy" into "yyyy-mm", which sorts chronologically as text. */
export function toIso(date: string): string {
  return date.split('-').reverse().join('-')
}

const monthYear = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const format = (date: string) => monthYear.format(new Date(toIso(date)))

/** Expects a `date` or a `start`; without an `end` the period is still running. */
export function formatPeriod({ date, start, end }: { date?: string; start?: string; end?: string }): string {
  if (date) return format(date)
  return `${start ? format(start) : ''} – ${end ? format(end) : 'now'}`
}
