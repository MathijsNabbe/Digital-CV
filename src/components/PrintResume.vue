<script setup lang="ts">
import type { Career, Company, Education, SkillGroup } from '../career.ts'
import photo from '../images/profile.jpg'
import CurrentRoles from './CurrentRoles.vue'
import SocialIcon from './SocialIcon.vue'
import ExperienceSection from './ExperienceSection.vue'
import SkillsSection from './SkillsSection.vue'
import EducationSection from './EducationSection.vue'

defineProps<{
  profile: Career['profile']
  work: Company[]
  skills: SkillGroup[]
  education: Education[]
}>()

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/$/g, '')
</script>

<template>
  <div class="print-resume">
    <header class="print-sidebar">
      <img :src="photo" :alt="`Photo of ${profile.name}`" />
      <h1>{{ profile.name }}</h1>
      <p class="muted">{{ profile.title }}</p>
      <CurrentRoles />
      <ul>
        <li v-for="social in profile.socials" :key="social.url">
          <SocialIcon :url="social.url" />
          <div>
            {{ social.platform }}
            <a :href="social.url">{{ bare(social.url) }}</a>
          </div>
        </li>
      </ul>
    </header>
    <!-- Own ids, because the website sections are on the same page -->
    <ExperienceSection v-if="work.length" id="print-experience" :work="work" />
    <SkillsSection v-if="skills.length" id="print-skills" :skills="skills" />
    <EducationSection v-if="education.length" id="print-education" :education="education" />
  </div>
</template>
