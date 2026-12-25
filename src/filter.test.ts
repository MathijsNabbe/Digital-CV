import { test } from 'node:test'
import assert from 'node:assert/strict'
import data from './data/career.json' with { type: 'json' }
import type { Career } from './career.ts'
import { categoriesOf, filterEntries, filterWork, keepJobs } from './filter.ts'

const work = [
  {
    company: 'Mixed',
    location: 'A',
    jobs: [
      { role: 'Dev', start: '2022-08', categories: ['Development'] },
      { role: 'BHV', start: '2023-03', categories: ['First Aid'] },
    ],
  },
  { company: 'Bar', location: 'B', jobs: [{ role: 'Host', start: '2021-01', categories: ['Hospitality'] }] },
]
const roles = (active: string[]) => filterWork(work, active).map(c => [c.company, ...c.jobs.map(j => j.role)])

test('one category keeps only matching jobs and drops empty companies', () => {
  assert.deepEqual(roles(['Development']), [['Mixed', 'Dev']])
})

test('several categories show entries matching any of them', () => {
  assert.deepEqual(roles(['First Aid', 'Hospitality']), [['Mixed', 'BHV'], ['Bar', 'Host']])
})

test('no categories shows nothing', () => {
  assert.deepEqual(roles([]), [])
})

test('individually picked jobs keep their company and drop empty ones', () => {
  const picked = work[0].jobs[1]
  assert.deepEqual(keepJobs(work, job => job === picked), [{ ...work[0], jobs: [picked] }])
})

test('an entry with several categories shows when any is on', () => {
  const entry = { categories: ['Development', 'General'] }
  assert.deepEqual(filterEntries([entry], ['General']), [entry])
})

test('categories are listed once, in order of appearance', () => {
  assert.deepEqual(categoriesOf([{ categories: ['B', 'A'] }, { categories: ['A', 'C'] }]), ['B', 'A', 'C'])
})

test('career.json: every entry is reachable and every default category exists', () => {
  const career: Career = data
  const entries = [...career.work.flatMap(c => c.jobs), ...career.education, ...career.skills]
  for (const entry of entries) assert.ok(entry.categories.length, `no category: ${JSON.stringify(entry)}`)
  const known = categoriesOf(entries)
  for (const c of career.defaultCategories) assert.ok(known.includes(c), `unknown default category: ${c}`)
})
