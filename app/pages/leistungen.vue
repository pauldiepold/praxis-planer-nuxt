<script setup lang="ts">
definePageMeta({
  title: 'Leistungen',
})

useSeoMeta({
  title: 'Leistungen',
  description: 'Unser Leistungsspektrum: U-Untersuchungen, Impfungen, Akut- und Vorsorgesprechstunde, Allergologie, Neuropädiatrie, Osteopathie.',
})

useBreadcrumbSchema([
  { name: 'Leistungen', item: '/leistungen' },
])

// Reihenfolge der Abschnitte ist gewollt: zuerst, was alle Eltern betrifft (Vorsorge, Impfungen),
// dann die Leistungen, die an eine Person gebunden sind, dann Untersuchungen und Betreuung.

const vorsorgen = [
  { titel: 'U2 bis U9 und J1', text: 'Wir führen sämtliche Vorsorgeuntersuchungen durch.' },
  { titel: 'U10, U11 und J2', text: 'Diese Zusatzvorsorgen sind je nach Vertrag Ihrer Krankenkasse möglich.' },
  { titel: 'Privatversicherte', text: 'Grundsätzlich ist jedes Jahr eine Vorsorgeuntersuchung möglich. Fragen Sie ggf. Ihre Krankenversicherung.' },
] as const

const impfungen = [
  { titel: 'Schutzimpfungen', text: 'Wir impfen nach den Empfehlungen der STIKO.' },
  { titel: 'Reiseimpfungen', text: 'Den Bedarf ermitteln wir individuell.' },
] as const

const aerztlich = [
  {
    titel: 'Neuropädiatrie',
    person: 'Dr. Katharina Diepold',
    bild: '/team/doctors/diepold.webp',
    text: 'Betreuung, Diagnostik und Therapie bei neuropädiatrischen Krankheitsbildern. Ein EEG ist bei uns nicht möglich.',
  },
  {
    titel: 'Osteopathie',
    person: 'Thomas Holstein-Diepold',
    bild: '/team/doctors/holstein.webp',
    text: 'Manuelle und osteopathische Behandlung von Säuglingen und Kindern.',
  },
] as const

