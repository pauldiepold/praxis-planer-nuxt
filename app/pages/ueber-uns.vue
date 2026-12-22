<script setup lang="ts">
definePageMeta({
  title: 'Über uns',
})

useSeoMeta({
  title: 'Über uns',
  description: 'Lernen Sie unser Praxisteam kennen: Thomas Holstein-Diepold und Dr. med. Katharina Diepold mit ihrem Team.',
})

useBreadcrumbSchema([
  { name: 'Über uns', item: '/ueber-uns' },
])

// `dunkel`: Abschnitt auf Dunkelblau statt auf Gelb
const aerzte = [
  {
    id: 'diepold',
    dunkel: true,
    bild: '/team/doctors/diepold.webp',
    name: 'Dr. Katharina Diepold',
    beruf: 'Kinder- und Jugendärztin mit Schwerpunkt Neuropädiatrie',
    zusatzbezeichnungen: ['Neuropädiatrie', 'Palliativmedizin'],
    engagement: [
      'Ärztliche Betreuung des Kinderhospizes „Sternenlichter“ in Göttingen',
      'Mitglied der IPPNW seit 1992',
      'Geigerin und im Vorstand im Orchester der deutschen Kinderärzte',
    ],
    werdegang: [
      { zeit: '1968', text: 'Geboren in Göttingen' },
      { zeit: '1986–1992', text: 'Studium der Biochemie in den USA' },
      { zeit: '1992–1998', text: 'Studium der Medizin in Berlin. Famulaturen u. a. in New York und Mwanza (Tansania), Praktisches Jahr in Chicago, New York und Berlin' },
      { zeit: '1999–2000', text: 'Wissenschaftliche Mitarbeiterin im Forschungslabor der Kinderklinik Halle/Saale' },
      { zeit: '2000–2006', text: 'Facharztausbildung und Fachärztin an der Universitätsmedizin Göttingen' },
      { zeit: '2006–2021', text: 'Oberärztin in der Neuropädiatrie am Klinikum Kassel' },
      { zeit: 'seit 2020', text: 'Berufsausübungsgemeinschaft mit meinem Mann Thomas Holstein-Diepold (ab Dezember)' },
    ],
  },
  {
    id: 'holstein',
    dunkel: false,
    bild: '/team/doctors/holstein.webp',
    name: 'Thomas Holstein-Diepold',
    beruf: 'Kinder- und Jugendarzt',
    zusatzbezeichnungen: ['Manuelle und Osteopathische Säuglings- und Kinderbehandlung'],
    engagement: ['Mitglied der IPPNW seit 1992'],
    werdegang: [
      { zeit: '1968', text: 'Geboren in Berlin-Hohenschönhausen, aufgewachsen in der DDR' },
      { zeit: '1984–1989', text: 'Tätigkeit in diakonischen Einrichtungen' },
      { zeit: '1985–1987', text: 'Hochschulreife an der Volkshochschule Berlin-Pankow' },
      { zeit: '1990–1997', text: 'Studium der Medizin in Köln und Berlin. Famulaturen u. a. in Zagreb und Mwanza (Tansania), Praktisches Jahr in Chicago und New York' },
      { zeit: '1998–2006', text: 'Facharztausbildung an den Universitätskliniken Halle/Saale und Göttingen' },
      { zeit: '2001', text: 'Forschungsaufenthalt in Ghana' },
      { zeit: 'seit 2007', text: 'Eigene Praxis in Northeim' },
      { zeit: '2025', text: 'Zertifikat der DGMSM zur Manuellen und Osteopathischen Säuglings- und Kinderbehandlung' },
    ],
  },
] as const

type Teammitglied = {
  name: string
  rolle: string
  /** Hochformat 2:3 in public/team/staff/. Ohne Bild erscheint das Praxis-Logo. */
  bild?: string
  /** Bildausschnitt, falls die Person nicht in der Mitte steht */
  ausschnitt?: string
}

