<script setup lang="ts">
import { career } from './career.ts'
import { filterEntries, filterWork } from './filter.ts'
import ProfileHeader from './components/ProfileHeader.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import EducationSection from './components/EducationSection.vue'

const active = career.defaultCategories
const work = filterWork(career.work, active)
const skills = filterEntries(career.skills, active)
const education = filterEntries(career.education, active)
</script>

<template>
  <div class="layout">
    <ProfileHeader :profile="career.profile" />
    <main>
      <ExperienceSection v-if="work.length" :work="work" />
      <SkillsSection v-if="skills.length" :skills="skills" />
      <EducationSection v-if="education.length" :education="education" />
    </main>
  </div>
</template>
