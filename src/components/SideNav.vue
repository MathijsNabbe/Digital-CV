<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ sections: { id: string; label: string }[] }>()

const current = ref(props.sections[0]?.id)
// A clicked section stays highlighted, even if it is too short to scroll to the top, until the user scrolls again.
let pinned = false

function update() {
  const ids = props.sections.map(s => s.id)
  if (pinned && ids.includes(current.value ?? '')) return

  const root = document.documentElement
  const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2
  const line = window.innerHeight * 0.3
  let next = ids[0]
  for (const id of ids) {
    if (atBottom || document.getElementById(id)!.getBoundingClientRect().top <= line) next = id
  }
  current.value = next
}

function pin(id: string) {
  current.value = id
  pinned = true
}

function unpin() {
  pinned = false
}

const userInput = ['wheel', 'touchmove', 'keydown', 'pointerdown']

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  userInput.forEach(e => window.addEventListener(e, unpin, { passive: true }))
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
  userInput.forEach(e => window.removeEventListener(e, unpin))
})

watch(() => props.sections, update, { flush: 'post' })
</script>

<template>
  <nav class="sections" aria-label="Sections">
    <a
      v-for="section in sections"
      :key="section.id"
      :href="`#${section.id}`"
      :aria-current="current === section.id ? 'location' : undefined"
      @click="pin(section.id)"
    >
      {{ section.label }}
    </a>
  </nav>
</template>