const team: Teammitglied[] = [
  { name: 'Regine Feil', rolle: 'MFA', bild: '/team/staff/01-feil.webp' },
  { name: 'Kerstin Voigt', rolle: 'MFA', bild: '/team/staff/02-voigt.webp' },
  { name: 'Elena Lorenz', rolle: 'MFA', bild: '/team/staff/03-lorenz.webp' },
  { name: 'Zeynep Boga', rolle: 'MFA', bild: '/team/staff/04-boga.webp' },
  { name: 'Marina Gottfried', rolle: 'MFA', bild: '/team/staff/05-gottfried.webp' },
  { name: 'Pauline Mönkemeyer', rolle: 'MFA', bild: '/team/staff/06-moenkemeyer-2.webp' },
  { name: 'Malak El Batal', rolle: 'Auszubildende', bild: '/team/staff/07-batal.webp' },
  { name: 'Tanja Preußner', rolle: 'Mitarbeiterin' },
  { name: 'Peter Reese', rolle: 'Freier Mitarbeiter', bild: '/team/staff/09-reese.jpg', ausschnitt: '85% 50%' },
]
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Über uns
        </h1>
        <p class="max-w-xl text-lg">
          Lernen Sie unser Ärzteteam und die Mitarbeiterinnen unserer Praxis kennen. Wir freuen uns darauf, Sie und
          Ihre Familie zu betreuen.
        </p>
      </UContainer>
    </section>

    <!-- 1. Ärztin und Arzt, je ein eigener Abschnitt -->
    <section
      v-for="person in aerzte"
      :id="person.id"
      :key="person.id"
      class="py-12 md:py-14"
      :class="person.dunkel ? 'bg-primary text-white' : 'bg-secondary'"
      :aria-labelledby="`${person.id}-titel`"
    >
      <UContainer class="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div class="grid grid-cols-[8rem_1fr] items-start gap-5 sm:grid-cols-[13rem_1fr] sm:gap-8 lg:block">
          <img
            :src="person.bild"
            :alt="person.name"
            width="334"
            height="500"
            class="aspect-[1/1.2] w-full max-w-[21rem] object-cover"
          >
          <div class="lg:mt-6">
            <h2
              :id="`${person.id}-titel`"
              class="text-[1.625rem] font-bold leading-tight md:text-[2rem]"
              :class="person.dunkel ? 'text-secondary' : 'text-highlighted'"
            >
              {{ person.name }}
            </h2>
            <p class="mt-2 text-lg leading-snug">
              {{ person.beruf }}
            </p>
          </div>
        </div>

        <div>
          <div class="grid gap-8 sm:grid-cols-2 sm:gap-12">
            <div
              v-for="liste in [
                { titel: 'Zusatzbezeichnungen', punkte: person.zusatzbezeichnungen },
                { titel: 'Engagement', punkte: person.engagement },
              ]"
              :key="liste.titel"
            >
              <h3 class="mb-2 text-xl font-bold leading-tight md:text-[1.375rem]">
                {{ liste.titel }}
              </h3>
              <ul class="space-y-1.5 text-base">
                <li
                  v-for="punkt in liste.punkte"
                  :key="punkt"
                >
                  {{ punkt }}
                </li>
              </ul>
            </div>
          </div>

          <h3 class="mb-4 mt-10 text-xl font-bold leading-tight md:text-[1.375rem]">
            Werdegang
          </h3>
          <dl class="text-base">
            <div
              v-for="station in person.werdegang"
              :key="station.zeit"
              class="grid grid-cols-[5.5rem_1fr] gap-x-4 border-t py-3 sm:grid-cols-[8rem_1fr]"
              :class="person.dunkel ? 'border-secondary' : 'border-primary'"
            >
              <dt class="font-bold">
                {{ station.zeit }}
              </dt>
              <dd class="max-w-[40em]">
                {{ station.text }}
              </dd>
            </div>
          </dl>
        </div>
      </UContainer>
    </section>

    <!-- 2. Team -->
    <section
      id="team"
      class="py-12 md:py-14"
      aria-labelledby="team-titel"
    >
      <UContainer>
        <p class="mb-12 max-w-[40em] text-lg md:mb-14">
          Wir, Dr. Katharina Diepold und Thomas Holstein-Diepold, sind seit 2002 verheiratet, haben zwei erwachsene
          Kinder und leben in Göttingen.
        </p>
        <h2
          id="team-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Unser Team
        </h2>
        <ul class="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          <li
            v-for="mitglied in team"
            :key="mitglied.name"
          >
            <img
              v-if="mitglied.bild"
              :src="mitglied.bild"
              :alt="mitglied.name"
              width="234"
              height="350"
              loading="lazy"
              class="aspect-[1/1.2] w-full object-cover"
              :style="{ objectPosition: mitglied.ausschnitt ?? '50% 20%' }"
            >
            <div
              v-else
              class="flex aspect-[1/1.2] w-full items-center justify-center bg-primary text-secondary"
              aria-hidden="true"
            >
              <UIcon
                name="i-praxis-logo"
                class="size-1/2"
              />
            </div>
            <h3 class="mt-3 text-lg font-bold leading-tight">
              {{ mitglied.name }}
            </h3>
            <p class="text-base">
              {{ mitglied.rolle }}
            </p>
          </li>
        </ul>
      </UContainer>
    </section>

    <!-- 3. Praxisräume. Bisher nur das Empfangsfoto, weitere Fotos folgen -->
    <section
      id="praxis"
      class="grid bg-secondary lg:grid-cols-[1.2fr_1fr]"
      aria-labelledby="praxis-titel"
    >
      <img
        src="/hero-empfang-higher.webp"
        alt="Empfangsbereich unserer Kinder- und Jugendarztpraxis"
        loading="lazy"
        class="aspect-[3/2] size-full object-cover"
      >
      <div class="self-center px-4 py-9 sm:px-6 lg:px-14">
        <h2
          id="praxis-titel"
          class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Unsere Praxis
        </h2>
        <p class="mb-5 mt-4 max-w-lg text-lg">
          Sie finden uns im Albert-Schweitzer-Weg 7 in Northeim. Der Zugang und alle Behandlungszimmer sind
          barrierefrei.
        </p>
        <UButton
          to="/termine"
          class="rounded-sm px-6 py-3 text-lg font-bold"
        >
          Termine & Kontakt
        </UButton>
      </div>
    </section>
  </div>
</template>
