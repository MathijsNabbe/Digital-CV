<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { career, type Education, type Entry } from './career.ts'
import { toIso } from './dates.ts'
import { categoriesOf, filterEntries, filterWork, keepJobs } from './filter.ts'
import ProfileHeader from './components/ProfileHeader.vue'
import SideNav from './components/SideNav.vue'
import CategoryFilter from './components/CategoryFilter.vue'
import PrintDialog from './components/PrintDialog.vue'
import PrintResume from './components/PrintResume.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import EducationSection from './components/EducationSection.vue'

const sortKey = (item: Education) => toIso(item.date ?? item.start ?? '')
const allEducation = [...career.education].sort((a, b) => sortKey(b).localeCompare(sortKey(a)))
const allEntries: Entry[] = [...career.work.flatMap(c => c.jobs), ...career.skills, ...allEducation]

const categories = categoriesOf(allEntries)
const active = ref([...career.defaultCategories])

const work = computed(() => filterWork(career.work, active.value))
const skills = computed(() => filterEntries(career.skills, active.value))
const education = computed(() => filterEntries(allEducation, active.value))

// What goes on paper: starts as what is on screen, then adjustable per entry in the print dialog.
const printed = shallowRef(new Set<Entry>())
watch(active, on => (printed.value = new Set(filterEntries(allEntries, on))), { immediate: true })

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
      <PrintDialog
        v-model="printed"
        :categories="categories"
        :work="career.work"
        :skills="career.skills"
        :education="allEducation"
      />
    </div>
    <main>
      <CategoryFilter v-model="active" :categories="categories" label="Show categories" />
      <ExperienceSection v-if="work.length" :work="work" />
      <SkillsSection v-if="skills.length" :skills="skills" />
      <EducationSection v-if="education.length" :education="education" />
      <p v-if="!sections.length">Nothing to show. Turn on a category above.</p>
    </main>
  </div>
  <PrintResume
    :profile="career.profile"
    :work="keepJobs(career.work, job => printed.has(job))"
    :skills="career.skills.filter(group => printed.has(group))"
    :education="allEducation.filter(item => printed.has(item))"
  />
</template>
