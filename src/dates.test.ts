import { test } from 'node:test'
import assert from 'node:assert/strict'
import data from './data/career.json' with { type: 'json' }
import type { Career } from './career.ts'
import { formatPeriod, toIso } from './dates.ts'

test('dates convert to a sortable form', () => {
  assert.equal(toIso('03-2026'), '2026-03')
  assert.ok(toIso('12-2025') > toIso('03-2025'))
  assert.ok(toIso('01-2026') > toIso('12-2025'))
})

test('periods show a single date, a range, or an open end with full month names', () => {
  assert.equal(formatPeriod({ date: '06-2021' }), 'June 2021')
  assert.equal(formatPeriod({ start: '08-2022', end: '03-2026' }), 'August 2022 – March 2026')
  assert.equal(formatPeriod({ start: '01-2026' }), 'January 2026 – now')
})

test('career.json: every date is mm-yyyy and no period ends before it starts', () => {
  const career: Career = data
  const entries: { date?: string; start?: string; end?: string }[] = [
    ...career.work.flatMap(c => c.jobs),
    ...career.education,
  ]
  for (const entry of entries) {
    assert.ok(entry.date ?? entry.start, `no date: ${JSON.stringify(entry)}`)
    for (const value of [entry.date, entry.start, entry.end]) {
      if (value === undefined) continue
      assert.match(value, /^(0[1-9]|1[0-2])-\d{4}$/)
    }
    if (entry.start && entry.end) assert.ok(toIso(entry.start) <= toIso(entry.end), `ends before start: ${JSON.stringify(entry)}`)
  }
})
