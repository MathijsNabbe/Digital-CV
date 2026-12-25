<script setup lang="ts">
import { career } from '../career.ts'
import { keepJobs } from '../filter.ts'

// From all work, not the filtered list: these show whatever categories are on.
const current = keepJobs(career.work, job => !job.end)
</script>

<template>
  <div v-if="current.length" class="current">
    <h2>Current roles</h2>
    <ul>
      <template v-for="company in current" :key="company.company">
        <li v-for="job in company.jobs" :key="job.role + job.start">
          {{ job.role }}
          <span class="muted">{{ company.company }}</span>
        </li>
      </template>
    </ul>
  </div>
</template>
