<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ categories: string[]; label: string }>()
const active = defineModel<string[]>({ required: true })
const allActive = computed(() => props.categories.every(c => active.value.includes(c)))

function toggle(category: string) {
  active.value = active.value.includes(category)
    ? active.value.filter(c => c !== category)
    : [...active.value, category]
}
</script>

<template>
  <div class="filter" role="group" :aria-label="label">
    <button type="button" :aria-pressed="allActive" @click="active = allActive ? [] : [...categories]">All</button>
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      :aria-pressed="active.includes(category)"
      @click="toggle(category)"
    >
      {{ category }}
    </button>
  </div>
</template>
