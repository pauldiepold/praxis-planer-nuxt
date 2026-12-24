<script setup lang="ts">
import { DOCTOLIB_URL } from '~/utils/doctolib'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="overflow-hidden bg-primary text-sm text-white">
    <!-- Innen das volle Seitenverhältnis (nötig fürs Logo), außen den leeren Teil darüber abschneiden -->
    <div class="relative h-40 overflow-hidden lg:aspect-[1440/300] lg:h-auto">
      <PraxisWellen
        logo
        class="absolute bottom-0 right-0 aspect-[1440/440] w-[max(100%,41rem)] text-secondary"
      />
    </div>
    <UContainer class="pb-8 pt-8">
      <div class="grid gap-7 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1.4fr]">
        <div>
          <p class="font-bold">
            Praxis für Kinder- und Jugendmedizin
          </p>
          <p>
            Thomas Holstein-Diepold &<br>
            Dr. Katharina Diepold
          </p>
        </div>

        <div>
          <h3 class="font-bold">
            Adresse
          </h3>
          <p>
            Albert-Schweitzer-Weg 7<br>
            37154 Northeim
          </p>
          <h3 class="mt-5 font-bold">
            Sprechzeiten
          </h3>
          <ul>
            <li
              v-for="eintrag in SPRECHZEITEN"
              :key="eintrag.kurz"
            >
              {{ eintrag.kurz }}: {{ eintrag.zeit }}
            </li>
          </ul>
        </div>

        <!-- Reihenfolge ist gewollt: erst online, dann App, zuletzt Telefon -->
        <div>
          <h3 class="font-bold">
            Termine & Kontakt
          </h3>
          <ul>
            <li>
              <a
                :href="DOCTOLIB_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:decoration-2"
              >Termin online buchen</a>
            </li>
            <li>
              <NuxtLink
                to="/termine#app"
                class="underline underline-offset-4 hover:decoration-2"
              >
                Praxis App
              </NuxtLink>
            </li>
            <li>
              Telefon <a
                href="tel:+4955519099307"
                class="hover:underline"
              >05551 90 99 307</a><br>
              Telefonzeiten: Mo – Fr, 8:30 – 12:00 Uhr
            </li>
            <li>Fax 05551 90 99 308</li>
          </ul>
          <p class="mt-3">
            Außerhalb der Telefonzeiten nutzen Sie bitte die Praxis App. Wir sind eine Terminpraxis mit täglicher
            Akutsprechstunde.
          </p>
        </div>
      </div>

      <div class="mt-9 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/30 pt-4">
        <p>© Paul Diepold {{ currentYear }}</p>
        <ul class="flex flex-wrap gap-x-6">
          <li>
            <NuxtLink
              to="/impressum"
              class="hover:underline"
            >
              Impressum
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/datenschutz"
              class="hover:underline"
            >
              Datenschutz
            </NuxtLink>
          </li>
          <li>
            <NuxtLink
              to="/anmelden"
              class="hover:underline"
            >
              Anmelden
            </NuxtLink>
          </li>
        </ul>
      </div>
    </UContainer>
  </footer>
</template>
