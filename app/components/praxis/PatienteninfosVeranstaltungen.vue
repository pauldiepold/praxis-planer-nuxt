<script setup lang="ts">
// Regionale Veranstaltungstipps (Flyer externer Anbieter).
// Vorerst statisch gepflegt: PDF + optionales Vorschaubild (1. Seite als webp)
// liegen unter public/veranstaltungen/. Ohne sichtbare Veranstaltung entfällt der
// ganze Abschnitt.
type Veranstaltung = {
  titel: string
  veranstalter: string
  zeitraum: string
  beschreibung: string
  pdf: string
  vorschau?: string
  anmeldung?: string
  anzeigenAb?: string
  anzeigenBis?: string
}

const veranstaltungen: Veranstaltung[] = [
  {
    titel: 'Gesund zu Hause',
    veranstalter: 'Landkreis Northeim – Frühe Hilfen',
    zeitraum: 'ab 16. November 2026 · 6 Online-Vorträge',
    beschreibung: 'Digitale Themenreihe für werdende Eltern und Eltern mit Kindern im ersten Lebensjahr. Auch Fachkräfte können an den Vorträgen teilnehmen.',
    pdf: '/veranstaltungen/gesund-zu-hause-2026.pdf',
    vorschau: '/veranstaltungen/gesund-zu-hause-2026.webp',
    anmeldung: 'https://www.landkreis-northeim.de/GzH',
    // Tag des letzten Vortrags
    anzeigenBis: '2026-12-10',
  },
]

const sichtbar = computed(() => {
  const heute = heuteIso()
  return veranstaltungen.filter(v => istSichtbar(v.anzeigenAb, v.anzeigenBis, heute))
})
</script>

<template>
  <section
    v-if="sichtbar.length"
    id="veranstaltungen"
    class="bg-secondary py-12 md:py-14"
    aria-labelledby="veranstaltungen-titel"
  >
    <UContainer>
      <h2
        id="veranstaltungen-titel"
        class="mb-7 text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
      >
        Veranstaltungen in der Region
      </h2>
      <ul class="space-y-12">
        <li
          v-for="v in sichtbar"
          :key="v.pdf"
          class="grid items-start gap-6 lg:grid-cols-2 lg:gap-16"
        >
          <img
            v-if="v.vorschau"
            :src="v.vorschau"
            :alt="`Flyer: ${v.titel}`"
            loading="lazy"
            class="w-full"
          >
          <div>
            <h3 class="text-xl font-bold leading-tight md:text-[1.375rem]">
              {{ v.titel }}
            </h3>
            <p class="mt-1 text-lg font-bold">
              {{ v.zeitraum }}
            </p>
            <p class="mt-3 max-w-xl text-base">
              {{ v.beschreibung }}
            </p>
            <p class="mt-2 text-base">
              Veranstalter: {{ v.veranstalter }}
            </p>
            <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <UButton
                v-if="v.anmeldung"
                :to="v.anmeldung"
                target="_blank"
                class="rounded-sm px-6 py-3 text-lg font-bold"
              >
                Zur Anmeldung
              </UButton>
              <a
                :href="v.pdf"
                target="_blank"
                rel="noopener"
                class="text-lg font-bold underline decoration-2 underline-offset-4"
              >Programmflyer (PDF)</a>
            </div>
          </div>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
