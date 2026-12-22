<script setup lang="ts">
definePageMeta({
  title: 'Startseite',
})

useSeoMeta({
  title: 'Holstein-Diepold & Dr. Diepold – Kinderarztpraxis Northeim',
  titleTemplate: '%s',
  description: 'Kinder- und Jugendarztpraxis Holstein-Diepold & Dr. Diepold in Northeim: Vorsorgen, Impfungen, Akutsprechstunde, Neuropädiatrie, Allergologie und Osteopathie.',
})

// Sichtbarkeitsfenster wird zur Build-Zeit (Prerender) mit dem aktuellen Datum
// ausgewertet – ein täglicher Rebuild lässt Einträge am Stichtag auf-/abtauchen.
const { data: neuigkeiten } = await useAsyncData('aktuelles-latest', async () => {
  const alle = await queryCollection('aktuelles').order('datum', 'DESC').all()
  const heute = heuteIso()
  return alle.filter(n => istSichtbar(n.anzeigenAb, n.anzeigenBis, heute))
})

// Alle roten Einträge sind dringend (z. B. Schließzeiten) und stehen zusätzlich ganz oben,
// mit eigenem Kurztext, sonst mit ihrer Überschrift.
const dringend = computed(() => (neuigkeiten.value ?? [])
  .map((eintrag, index) => ({
    farbe: eintrag.farbe,
    text: eintrag.kurztext?.trim() || eintrag.title.trim(),
    anker: ankerId(index),
  }))
  .filter(eintrag => eintrag.farbe === 'rot'))

function ankerId(index: number) {
  return `meldung-${index + 1}`
}
</script>

<template>
  <div>
    <!-- Dringende Hinweise, z. B. Schließzeiten -->
    <div
      v-if="dringend.length"
      class="bg-secondary py-2.5 text-highlighted"
    >
      <UContainer class="space-y-1">
        <p
          v-for="eintrag in dringend"
          :key="eintrag.anker"
        >
          <strong>{{ eintrag.text }}</strong>
          {{ ' ' }}
          <a
            :href="`#${eintrag.anker}`"
            :aria-label="`Mehr dazu: ${eintrag.text}`"
            class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
          >Mehr dazu</a>
        </p>
      </UContainer>
    </div>

    <!-- Hero: Empfangsfoto, unten durch die Wellenlinien der Glastür begrenzt -->
    <section>
      <div class="relative h-[clamp(18.75rem,32.6vw,44rem)] overflow-hidden">
        <img
          src="/hero-empfang.webp"
          alt="Empfangsbereich unserer Kinder- und Jugendarztpraxis"
          width="2000"
          height="724"
          fetchpriority="high"
          class="size-full object-cover object-[42%_50%] lg:object-[50%_62%]"
        >
        <PraxisWellen
          flaeche
          logo
          class="absolute -bottom-px right-0 aspect-[1440/440] w-[max(100%,41rem)] text-white"
        />
      </div>
      <UContainer class="grid items-end gap-4 pb-9 pt-3 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-14">
        <h1 class="text-balance text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Guten Tag, liebe Eltern, Kinder und Jugendliche!
        </h1>
        <div>
          <p class="mb-5 max-w-xl text-lg">
            Wir begleiten Ihre Kinder beim Heranwachsen, von der ersten Vorsorge bis ins Jugendalter.
          </p>
          <UButton
            to="/termine"
            class="rounded-sm px-6 py-3 text-lg font-bold"
          >
            Termine & Kontakt
          </UButton>
        </div>
      </UContainer>
    </section>

    <PraxisAnliegen />

    <!-- Aktuelle Informationen -->
    <section
      v-if="neuigkeiten?.length"
      id="aktuelles"
      class="py-12 md:py-14"
      aria-labelledby="aktuelles-titel"
    >
      <UContainer class="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2
          id="aktuelles-titel"
          class="text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Aktuelle Informationen
        </h2>
        <div class="space-y-10">
          <NeuigkeitCard
            v-for="(item, index) in neuigkeiten"
            :id="ankerId(index)"
            :key="item.id"
            :item="item"
          />
        </div>
      </UContainer>
    </section>

    <!-- Ärztin und Arzt. Platzhalter: Einzelporträts, bis es ein gemeinsames Foto gibt -->
    <section
      class="grid bg-secondary lg:grid-cols-[1.2fr_1fr]"
      aria-labelledby="aerzte-titel"
    >
      <div class="grid grid-cols-2">
        <img
          src="/team/doctors/diepold.webp"
          alt="Dr. Katharina Diepold"
          width="334"
          height="500"
          loading="lazy"
          class="aspect-[1/1.1] size-full object-cover"
        >
        <img
          src="/team/doctors/holstein.webp"
          alt="Thomas Holstein-Diepold"
          width="334"
          height="500"
          loading="lazy"
          class="aspect-[1/1.1] size-full object-cover"
        >
      </div>
      <div class="self-center px-4 py-9 sm:px-6 lg:px-14">
        <h2
          id="aerzte-titel"
          class="text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Dr. Katharina Diepold und Thomas Holstein-Diepold
        </h2>
        <p class="my-4 max-w-lg text-lg">
          Lernen Sie Frau Dr. Diepold, Herrn Holstein-Diepold und unser Praxisteam kennen.
        </p>
        <NuxtLink
          to="/ueber-uns"
          class="text-lg font-bold underline decoration-2 underline-offset-4"
        >
          Über uns
        </NuxtLink>
      </div>
    </section>

    <!-- Praxis App: Überblick, ausführlich unter /termine#app -->
    <section
      class="py-12 md:py-14"
      aria-labelledby="app-titel"
    >
      <UContainer class="grid gap-9 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="app-titel"
            class="text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
          >
            Schreiben Sie uns über die Praxis App
          </h2>
          <p class="mb-7 mt-4 max-w-xl text-lg">
            Mit „Meine pädiatrische Praxis“ erreichen Sie uns sicher und datenschutzkonform im Chat. Wir antworten je
            nach Dringlichkeit, spätestens nach 2–3 Werktagen.
          </p>
          <PraxisAppStores />
          <NuxtLink
            to="/termine#app"
            class="mt-7 inline-block text-lg font-bold underline decoration-2 underline-offset-4"
          >
            Mehr zur Praxis App
          </NuxtLink>
        </div>
        <div>
          <h3 class="mb-3 text-xl font-bold md:text-[1.375rem]">
            Das können Sie im Chat anfragen
          </h3>
          <ul>
            <li
              v-for="thema in PRAXIS_APP_THEMEN"
              :key="thema"
              class="border-t border-primary py-3 text-base"
            >
              {{ thema }}
            </li>
          </ul>
        </div>
      </UContainer>
    </section>
  </div>
</template>
