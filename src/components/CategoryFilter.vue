<script setup lang="ts">
defineProps<{ categories: string[]; label: string }>()
const active = defineModel<string[]>({ required: true })

function toggle(category: string) {
  active.value = active.value.includes(category)
    ? active.value.filter(c => c !== category)
    : [...active.value, category]
}
</script>

<template>
  <div class="filter" role="group" :aria-label="label">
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
