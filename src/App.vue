<script setup lang="ts">
import { computed, ref } from 'vue'
import { career } from './career.ts'
import { categoriesOf, filterEntries, filterWork } from './filter.ts'
import ProfileHeader from './components/ProfileHeader.vue'
import SideNav from './components/SideNav.vue'
import CategoryFilter from './components/CategoryFilter.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import EducationSection from './components/EducationSection.vue'

const categories = categoriesOf([...career.work.flatMap(c => c.jobs), ...career.skills, ...career.education])
const active = ref([...career.defaultCategories])

const work = computed(() => filterWork(career.work, active.value))
const skills = computed(() => filterEntries(career.skills, active.value))
const education = computed(() => filterEntries(career.education, active.value))

const sections = computed(() =>
  [
    { id: 'experience', label: 'Experience', visible: work.value.length > 0 },
    { id: 'skills', label: 'Skills', visible: skills.value.length > 0 },
    { id: 'education', label: 'Education', visible: education.value.length > 0 },
  ].filter(s => s.visible),
)
</script>

<template>
  <div class="layout">
    <div class="sidebar">
      <ProfileHeader :profile="career.profile" />
      <SideNav v-if="sections.length" :sections="sections" />
    </div>
    <main>
      <CategoryFilter v-model="active" :categories="categories" />
      <ExperienceSection v-if="work.length" :work="work" />
      <SkillsSection v-if="skills.length" :skills="skills" />
      <EducationSection v-if="education.length" :education="education" />
      <p v-if="!sections.length">Nothing to show. Turn on a category above.</p>
    </main>
  </div>
</template>
