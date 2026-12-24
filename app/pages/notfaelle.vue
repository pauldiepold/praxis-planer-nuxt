<script setup lang="ts">
definePageMeta({
  title: 'Notfälle',
})

useSeoMeta({
  title: 'Notfälle – Außerhalb der Sprechzeiten',
  description: 'Notfallnummern, ärztlicher Bereitschaftsdienst und nächstgelegene Kinderkliniken — was bei Notfällen außerhalb unserer Sprechzeiten zu tun ist.',
})

useBreadcrumbSchema([
  { name: 'Notfälle', item: '/notfaelle' },
])

// Reihenfolge der Abschnitte ist gewollt: erst die Notrufnummern, dann Bereitschaftsdienst und Kliniken.

const weitereGiftnotrufe = [
  { stadt: 'Berlin', nummer: '030 19240', tel: 'tel:+493019240' },
  { stadt: 'Erfurt', nummer: '0361 730730', tel: 'tel:+49361730730' },
  { stadt: 'Freiburg', nummer: '0761 19240', tel: 'tel:+4976119240' },
] as const

const praxiszeiten = SPRECHZEITEN.map(eintrag => `${eintrag.kurz} ${eintrag.zeit}`).join('; ')

// Zeiten des Bereitschaftsdienstes, nicht der Praxis
const sprechzeiten = [
  { tag: 'Mittwoch', zeit: '16:00 – 21:00 Uhr' },
  { tag: 'Freitag', zeit: '16:00 – 21:00 Uhr' },
  { tag: 'Samstag, Sonntag und Feiertag', zeit: '10:00 – 20:00 Uhr' },
] as const

