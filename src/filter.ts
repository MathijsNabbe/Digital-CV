import type { Company, Entry } from './career.ts'

export function filterEntries<T extends Entry>(entries: T[], active: string[]): T[] {
  return entries.filter(entry => entry.categories.some(c => active.includes(c)))
}

export function filterWork(work: Company[], active: string[]): Company[] {
  return work
    .map(company => ({ ...company, jobs: filterEntries(company.jobs, active) }))
    .filter(company => company.jobs.length > 0)
}

export function categoriesOf(entries: Entry[]): string[] {
  return [...new Set(entries.flatMap(entry => entry.categories))]
}
