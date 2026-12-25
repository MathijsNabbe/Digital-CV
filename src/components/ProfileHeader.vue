<script setup lang="ts">
import type { Career } from '../career.ts'
import photo from '../images/profile.jpg'
import CurrentRoles from './CurrentRoles.vue'
import SocialIcon from './SocialIcon.vue'

defineProps<{ profile: Career['profile'] }>()
</script>

<template>
  <header class="profile">
    <img :src="photo" :alt="`Photo of ${profile.name}`" width="112" height="112" />
    <div>
      <h1>{{ profile.name }}</h1>
      <p class="muted">{{ profile.title }}</p>
    </div>
    <CurrentRoles />
    <ul class="socials">
      <li v-for="social in profile.socials" :key="social.url">
        <a :href="social.url" target="_blank" rel="noopener">
          <SocialIcon :url="social.url" />
          {{ social.platform }}
        </a>
      </li>
    </ul>
  </header>
</template>