const kliniken = [
  {
    name: 'Universitätsmedizin Göttingen (UMG)',
    strasse: 'Robert-Koch-Straße 40, Osteingang, 1. Stock',
    ort: '37075 Göttingen',
    telefon: [
      { nummer: '0551 39-66210', tel: 'tel:+495513966210' },
      { nummer: '0551 39-66240', tel: 'tel:+495513966240' },
    ],
    karte: 'https://maps.google.com/?q=Robert-Koch-Straße+40,+37075+Göttingen',
    website: 'https://kinderklinik.umg.eu/',
  },
  {
    name: 'St. Bernward Krankenhaus Hildesheim',
    strasse: 'Treibestraße 9',
    ort: '31134 Hildesheim',
    telefon: [{ nummer: '05121 90-1293', tel: 'tel:+495121901293' }],
    karte: 'https://maps.google.com/?q=Treibestraße+9,+31134+Hildesheim',
    website: 'https://bernward-khs.de/klinik-fuer-kinder-und-jugendmedizin/',
  },
  {
    name: 'Helios Klinikum Hildesheim',
    strasse: 'Senator-Braun-Allee 33',
    ort: '31135 Hildesheim',
    telefon: [{ nummer: '05121 894-3501', tel: 'tel:+4951218943501' }],
    karte: 'https://maps.google.com/?q=Senator-Braun-Allee+33,+31135+Hildesheim',
    website: 'https://www.helios-gesundheit.de/kliniken/hildesheim/unser-angebot/unsere-fachbereiche-und-zentren/kinderzentrum/',
  },
  {
    name: 'Kinderklinik Heiligenstadt',
    strasse: 'Windische Gasse 112',
    ort: '37308 Heilbad Heiligenstadt',
    telefon: [{ nummer: '03606 76-2210', tel: 'tel:+493606762210' }],
    karte: 'https://maps.google.com/?q=Windische+Gasse+112,+37308+Heilbad+Heiligenstadt',
    website: 'https://www.eichsfeld-klinikum.de/klinik-kompetenz/kinder-und-jugendmedizin',
  },
] as const
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Notfälle
        </h1>
        <p class="max-w-xl text-lg">
          Hier finden Sie Hilfe außerhalb unserer Sprechzeiten ({{ praxiszeiten }}). Während der Sprechzeiten kommen Sie bitte nach Anmeldung
          in unsere <NuxtLink
            to="/termine#akut"
            class="underline underline-offset-4 hover:decoration-2"
          >Akutsprechstunde</NuxtLink>.
        </p>
      </UContainer>
    </section>

    <!-- 1. Notrufnummern -->
    <section
      id="notfaelle"
      class="bg-primary py-12 text-white md:py-14"
      aria-labelledby="notruf-titel"
    >
      <UContainer>
        <h2
          id="notruf-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-secondary md:mb-9 md:text-[2rem]"
        >
          Hier rufen Sie an
        </h2>
        <div class="grid gap-9 text-base md:grid-cols-3 md:gap-10 lg:gap-16">
          <div class="border-t border-secondary pt-4 md:pt-5">
            <h3 class="text-xl font-bold leading-tight md:text-[1.375rem]">
              Lebensgefahr
            </h3>
            <a
              href="tel:112"
              class="my-3 inline-block whitespace-nowrap text-[2rem] font-bold leading-tight text-secondary underline-offset-4 hover:underline lg:text-[2.5rem]"
            >112</a>
            <p>Notruf bei lebensgefährlichen Erkrankungen und Verletzungen.</p>
          </div>
          <div class="border-t border-secondary pt-4 md:pt-5">
            <h3 class="text-xl font-bold leading-tight md:text-[1.375rem]">
              Vergiftung
            </h3>
            <a
              href="tel:+4955119240"
              class="my-3 inline-block whitespace-nowrap text-[2rem] font-bold leading-tight text-secondary underline-offset-4 hover:underline lg:text-[2.5rem]"
            >0551 19240</a>
            <p>Giftnotruf Nord in Göttingen. Alternativ hilft auch die&nbsp;112.</p>
            <p class="mt-4">
              Weitere Giftnotrufe:
            </p>
            <ul class="mt-1.5 space-y-1.5">
              <li
                v-for="giftnotruf in weitereGiftnotrufe"
                :key="giftnotruf.stadt"
              >
                {{ giftnotruf.stadt }}
                <a
                  :href="giftnotruf.tel"
                  class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
                >{{ giftnotruf.nummer }}</a>
              </li>
            </ul>
          </div>
          <div class="border-t border-secondary pt-4 md:pt-5">
            <h3 class="text-xl font-bold leading-tight md:text-[1.375rem]">
              Dringend, aber nicht lebensgefährlich
            </h3>
            <a
              href="tel:116117"
              class="my-3 inline-block whitespace-nowrap text-[2rem] font-bold leading-tight text-secondary underline-offset-4 hover:underline lg:text-[2.5rem]"
            >116 117</a>
            <p>Ärztlicher Bereitschaftsdienst, wenn unsere Praxis geschlossen ist.</p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- 2. Kinderärztlicher Bereitschaftsdienst -->
    <section
      id="bereitschaftsdienst"
      class="bg-secondary py-12 md:py-14"
      aria-labelledby="bereitschaftsdienst-titel"
    >
      <UContainer class="grid gap-9 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="bereitschaftsdienst-titel"
            class="text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
          >
            Kinderärztlicher Bereitschaftsdienst in Göttingen
          </h2>
          <p class="mt-4 max-w-xl text-lg">
            In den Räumen der Kinderklinik Göttingen.
            <strong>Bitte kommen Sie ohne Voranmeldung</strong>, zu den Sprechzeiten ist immer jemand da.
          </p>
          <p class="mt-5 text-base">
            Robert-Koch-Straße 40, Osteingang, 1. Stock<br>
            37075 Göttingen
          </p>
          <a
            href="https://maps.google.com/?q=Robert-Koch-Straße+40,+37075+Göttingen"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-3 inline-block font-bold underline decoration-2 underline-offset-4"
          >In Google Maps öffnen</a>
        </div>
        <div class="text-base">
          <h3 class="mb-3 text-xl font-bold md:text-[1.375rem]">
            Sprechzeiten
          </h3>
          <dl class="border-b border-primary">
            <div
              v-for="eintrag in sprechzeiten"
              :key="eintrag.tag"
              class="flex flex-wrap justify-between gap-x-6 border-t border-primary py-3"
            >
              <dt>{{ eintrag.tag }}</dt>
              <dd class="whitespace-nowrap font-bold">
                {{ eintrag.zeit }}
              </dd>
            </div>
          </dl>
          <p class="mt-4">
            Telefon des Bereitschaftsdienstes, nur während seiner Sprechzeiten:
            <a
              href="tel:+4955170709245"
              class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
            >0551 70709 245</a>
          </p>
          <p class="mt-2">
            Außerhalb dieser Zeiten behandeln die Kinderkliniken Notfälle.
          </p>
        </div>
      </UContainer>
    </section>

    <!-- 3. Kinderkliniken -->
    <section
      id="kliniken"
      class="py-12 md:py-14"
      aria-labelledby="kliniken-titel"
    >
      <UContainer>
        <h2
          id="kliniken-titel"
          class="mb-7 text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Kinderkliniken in der Nähe
        </h2>
        <div
          v-for="klinik in kliniken"
          :key="klinik.name"
          class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base last:pb-0 lg:grid-cols-[1fr_2fr]"
        >
          <h3 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            {{ klinik.name }}
          </h3>
          <div class="grid gap-x-10 gap-y-3 sm:grid-cols-2">
            <div>
              <p>
                {{ klinik.strasse }}<br>
                {{ klinik.ort }}
              </p>
              <p class="mt-2 flex gap-x-6">
                <a
                  :href="klinik.karte"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`Karte: ${klinik.name}`"
                  class="underline underline-offset-4 hover:decoration-2"
                >Karte</a>
                <a
                  :href="klinik.website"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="`Website: ${klinik.name}`"
                  class="underline underline-offset-4 hover:decoration-2"
                >Website</a>
              </p>
            </div>
            <ul class="space-y-1.5">
              <li
                v-for="anschluss in klinik.telefon"
                :key="anschluss.tel"
              >
                Telefon
                <a
                  :href="anschluss.tel"
                  class="whitespace-nowrap font-bold underline underline-offset-4 hover:decoration-2"
                >{{ anschluss.nummer }}</a>
              </li>
            </ul>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
