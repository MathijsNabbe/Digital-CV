<script setup lang="ts">
import { computed } from 'vue'
import type { Education } from '../career.ts'
import { formatPeriod, toIso } from '../dates.ts'

const props = defineProps<{ education: Education[] }>()

const sortKey = (item: Education) => toIso(item.date ?? item.start ?? '')
const newestFirst = computed(() => [...props.education].sort((a, b) => sortKey(b).localeCompare(sortKey(a))))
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
