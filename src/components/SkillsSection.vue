<script setup lang="ts">
import type { SkillGroup } from '../career.ts'

defineProps<{ skills: SkillGroup[] }>()
</script>

<template>
  <section id="skills">
    <h2>Skills</h2>
    <div v-for="group in skills" :key="group.title" class="entry">
      <h3>{{ group.title }}</h3>
      <ul class="tags">
        <li v-for="item in group.items" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>
</template>
