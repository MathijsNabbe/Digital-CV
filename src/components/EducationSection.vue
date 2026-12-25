<script setup lang="ts">
import { computed } from 'vue'
import { formatPeriod, type Education } from '../career.ts'

const props = defineProps<{ education: Education[] }>()

// "YYYY-MM" strings sort chronologically as text.
const newestFirst = computed(() =>
  [...props.education].sort((a, b) => (b.date ?? b.start ?? '').localeCompare(a.date ?? a.start ?? '')),
)
</script>

<template>
  <section id="education">
    <h2>Education &amp; certificates</h2>
    <div v-for="item in newestFirst" :key="item.title + (item.date ?? item.start)" class="entry">
      <p class="meta">{{ formatPeriod(item) }}</p>
      <div>
        <h3>{{ item.title }}</h3>
        <p class="muted">{{ item.institution }}</p>
      </div>
    </div>
  </section>
</template>
