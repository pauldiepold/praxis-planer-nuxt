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

const aerzte = [
  {
    id: 'diepold',
    bild: '/team/doctors/diepold.webp',
    name: 'Dr. Katharina Diepold',
    beruf: 'Kinder- und Jugendärztin mit Schwerpunkt Neuropädiatrie',
    zusatzbezeichnungen: ['Neuropädiatrie', 'Palliativmedizin'],
    engagement: [
      'Ärztliche Betreuung des Kinderhospizes „Sternenlichter“ in Göttingen',
      'Mitglied der IPPNW seit 1992',
      'Konzertmeisterin und im Vorstand im Orchester der deutschen Kinderärzte',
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

    <!-- 1. Ärztin und Arzt, die Werdegänge stehen am Ende der Seite -->
    <section
      class="bg-primary py-12 text-white md:py-14"
      aria-label="Ärztin und Arzt"
    >
      <UContainer>
        <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            v-for="person in aerzte"
            :id="person.id"
            :key="person.id"
            class="grid grid-cols-[8rem_1fr] content-start items-start gap-x-5 gap-y-6 sm:grid-cols-[13rem_1fr] sm:gap-x-8"
          >
            <img
              :src="person.bild"
              :alt="person.name"
              width="334"
              height="500"
              class="aspect-[1/1.2] w-full object-cover sm:row-span-2"
            >
            <div>
              <h2 class="text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]">
                {{ person.name }}
              </h2>
              <p class="mt-2 text-lg leading-snug">
                {{ person.beruf }}
              </p>
            </div>
            <div class="col-span-2 space-y-5 text-base sm:col-span-1 sm:col-start-2">
              <div
                v-for="liste in [
                  { titel: 'Zusatzbezeichnungen', punkte: person.zusatzbezeichnungen },
                  { titel: 'Engagement', punkte: person.engagement },
                ]"
                :key="liste.titel"
              >
                <h3 class="mb-1.5 text-lg font-bold leading-tight">
                  {{ liste.titel }}
                </h3>
                <ul class="space-y-1.5">
                  <li
                    v-for="punkt in liste.punkte"
                    :key="punkt"
                  >
                    {{ punkt }}
                  </li>
                </ul>
              </div>
              <a
                :href="`#werdegang-${person.id}`"
                :aria-label="`Zum Werdegang von ${person.name}`"
                class="inline-block font-bold underline decoration-2 underline-offset-4"
              >Zum Werdegang</a>
            </div>
          </div>
        </div>
        <p class="mt-12 border-t border-secondary pt-5 text-lg">
          Wir sind seit 2002 verheiratet, haben zwei erwachsene Kinder und leben in Göttingen.
        </p>
      </UContainer>
    </section>

    <!-- 2. Team -->
    <section
      id="team"
      class="py-12 md:py-14"
      aria-labelledby="team-titel"
    >
      <UContainer>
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

    <!-- 4. Werdegänge -->
    <section
      id="werdegang"
      class="py-12 md:py-14"
      aria-labelledby="werdegang-titel"
    >
      <UContainer>
        <h2
          id="werdegang-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Werdegang
        </h2>
        <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            v-for="person in aerzte"
            :id="`werdegang-${person.id}`"
            :key="person.id"
          >
            <h3 class="mb-4 text-xl font-bold leading-tight md:text-[1.375rem]">
              {{ person.name }}
            </h3>
            <dl class="text-base">
              <div
                v-for="station in person.werdegang"
                :key="station.zeit"
                class="grid grid-cols-[5.5rem_1fr] gap-x-4 border-t border-primary py-3 sm:grid-cols-[8rem_1fr]"
              >
                <dt class="font-bold">
                  {{ station.zeit }}
                </dt>
                <dd>{{ station.text }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
