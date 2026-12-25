<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ url: string }>()
const loaded = ref(false)

// Via Google because GitHub blocks other sites from embedding its own favicon.
const favicon = `https://www.google.com/s2/favicons?domain=${new URL(props.url).hostname}&sz=32`
</script>

<template>
  <span class="favicon" :class="{ loaded }" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
    </svg>
    <!-- Not lazy: the print copy is hidden until printing and would load too late -->
    <img :src="favicon" alt="" width="16" height="16" @load="loaded = true" />
  </span>
</template>
