<script setup lang="ts">
definePageMeta({
  title: 'Patienteninfos',
})

useSeoMeta({
  title: 'Patienteninfos',
  description: 'Verlässliche Anlaufstellen und Informationen zu Gesundheit, Bildschirmnutzung, Ernährung, Allergien und chronischen Erkrankungen.',
})

useBreadcrumbSchema([
  { name: 'Patienteninfos', item: '/patienteninfos' },
])

const { data: kategorien } = await useAsyncData('patienteninfos', () =>
  queryCollection('patienteninfos').order('stem', 'ASC').all(),
)

// DGKJ-Elterninformationen: hartcodiert, da sich die Themenliste praktisch nie ändert.
// Die Themen sind keine Links, weil alle über dieselbe Übersichtsseite der DGKJ erreichbar sind.
const DGKJ_URL = 'https://www.dgkj.de/eltern/dgkj-elterninformationen/'

const dgkjThemen = [
  {
    titel: 'Krankheit und Untersuchung',
    themen: [
      'Mein Kind hat Fieber',
      'Mein Kind hatte einen Fieberkrampf',
      'Mein Kind hat Husten',
      'Mein Kind hat Halsschmerzen',
      'Mein Kind hat Bauchschmerzen',
      'Mein Kind hat Durchfall',
      'Mein Kind hat Verstopfung',
      'Mein Kind hat ständig Infekte',
      'Mein Kind soll ins MRT',
    ],
  },
  {
    titel: 'Essen und Zähne',
    themen: [
      'Gesunde Ernährung für mein Baby',
      'Gesundes Essen für mein Kind',
      'Mein Kind ist zu dick',
      'Gesunde Zähne für mein Kind',
    ],
  },
  {
    titel: 'Schlafen und Schreien',
    themen: [
      'Mein Kind schläft nicht',
      'Ist mein Kind ein Schreibaby?',
      'Sicherer Schlaf für mein Baby (SIDS-Vermeidung)',
    ],
  },
] as const
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Patienteninfos
        </h1>
        <p class="max-w-xl text-lg">
          Hilfreiche Links und Informationen zu Gesundheitsthemen für Kinder und Familien, von Medien über Ernährung bis
          zu Anlaufstellen in der Region.
        </p>
      </UContainer>
    </section>

    <!-- 1. Elterninformationen der DGKJ -->
    <section
      id="dgkj"
      class="bg-primary py-12 text-white md:py-14"
      aria-labelledby="dgkj-titel"
    >
      <UContainer>
        <div class="mb-9 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h2
              id="dgkj-titel"
              class="text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]"
            >
              Häufige Elternfragen
            </h2>
            <p class="mt-3 max-w-2xl text-lg">
              Die Deutsche Gesellschaft für Kinder- und Jugendmedizin (DGKJ) informiert Eltern unabhängig und
              wissenschaftlich fundiert, unter anderem zu diesen Themen.
            </p>
          </div>
          <UButton
            :to="DGKJ_URL"
            target="_blank"
            color="secondary"
            class="rounded-sm px-6 py-3 text-lg font-bold text-highlighted"
          >
            Zu den Elterninfos
          </UButton>
        </div>
        <div class="grid gap-9 md:grid-cols-3 md:gap-10 lg:gap-16">
          <div
            v-for="gruppe in dgkjThemen"
            :key="gruppe.titel"
            class="border-t border-secondary pt-4 md:pt-5"
          >
            <h3 class="mb-3 text-xl font-bold leading-tight md:text-[1.375rem]">
              {{ gruppe.titel }}
            </h3>
            <ul class="space-y-1.5 text-base">
              <li
                v-for="thema in gruppe.themen"
                :key="thema"
              >
                {{ thema }}
              </li>
            </ul>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- 2. Regionale Veranstaltungen, nur solange welche anstehen -->
    <PraxisPatienteninfosVeranstaltungen />

    <!-- 3. Linksammlung, in Nuxt Studio gepflegt -->
    <section
      class="py-12 md:py-14"
      aria-labelledby="links-titel"
    >
      <UContainer>
        <h2
          id="links-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Links und Anlaufstellen
        </h2>
        <div
          v-for="kategorie in kategorien ?? []"
          :key="kategorie.stem"
          class="grid gap-x-16 gap-y-4 border-t border-primary py-6 last:pb-0 lg:grid-cols-[1fr_2fr]"
        >
          <div>
            <h3 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
              {{ kategorie.titel }}
            </h3>
            <p class="mt-2 max-w-[40em] text-base text-muted">
              {{ kategorie.beschreibung }}
            </p>
          </div>
          <ul class="grid content-start gap-x-10 gap-y-3 text-base sm:grid-cols-2">
            <li
              v-for="link in kategorie.links"
              :key="link.url"
            >
              <a
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:decoration-2"
              >{{ link.name }}</a>
            </li>
          </ul>
        </div>
      </UContainer>
    </section>

    <section
      class="bg-secondary py-12 md:py-14"
      aria-labelledby="akut-titel"
    >
      <UContainer class="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_2fr]">
        <h2
          id="akut-titel"
          class="text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Ihr Kind ist akut krank?
        </h2>
        <div>
          <p class="mb-5 max-w-xl text-lg">
            Kommen Sie nach Anmeldung in unsere Akutsprechstunde. Außerhalb der Sprechzeiten hilft der
            Bereitschaftsdienst unter 116 117.
          </p>
          <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
            <UButton
              to="/termine#akut"
              class="rounded-sm px-6 py-3 text-lg font-bold"
            >
              Akutsprechstunde
            </UButton>
            <NuxtLink
              to="/notfaelle"
              class="text-lg font-bold underline decoration-2 underline-offset-4"
            >
              Notfälle
            </NuxtLink>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
