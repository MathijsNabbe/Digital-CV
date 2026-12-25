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
  const atBottom = globalThis.scrollY > 0 && globalThis.scrollY + globalThis.innerHeight >= root.scrollHeight - 2
  const line = globalThis.innerHeight * 0.3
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

// Browser Back and Forward move the page without any of the input events below.
// Clicking a section link also lands here, but then the fragment matches the pinned section.
function onHistoryChange() {
  if (globalThis.location.hash === `#${current.value}`) return
  unpin()
  update()
}

const userInput = ['wheel', 'touchmove', 'keydown', 'pointerdown']

onMounted(() => {
  update()
  globalThis.addEventListener('scroll', update, { passive: true })
  globalThis.addEventListener('resize', update)
  globalThis.addEventListener('popstate', onHistoryChange)
  userInput.forEach(e => globalThis.addEventListener(e, unpin, { passive: true }))
})

onBeforeUnmount(() => {
  globalThis.removeEventListener('scroll', update)
  globalThis.removeEventListener('resize', update)
  globalThis.removeEventListener('popstate', onHistoryChange)
  userInput.forEach(e => globalThis.removeEventListener(e, unpin))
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
