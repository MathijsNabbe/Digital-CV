import data from './data/career.json'

export interface Entry {
  categories: string[]
}

export interface Job extends Entry {
  role: string
  start: string
  end?: string
  employmentType?: string
  workArrangement?: string
  description?: string
  highlights?: string[]
}

export interface Company {
  company: string
  location: string
  jobs: Job[]
}

/** Either a single `date`, or `start` with an optional `end`. */
export interface Education extends Entry {
  title: string
  institution: string
  date?: string
  start?: string
  end?: string
}

export interface SkillGroup extends Entry {
  title: string
  items: string[]
}

export interface Career {
  profile: {
    name: string
    title: string
    socials: { platform: string; url: string }[]
  }
  defaultCategories: string[]
  skills: SkillGroup[]
  work: Company[]
  education: Education[]
}

export const career: Career = data

export function formatPeriod({ date, start, end }: { date?: string; start?: string; end?: string }): string {
  return date ?? `${start} – ${end ?? 'now'}`
}
