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

// Gelb und Rot hinterlegen den ganzen Eintrag, Grün (oder leer) bleibt schlicht. Rote Einträge
// stehen zusätzlich als Hinweiszeile über dem Hero (siehe pages/index.vue).
const flaeche = computed(() => {
  if (props.item.farbe === 'rot') return 'bg-red-100 px-5 py-5 md:px-7 md:py-6'
  if (props.item.farbe === 'gelb') return 'bg-secondary/25 px-5 py-5 md:px-7 md:py-6'
  return 'border-t border-primary pt-5'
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
  <article :class="flaeche">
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
