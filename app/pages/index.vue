<script setup lang="ts">
definePageMeta({
  title: 'Startseite',
})

useSeoMeta({
  title: 'Holstein-Diepold & Dr. Diepold – Kinderarztpraxis Northeim',
  titleTemplate: '%s',
  description: 'Kinder- und Jugendarztpraxis Holstein-Diepold & Dr. Diepold in Northeim: Vorsorgen, Impfungen, Akutsprechstunde, Neuropädiatrie, Allergologie und Osteopathie.',
})

const appLinks = {
  playStoreUrl: 'https://cux.link/playstore',
  appStoreUrl: 'https://cux.link/appstore',
} as const

// Sichtbarkeitsfenster wird zur Build-Zeit (Prerender) mit dem aktuellen Datum
// ausgewertet – ein täglicher Rebuild lässt Einträge am Stichtag auf-/abtauchen.
const { data: neuigkeiten } = await useAsyncData('aktuelles-latest', async () => {
  const alle = await queryCollection('aktuelles').order('datum', 'DESC').all()
  const heute = heuteIso()
  return alle.filter(n => istSichtbar(n.anzeigenAb, n.anzeigenBis, heute))
})

// Rote Einträge sind dringend (z. B. Schließzeiten) und stehen zusätzlich ganz oben.
const dringend = computed(() => neuigkeiten.value?.filter(n => n.farbe === 'rot') ?? [])
</script>

<template>
  <div>
    <!-- Dringende Hinweise, z. B. Schließzeiten -->
    <div
      v-if="dringend.length"
      class="bg-secondary py-2.5 text-highlighted"
    >
      <UContainer class="flex flex-wrap gap-x-6 gap-y-1">
        <a
          v-for="eintrag in dringend"
          :key="eintrag.id"
          href="#aktuelles"
          class="font-medium underline underline-offset-4 hover:decoration-2"
        >{{ eintrag.title.trim() }}</a>
      </UContainer>
    </div>

    <!-- Hero: Empfangsfoto, unten durch die Wellenlinien der Glastür begrenzt -->
    <section>
      <div class="relative h-75 overflow-hidden lg:h-[clamp(22rem,32.6vw,44rem)]">
        <img
          src="/hero-empfang.webp"
          alt="Empfangsbereich unserer Kinder- und Jugendarztpraxis"
          width="2000"
          height="724"
          fetchpriority="high"
          class="size-full object-cover object-[27%_50%] lg:object-[50%_62%]"
        >
        <PraxisWellen
          flaeche
          logo
          class="absolute inset-x-0 -bottom-px h-62 text-white lg:aspect-[1440/440] lg:h-auto"
        />
      </div>
      <UContainer class="grid items-end gap-4 pb-9 pt-3 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-14">
        <h1 class="text-balance text-4xl font-extrabold leading-[1.04] tracking-[-0.01em] text-highlighted lg:text-6xl">
          Guten Tag, liebe Eltern, Kinder und Jugendliche!
        </h1>
        <div>
          <p class="mb-5 max-w-xl text-lg">
            Wir begleiten Ihre Kinder beim Heranwachsen, von der ersten Vorsorge bis ins Jugendalter.
          </p>
          <UButton
            to="/termine"
            class="rounded-sm px-8 py-4 text-2xl font-bold"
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
      class="py-12 md:py-18"
      aria-labelledby="aktuelles-titel"
    >
      <UContainer class="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2
          id="aktuelles-titel"
          class="text-balance text-3xl font-extrabold leading-tight text-highlighted md:text-[2.625rem]"
        >
          Aktuelle Informationen
        </h2>
        <div class="space-y-12">
          <NeuigkeitCard
            v-for="item in neuigkeiten"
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
          class="text-balance text-3xl font-extrabold leading-tight text-highlighted md:text-[2.625rem]"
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

    <!-- Praxis App: Kurzfassung, ausführlich unter /termine#app -->
    <section
      class="py-12 md:py-18"
      aria-labelledby="app-titel"
    >
      <UContainer class="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="app-titel"
            class="text-balance text-3xl font-extrabold leading-tight text-highlighted md:text-[2.625rem]"
          >
            Schreiben Sie uns über die Praxis App
          </h2>
          <p class="mt-4 max-w-xl text-lg">
            Für Fragen, Rezepte und Überweisungen nutzen Sie bitte „Meine pädiatrische Praxis“. Wir antworten je nach
            Dringlichkeit, spätestens nach 2–3 Werktagen.
          </p>
        </div>
        <div>
          <p class="mb-3 font-bold">
            App herunterladen
          </p>
          <div class="flex flex-wrap gap-3">
            <UButton
              :to="appLinks.appStoreUrl"
              target="_blank"
              variant="outline"
              icon="i-simple-icons-appstore"
              class="rounded-sm font-bold"
            >
              App Store
            </UButton>
            <UButton
              :to="appLinks.playStoreUrl"
              target="_blank"
              variant="outline"
              icon="i-simple-icons-googleplay"
              class="rounded-sm font-bold"
            >
              Google Play
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
