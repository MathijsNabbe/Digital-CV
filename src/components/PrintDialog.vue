<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Company, Education, Entry, SkillGroup } from '../career.ts'
import { formatPeriod } from '../dates.ts'
import CategoryFilter from './CategoryFilter.vue'

const props = defineProps<{
  categories: string[]
  work: Company[]
  skills: SkillGroup[]
  education: Education[]
}>()
const selected = defineModel<Set<Entry>>({ required: true })

const dialog = ref<HTMLDialogElement>()

const groups = computed(() =>
  [
    {
      title: 'Experience',
      options: props.work.flatMap(company =>
        company.jobs.map(job => ({ entry: job as Entry, label: `${job.role}, ${company.company}`, meta: formatPeriod(job) })),
      ),
    },
    {
      title: 'Skills',
      options: props.skills.map(group => ({ entry: group as Entry, label: group.title, meta: group.items.join(', ') })),
    },
    {
      title: 'Education & certificates',
      options: props.education.map(item => ({
        entry: item as Entry,
        label: `${item.title}, ${item.institution}`,
        meta: formatPeriod(item),
      })),
    },
  ].filter(group => group.options.length > 0),
)

const entriesIn = (category: string) =>
  groups.value.flatMap(g => g.options.map(o => o.entry)).filter(entry => entry.categories.includes(category))

function select(entries: Entry[], on: boolean) {
  const next = new Set(selected.value)
  for (const entry of entries) {
    if (on) next.add(entry)
    else next.delete(entry)
  }
  selected.value = next
}

// A category counts as on when all its entries are selected; toggling it selects or clears them all.
const fullCategories = computed({
  get: () => props.categories.filter(c => entriesIn(c).every(entry => selected.value.has(entry))),
  set: next => {
    const before = fullCategories.value
    const changed = props.categories.filter(c => next.includes(c) !== before.includes(c))
    select(changed.flatMap(entriesIn), next.length > before.length)
  },
})

const print = () => globalThis.print()
</script>

<template>
  <button type="button" class="button" @click="dialog?.showModal()">Print / PDF</button>
  <dialog ref="dialog" class="print-dialog" aria-labelledby="print-title">
    <div class="print-options">
      <h2 id="print-title">Choose what to print</h2>
      <CategoryFilter v-model="fullCategories" :categories="categories" label="Select whole categories" />
      <fieldset v-for="group in groups" :key="group.title">
        <legend>{{ group.title }}</legend>
        <label v-for="(option, index) in group.options" :key="index">
          <input
            type="checkbox"
            :checked="selected.has(option.entry)"
            @change="select([option.entry], ($event.target as HTMLInputElement).checked)"
          />
          <span>{{ option.label }} <span class="meta">{{ option.meta }}</span></span>
        </label>
      </fieldset>
    </div>
    <div class="print-actions">
      <button type="button" class="button" :disabled="selected.size === 0" @click="print">Print or save as PDF</button>
      <button type="button" class="button secondary" @click="dialog?.close()">Close</button>
    </div>
  </dialog>
</template>