const untersuchungen = [
  {
    titel: 'Allergien',
    punkte: [
      'Allergietests mit Pricktest, Provokation und Blutdiagnostik',
      'Desensibilisierung subkutan (Spritze) und sublingual (unter der Zunge), z. B. bei Hausstaub-, Gräser- und Pollenallergie',
      'Fortführung der Desensibilisierung bei Insektengiftallergie',
    ],
  },
  {
    titel: 'Ultraschall',
    punkte: [
      'Säuglingshüften',
      'Schädel bei Säuglingen (durch die offene Fontanelle)',
      'Nieren und ableitende Harnwege oder gesamter Bauchraum',
      'Schilddrüse, Muskulatur und Gelenke',
    ],
  },
  {
    titel: 'Labor',
    punkte: [
      'Allgemeine Laboruntersuchungen, z. B. auf Zöliakie oder Anämie',
      'Urinstreifentest und Urinmikroskopie',
      'CRP-Schnelltest',
      'Streptokokken-A-Schnelltest (Scharlach)',
      'Blutsenkungsgeschwindigkeit und Blutzucker',
    ],
  },
  {
    titel: 'Lunge',
    punkte: [
      'Lungenfunktion mit Fluss-Volumen-Kurve, in Einzelfällen unter Belastung',
      'Sauerstoffsättigung im Blut',
    ],
  },
  {
    titel: 'Hören und Sehen',
    punkte: [
      'Hörtest und Trommelfelltest (Audio- und Tympanometrie)',
      'Umfassender Sehtest ab dem 6. Lebensmonat (Amblyopiescreening). Er zeigt schnell und zuverlässig, ob eine Augenarztuntersuchung nötig ist, auch bei kleinen und unkooperativen Kindern.',
    ],
  },
  {
    titel: 'Chronische Erkrankungen',
    punkte: [
      'Betreuung z. B. bei Entwicklungsstörungen, Asthma und Allergien sowie von Frühgeborenen mit kompliziertem Krankheitsverlauf',
      'Teilnahme am Disease-Management-Programm (DMP)',
    ],
  },
  {
    titel: 'Sport',
    punkte: ['Sporteignungsuntersuchungen'],
  },
  {
    titel: 'Geburtsklinik',
    punkte: ['Betreuung der Wochenstation und des Kreißsaals im Helios Albert-Schweitzer-Krankenhaus Northeim'],
  },
] as const
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Leistungen
        </h1>
        <p class="max-w-xl text-lg">
          Wir bieten die üblichen Leistungen einer Kinder- und Jugendarztpraxis und einige Sonderleistungen.
        </p>
      </UContainer>
    </section>

    <!-- 1. Vorsorge und Impfungen -->
    <section class="bg-primary py-12 text-white md:py-14">
      <UContainer class="grid gap-12 md:grid-cols-2 md:gap-16">
        <div
          v-for="gruppe in [
            { id: 'vorsorge', titel: 'Vorsorge', eintraege: vorsorgen },
            { id: 'impfungen', titel: 'Impfungen', eintraege: impfungen },
          ]"
          :id="gruppe.id"
          :key="gruppe.id"
        >
          <h2 class="mb-7 text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]">
            {{ gruppe.titel }}
          </h2>
          <dl>
            <div
              v-for="eintrag in gruppe.eintraege"
              :key="eintrag.titel"
              class="border-t border-secondary py-4 md:py-5"
            >
              <dt class="text-xl font-bold leading-tight md:text-[1.375rem]">
                {{ eintrag.titel }}
              </dt>
              <dd class="mt-1 text-base">
                {{ eintrag.text }}
              </dd>
            </div>
          </dl>
        </div>
      </UContainer>
    </section>

    <!-- 2. Leistungen, die an eine Person gebunden sind -->
    <section class="bg-secondary py-12 md:py-14">
      <UContainer class="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          v-for="leistung in aerztlich"
          :key="leistung.titel"
          class="grid grid-cols-[6.5rem_1fr] items-start gap-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
        >
          <img
            :src="leistung.bild"
            :alt="leistung.person"
            width="334"
            height="500"
            loading="lazy"
            class="aspect-[1/1.2] w-full object-cover"
          >
          <div>
            <h2 class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]">
              {{ leistung.titel }}
            </h2>
            <p class="mt-1 text-lg font-bold">
              {{ leistung.person }}
            </p>
            <p class="mt-3 text-base">
              {{ leistung.text }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- 3. Untersuchungen und Betreuung -->
    <section
      class="py-12 md:py-14"
      aria-labelledby="untersuchungen-titel"
    >
      <UContainer>
        <h2
          id="untersuchungen-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Untersuchungen und Betreuung
        </h2>
        <dl>
          <div
            v-for="gruppe in untersuchungen"
            :key="gruppe.titel"
            class="grid gap-x-16 gap-y-2 border-t border-primary py-5 lg:grid-cols-[1fr_2fr]"
          >
            <dt class="text-xl font-bold leading-tight md:text-[1.375rem]">
              {{ gruppe.titel }}
            </dt>
            <dd>
              <ul class="max-w-[40em] space-y-1.5 text-base">
                <li
                  v-for="punkt in gruppe.punkte"
                  :key="punkt"
                >
                  {{ punkt }}
                </li>
              </ul>
            </dd>
          </div>
        </dl>

        <div class="grid gap-x-16 gap-y-2 border-t border-primary pt-10 lg:grid-cols-[1fr_2fr]">
          <h2 class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]">
            Noch Fragen?
          </h2>
          <div>
            <p class="mb-5 max-w-xl text-lg">
              Sprechen Sie uns gerne an, wenn Sie mehr über unsere Leistungen wissen möchten.
            </p>
            <UButton
              to="/termine"
              class="rounded-sm px-6 py-3 text-lg font-bold"
            >
              Termine & Kontakt
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
