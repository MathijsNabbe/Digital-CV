import type { Company, Entry, Job } from './career.ts'

const matches = (entry: Entry, active: string[]) => entry.categories.some(c => active.includes(c))

export function filterEntries<T extends Entry>(entries: T[], active: string[]): T[] {
  return entries.filter(entry => matches(entry, active))
}

export function filterWork(work: Company[], active: string[]): Company[] {
  return keepJobs(work, job => matches(job, active))
}

export function keepJobs(work: Company[], keep: (job: Job) => boolean): Company[] {
  return work
    .map(company => ({ ...company, jobs: company.jobs.filter(keep) }))
    .filter(company => company.jobs.length > 0)
}

export function categoriesOf(entries: Entry[]): string[] {
  return [...new Set(entries.flatMap(entry => entry.categories))]
}
