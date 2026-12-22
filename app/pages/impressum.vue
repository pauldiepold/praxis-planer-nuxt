<script setup lang="ts">
definePageMeta({
  title: 'Impressum',
})

useSeoMeta({
  title: 'Impressum',
  description: 'Impressum der Kinder- und Jugendarztpraxis Holstein-Diepold & Dr. Diepold, Albert-Schweitzer-Weg 7, 37154 Northeim.',
})
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Impressum
        </h1>
        <p class="max-w-xl text-lg">
          Angaben gemäß § 5 DDG und verantwortliche Stellen
        </p>
      </UContainer>
    </section>

    <!-- 1. Anbieter und Kontakt -->
    <section class="bg-primary py-12 text-white md:py-14">
      <UContainer class="grid gap-9 text-lg md:grid-cols-2 md:gap-10 lg:gap-16">
        <div class="border-t border-secondary pt-4 md:pt-5">
          <h2 class="mb-3 text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]">
            Angaben gemäß § 5 DDG
          </h2>
          <p>
            Berufsausübungsgemeinschaft<br>
            Thomas Holstein-Diepold und Dr. med. Katharina Diepold<br>
            Albert-Schweitzer-Weg 7<br>
            37154 Northeim
          </p>
        </div>
        <div class="border-t border-secondary pt-4 md:pt-5">
          <h2 class="mb-3 text-[1.625rem] font-bold leading-tight text-secondary md:text-[2rem]">
            Kontakt
          </h2>
          <p>
            Telefon: <a
              href="tel:+4955519099307"
              class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
            >+49 5551-90 99 307</a><br>
            Fax: +49 5551-90 99 308<br>
            E-Mail: <a
              href="mailto:kinderarzt@praxis-hd.de"
              class="underline underline-offset-4 hover:decoration-2"
            >kinderarzt@praxis-hd.de</a>
          </p>
        </div>
      </UContainer>
    </section>

    <!-- 2. Kammer, Berufsrecht und Verantwortliche -->
    <section class="py-12 md:py-14">
      <UContainer>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Zuständige Kammer
          </h2>
          <div class="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <p>
              Ärztekammer Niedersachsen<br>
              Berliner Allee 20, 30175 Hannover<br>
              Telefon: <a
                href="tel:+4951138002"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 511 380-02</a><br>
              Internet: <a
                href="https://www.aekn.de"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:decoration-2"
              >www.aekn.de</a>
            </p>
            <p>
              Bezirksstelle Göttingen<br>
              Elbinger Str. 2, 37083 Göttingen<br>
              Telefon: <a
                href="tel:+4951138026430"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 511 3802 6430</a><br>
              E-Mail: <a
                href="mailto:bz.goettingen@aekn.de"
                class="underline underline-offset-4 hover:decoration-2"
              >bz.goettingen@aekn.de</a>
            </p>
          </div>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Zuständige Kassenärztliche Vereinigung (Aufsichtsbehörde)
          </h2>
          <div class="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <p>
              Kassenärztliche Vereinigung Niedersachsen<br>
              Berliner Allee 22, 30175 Hannover<br>
              Telefon: <a
                href="tel:+495113804800"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 511 380-4800</a><br>
              E-Mail: <a
                href="mailto:info@kvn.de"
                class="underline underline-offset-4 hover:decoration-2"
              >info@kvn.de</a><br>
              Internet: <a
                href="https://www.kvn.de"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:decoration-2"
              >www.kvn.de</a>
            </p>
            <p>
              Bezirksstelle Göttingen<br>
              Elbinger Str. 2, 37083 Göttingen<br>
              (Postfach 2541, 37015 Göttingen)<br>
              Telefon: <a
                href="tel:+49551707090"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 551 70709-0</a><br>
              E-Mail: <a
                href="mailto:kvn.goettingen@kvn.de"
                class="underline underline-offset-4 hover:decoration-2"
              >kvn.goettingen@kvn.de</a>
            </p>
          </div>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Berufsbezeichnung
          </h2>
          <p>Arzt bzw. Ärztin (verliehen in der Bundesrepublik Deutschland)</p>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Berufsrechtliche Regelungen
          </h2>
          <div class="max-w-[40em]">
            <ul class="space-y-1.5">
              <li>
                <a
                  href="https://www.aekn.de/recht/rechtliche-themen/rechtliche-grundlagen/satzungen-der-kammer/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-4 hover:decoration-2"
                >Berufsordnung der Ärztekammer Niedersachsen</a>
              </li>
              <li>
                <a
                  href="https://www.aekn.de/recht/rechtliche-themen/rechtliche-grundlagen/landesrecht/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-4 hover:decoration-2"
                >Kammergesetz für die Heilberufe (HKG) des Landes Niedersachsen</a>
              </li>
            </ul>
            <p class="mt-3">
              Die Regelungen sind auf der Website der Ärztekammer Niedersachsen unter „Rechtliche Grundlagen“ abrufbar.
            </p>
          </div>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Inhaltlich Verantwortlicher
          </h2>
          <p>
            Gemäß § 18 Abs. 2 MStV:<br>
            Thomas Holstein-Diepold<br>
            Albert-Schweitzer-Weg 7, 37154 Northeim
          </p>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary pt-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Homepagegestaltung
          </h2>
          <p>
            Paul Diepold<br>
            E-Mail: <a
              href="mailto:webmaster@praxis-hd.de"
              class="underline underline-offset-4 hover:decoration-2"
            >webmaster@praxis-hd.de</a>
          </p>
        </div>
      </UContainer>
    </section>
  </div>
</template>
