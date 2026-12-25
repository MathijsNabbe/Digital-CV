<script setup lang="ts">
import type { Career, Company, Education, SkillGroup } from '../career.ts'
import { formatPeriod } from '../dates.ts'

defineProps<{
  profile: Career['profile']
  work: Company[]
  skills: SkillGroup[]
  education: Education[]
}>()

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '')
</script>

<template>
  <div class="print-resume">
    <h1>{{ profile.name }}</h1>
    <p>{{ profile.title }}</p>
    <ul class="print-links">
      <li v-for="social in profile.socials" :key="social.url">
        <a :href="social.url">{{ bare(social.url) }}</a>
      </li>
    </ul>

    <template v-if="work.length">
      <h2>Experience</h2>
      <template v-for="company in work" :key="company.company">
        <h3>{{ company.company }}, {{ company.location }}</h3>
        <div v-for="job in company.jobs" :key="job.role + job.start" class="print-entry">
          <div class="print-line">
            <h4>{{ job.role }}</h4>
            <span class="meta">{{ formatPeriod(job) }}</span>
          </div>
          <p v-if="job.description">{{ job.description }}</p>
          <ul v-if="job.highlights?.length">
            <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </div>
      </template>
    </template>

    <template v-if="skills.length">
      <h2>Skills</h2>
      <p v-for="group in skills" :key="group.title" class="print-entry">
        <strong>{{ group.title }}:</strong> {{ group.items.join(', ') }}
      </p>
    </template>

    <template v-if="education.length">
      <h2>Education &amp; certificates</h2>
      <div v-for="item in education" :key="item.title + (item.date ?? item.start)" class="print-entry print-line">
        <span><strong>{{ item.title }}</strong>, {{ item.institution }}</span>
        <span class="meta">{{ formatPeriod(item) }}</span>
      </div>
    </template>
  </div>
</template>
