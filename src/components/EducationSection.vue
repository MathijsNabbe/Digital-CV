<script setup lang="ts">
import type { Education } from '../career.ts'
import { formatPeriod } from '../dates.ts'

defineProps<{ education: Education[] }>()
</script>

<template>
  <section id="education">
    <h2>Education &amp; certificates</h2>
    <div v-for="item in education" :key="item.title + (item.date ?? item.start)" class="entry">
      <p class="meta">{{ formatPeriod(item) }}</p>
      <div>
        <h3>{{ item.title }}</h3>
        <p class="muted">{{ item.institution }}</p>
      </div>
    </div>
  </section>
</template>
