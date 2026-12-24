<script setup lang="ts">
import { DOCTOLIB_URL } from '~/utils/doctolib'

definePageMeta({
  title: 'Termine & Kontakt',
})

useSeoMeta({
  title: 'Termine & Kontakt',
  description: 'Termine online über Doctolib oder über die Praxis App. Dazu Akutsprechstunde, Sprechzeiten, Telefonzeiten, Adresse, Anfahrt und Parken.',
})

useBreadcrumbSchema([
  { name: 'Termine & Kontakt', item: '/termine' },
])

// Reihenfolge der Abschnitte ist gewollt: erst online, dann App, zuletzt Telefon und E-Mail.

const emails = [
  { label: 'Dr. Katharina Diepold', email: 'dr.diepold@praxis-hd.de' },
  { label: 'Thomas Holstein-Diepold', email: 'kinderarzt@praxis-hd.de' },
  { label: 'Beide', email: 'aerzte@praxis-hd.de' },
] as const
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Termine & Kontakt
        </h1>
        <p class="max-w-xl text-lg">
          Termine buchen Sie bitte online. Für Fragen, Rezepte und Überweisungen nutzen Sie die Praxis App.
        </p>
      </UContainer>
    </section>

    <!-- 1. Online -->
    <section
      id="termine"
      class="bg-primary py-12 text-white md:py-14"
      aria-labelledby="termine-titel"
    >
      <UContainer>
        <div class="mb-10">
          <h2
            id="termine-titel"
            class="text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]"
          >
            Termin online buchen
          </h2>
          <UButton
            :to="DOCTOLIB_URL"
            target="_blank"
            color="secondary"
            trailing-icon="i-lucide-arrow-up-right"
            class="mt-5 rounded-sm px-7 py-3.5 text-xl font-bold text-highlighted"
          >
            Weiter zu Doctolib
          </UButton>
        </div>

        <dl class="[&>div]:grid [&>div]:gap-x-16 [&>div]:gap-y-1.5 [&>div]:border-t [&>div]:border-secondary [&>div]:py-5 lg:[&>div]:grid-cols-[1fr_2fr] [&_dd]:text-base [&_dd]:max-w-[40em] [&_dd]:space-y-2 [&_dt]:text-lg [&_dt]:font-bold [&_dt]:leading-tight md:[&_dt]:text-[1.375rem]">
          <div>
            <dt>Terminsprechstunde</dt>
            <dd>
              <p>
                Bitte vereinbaren Sie vor jedem Besuch einen Termin, damit Sie nicht unnötig warten: online, über den
                Chat der Praxis App oder telefonisch.
              </p>
            </dd>
          </div>
          <div id="akut">
            <dt>Akutsprechstunde</dt>
            <dd>
              <p>
                Für Fieber, andere akute Erkrankungen, dringende Fragen und Vertretungspatienten. Montag bis Freitag am
                Ende des Vormittags, 2–4 Stunden lang.
              </p>
              <p>
                <strong>Bitte melden Sie sich immer vorher an.</strong> Für schon länger andauernde Beschwerden ist
                diese Sprechstunde nicht geeignet.
              </p>
              <p>
                Online buchen Sie frühestens einen Tag im Voraus, bei Herrn Holstein-Diepold oder Frau Dr. Diepold.
                Tage, Zeiten und Umfang können sich bei beiden unterscheiden.
              </p>
            </dd>
          </div>
          <div>
            <dt>Videosprechstunde</dt>
            <dd>
              <p>Auch diese Termine buchen Sie über den Online-Kalender.</p>
            </dd>
          </div>
          <div>
            <dt>Vorsorge</dt>
            <dd>
              <p>Bitte bleiben Sie besonders bei Vorsorgeuntersuchungen bei Ihrer Ärztin oder Ihrem Arzt (Arztbindung).</p>
            </dd>
          </div>
          <div>
            <dt>Neu in der Neuropädiatrie</dt>
            <dd>
              <p>
                Mit Überweisung in die neuropädiatrische oder Kopfschmerzsprechstunde von Frau Dr. Diepold können Sie
                auch den ersten Termin online buchen.
              </p>
            </dd>
          </div>
          <div>
            <dt>Vertretung</dt>
            <dd>
              <p>
                Die Online-Buchung ist nur für Patient:innen unserer Praxis möglich. Vertretungspatient:innen melden sich
                bitte über die Praxis App oder telefonisch.
              </p>
            </dd>
          </div>
        </dl>
      </UContainer>
    </section>

    <!-- 2. Praxis App -->
    <section
      id="app"
      class="bg-secondary py-12 md:py-14"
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
            „Meine pädiatrische Praxis“ ist sicher und datenschutzkonform. Wir lesen den Chat während der Öffnungszeiten
            zeitnah und antworten je nach Dringlichkeit, spätestens nach 2–3 Werktagen.
          </p>
          <PraxisAppStores />
          <p class="mt-5 max-w-xl">
            Tipp: Eltern sollten ein gemeinsames Login nutzen, damit der Chat richtig funktioniert.
          </p>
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

    <!-- 3. Telefon und E-Mail -->
    <section
      id="telefon"
      class="py-12 md:py-14"
      aria-labelledby="telefon-titel"
    >
      <UContainer class="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2
          id="telefon-titel"
          class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Telefon und E-Mail
        </h2>
        <div class="grid gap-8 text-base sm:grid-cols-2 sm:gap-12">
          <div>
            <h3 class="mb-2 text-xl font-bold md:text-[1.375rem]">
              Telefon
            </h3>
            <p>
              <a
                href="tel:+4955519099307"
                class="underline underline-offset-4 hover:decoration-2"
              >05551 90 99 307</a><br>
              Telefonzeiten: Montag bis Freitag, 8:30 – 12:00 Uhr
            </p>
            <p class="mt-2">
              Außerhalb der Telefonzeiten nutzen Sie bitte die Praxis App.
            </p>
            <p class="mt-2">
              Fax 05551 90 99 308
            </p>
          </div>
          <div>
            <h3 class="mb-2 text-xl font-bold md:text-[1.375rem]">
              E-Mail
            </h3>
            <p>
              <strong>Bitte keine Termin-, Rezept- oder Überweisungswünsche per E-Mail.</strong> Wir bearbeiten E-Mails
              zeitnah, aber nicht tagesaktuell.
            </p>
            <ul class="mt-3 space-y-2">
              <li
                v-for="eintrag in emails"
                :key="eintrag.email"
              >
                {{ eintrag.label }}<br>
                <a
                  :href="`mailto:${eintrag.email}`"
                  class="underline underline-offset-4 hover:decoration-2"
                >{{ eintrag.email }}</a>
              </li>
            </ul>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- 4. Sprechzeiten -->
    <section
      id="sprechzeiten"
      class="pb-12 md:pb-14"
      aria-labelledby="sprechzeiten-titel"
    >
      <UContainer>
        <div class="grid gap-6 border-t border-primary pt-10 md:pt-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2
            id="sprechzeiten-titel"
            class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
          >
            Sprechzeiten
          </h2>
          <div class="max-w-xl text-base">
            <dl class="border-b border-primary">
              <div
                v-for="eintrag in SPRECHZEITEN"
                :key="eintrag.kurz"
                class="flex flex-wrap justify-between gap-x-6 border-t border-primary py-3"
              >
                <dt>{{ eintrag.tage }}</dt>
                <dd class="whitespace-nowrap font-bold">
                  {{ eintrag.zeit }}
                </dd>
              </div>
            </dl>
            <p class="mt-4">
              Bitte kommen Sie nur mit Termin oder nach Anmeldung. Außerhalb dieser Zeiten finden Sie Hilfe unter
              <NuxtLink
                to="/notfaelle"
                class="underline underline-offset-4 hover:decoration-2"
              >Notfälle</NuxtLink>.
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- 5. Anfahrt -->
    <section
      id="anfahrt"
      class="pb-14 md:pb-20"
      aria-labelledby="anfahrt-titel"
    >
      <UContainer>
        <div class="grid gap-6 border-t border-primary pt-10 md:pt-14 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2
            id="anfahrt-titel"
            class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
          >
            Anfahrt
          </h2>
          <div class="grid gap-8 text-base sm:grid-cols-2 sm:gap-12">
            <div>
              <h3 class="mb-2 text-xl font-bold md:text-[1.375rem]">
                Adresse
              </h3>
              <p>
                Kinder- und Jugendarztpraxis<br>
                Thomas Holstein-Diepold und Dr. med. Katharina Diepold<br>
                Berufsausübungsgemeinschaft (Gemeinschaftspraxis)
              </p>
              <p class="mt-2">
                Albert-Schweitzer-Weg 7<br>
                37154 Northeim
              </p>
              <a
                href="https://maps.google.com/?q=Albert-Schweitzer-Weg+7,+37154+Northeim"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-3 inline-block font-bold underline decoration-2 underline-offset-4"
              >In Google Maps öffnen</a>
            </div>
            <div class="space-y-6">
              <div>
                <h3 class="mb-2 text-xl font-bold md:text-[1.375rem]">
                  Parken
                </h3>
                <p>
                  Großer Parkplatz an der Praxis, bis zu einer Stunde gebührenfrei. Darüber hinaus kann die Apotheke
                  nebenan Ihr Parkticket freischalten, wenn Sie dort ein Rezept einlösen.
                </p>
              </div>
              <div>
                <h3 class="mb-2 text-xl font-bold md:text-[1.375rem]">
                  Barrierefreiheit
                </h3>
                <p>
                  Der Zugang und alle Behandlungszimmer sind barrierefrei. Eine barrierefreie Toilette befindet sich im
                  Treppenhaus (Erdgeschoss).
                </p>
              </div>
            </div>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
