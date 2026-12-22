<script setup lang="ts">
/** Einstieg nach Anliegen statt nach Rubriken. Reihenfolge der Kontaktwege: online, App, Telefon. */
const anliegen = [
  { titel: 'Termin vereinbaren', text: 'Online oder über die Praxis App', to: '/termine' },
  { titel: 'Mein Kind ist akut krank', text: 'Akutsprechstunde Montag bis Freitag, bitte vorher anmelden', to: '/termine#akut' },
  { titel: 'Rezept oder Überweisung', text: 'Über den Chat der Praxis App', to: '/termine#app' },
  { titel: 'Außerhalb der Sprechzeiten', text: 'Bereitschaftsdienst 116 117 und Kinderkliniken', to: '/notfaelle' },
  { titel: 'Leistungen', text: 'Von Vorsorgen über Allergietests bis zur Neuropädiatrie', to: '/leistungen' },
  { titel: 'Patienteninfos', text: 'Verlässliche Anlaufstellen zu Gesundheit und Medien', to: '/patienteninfos' },
] as const
</script>

<template>
  <section
    class="bg-primary py-12 text-white md:py-14"
    aria-labelledby="anliegen-titel"
  >
    <UContainer>
      <h2
        id="anliegen-titel"
        class="mb-7 text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]"
      >
        Wobei können wir helfen?
      </h2>
      <ul class="grid md:grid-cols-2 md:gap-x-16">
        <li
          v-for="eintrag in anliegen"
          :key="eintrag.titel"
          class="border-t border-secondary"
        >
          <NuxtLink
            :to="eintrag.to"
            class="group flex h-full items-start justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-secondary md:py-5"
          >
            <span>
              <span class="block text-xl font-bold leading-tight underline-offset-4 group-hover:underline md:text-[1.375rem]">{{ eintrag.titel }}</span>
              <span class="mt-1 block text-base">{{ eintrag.text }}</span>
            </span>
            <UIcon
              name="i-lucide-arrow-right"
              class="mt-1 size-5 shrink-0"
            />
          </NuxtLink>
        </li>
      </ul>
    </UContainer>
  </section>
</template>
