<script setup lang="ts">
/**
 * Dringende Hinweise (z. B. Schließzeiten) unter dem Header, auf allen Seiten: alle sichtbaren
 * roten Neuigkeiten mit eigenem Kurztext, sonst mit ihrer Überschrift.
 */
const { data: neuigkeiten } = await useAktuelles()

const dringend = computed(() => (neuigkeiten.value ?? [])
  .map((eintrag, index) => ({
    farbe: eintrag.farbe,
    text: eintrag.kurztext?.trim() || eintrag.title.trim(),
    anker: meldungAnker(index),
  }))
  .filter(eintrag => eintrag.farbe === 'rot'))
</script>

<template>
  <!-- data-nosnippet: Google soll die Zeile nicht als Beschreibung der Seite verwenden -->
  <div
    v-if="dringend.length"
    data-nosnippet
    class="bg-secondary py-2.5 text-highlighted"
  >
    <UContainer class="space-y-1">
      <p
        v-for="eintrag in dringend"
        :key="eintrag.anker"
      >
        <strong>{{ eintrag.text }}</strong>
        {{ ' ' }}
        <NuxtLink
          :to="`/#${eintrag.anker}`"
          :aria-label="`Mehr dazu: ${eintrag.text}`"
          class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
        >Mehr dazu</NuxtLink>
      </p>
    </UContainer>
  </div>
</template>
