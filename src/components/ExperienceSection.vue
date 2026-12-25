<script setup lang="ts">
import type { Company } from '../career.ts'
import { formatPeriod } from '../dates.ts'

defineProps<{ work: Company[] }>()
</script>

<template>
  <section id="experience">
    <h2>Experience</h2>
    <article v-for="company in work" :key="company.company" class="company">
      <h3>{{ company.company }} <span class="muted">{{ company.location }}</span></h3>
      <div v-for="job in company.jobs" :key="job.role + job.start" class="entry">
        <p class="meta">{{ formatPeriod(job) }}</p>
        <div>
          <h4>{{ job.role }}</h4>
          <p v-if="job.employmentType || job.workArrangement" class="meta">
            {{ [job.employmentType, job.workArrangement].filter(Boolean).join(' / ') }}
          </p>
          <p v-if="job.description">{{ job.description }}</p>
          <ul v-if="job.highlights?.length" class="highlights">
            <li v-for="highlight in job.highlights" :key="highlight">{{ highlight }}</li>
          </ul>
        </div>
      </div>
    </article>
  </section>
</template>
