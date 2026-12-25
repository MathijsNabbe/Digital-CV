<script setup lang="ts">
import { ref } from 'vue'
import type { Career } from '../career.ts'
import photo from '../images/profile.jpg'

defineProps<{ profile: Career['profile'] }>()

const loaded = ref<string[]>([])

// Via Google because GitHub blocks other sites from embedding its own favicon.
const favicon = (url: string) =>
  `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=32`
</script>

<template>
  <header class="profile">
    <img :src="photo" :alt="`Photo of ${profile.name}`" width="112" height="112" />
    <div>
      <h1>{{ profile.name }}</h1>
      <p class="muted">{{ profile.title }}</p>
    </div>
    <ul class="socials">
      <li v-for="social in profile.socials" :key="social.url">
        <a :href="social.url" target="_blank" rel="noopener">
          <span class="favicon" :class="{ loaded: loaded.includes(social.url) }" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
            </svg>
            <img
              loading="lazy"
              :src="favicon(social.url)"
              alt=""
              width="16"
              height="16"
              @load="loaded.push(social.url)"
            />
          </span>
          {{ social.platform }}
        </a>
      </li>
    </ul>
  </header>
</template>
