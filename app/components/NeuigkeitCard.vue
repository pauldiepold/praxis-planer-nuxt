<script setup lang="ts">
import { format, parseISO } from 'date-fns'
import { de } from 'date-fns/locale'

export type NeuigkeitCardItem = {
  title: string
  datum?: string
  farbe?: string
  body?: unknown
}

const props = defineProps<{
  item: NeuigkeitCardItem
}>()

// Die Farbe zeigt sich nur in der Linie über dem Eintrag. Rote Einträge stehen zusätzlich als
// Hinweiszeile unter dem Header (siehe praxis/Hinweis.vue).
const linie = computed(() => {
  if (props.item.farbe === 'rot') return 'border-t-4 border-red-500'
  if (props.item.farbe === 'gelb') return 'border-t-4 border-secondary'
  return 'border-t border-primary'
})

function formatDate(date: string | undefined): string {
  if (!date) return ''
  try {
    return format(parseISO(date), 'd. MMMM yyyy', { locale: de })
  }
  catch {
    return date
  }
}
</script>

<template>
  <article
    class="pt-4"
    :class="linie"
  >
    <h3 class="text-xl font-bold leading-tight text-highlighted md:text-[1.375rem]">
      {{ item.title }}
    </h3>
    <time
      v-if="item.datum"
      :datetime="item.datum"
      class="mt-1 block text-sm text-muted"
    >
      {{ formatDate(item.datum) }}
    </time>
    <div class="mt-3 max-w-[38em] text-base [&_a]:underline [&_a]:underline-offset-4 [&_li]:my-0 [&_ol]:my-2 [&_p]:my-2.5 [&_p]:leading-normal [&_ul]:my-2">
      <ContentRenderer :value="item" />
    </div>
  </article>
</template>
