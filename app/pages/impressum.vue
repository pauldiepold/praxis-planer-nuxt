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
              Landesärztekammer Niedersachsen<br>
              Berliner Allee 20, 30175 Hannover<br>
              Telefon: <a
                href="tel:+495113800"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 511 380 0</a><br>
              Internet: <a
                href="https://www.aekn.de"
                target="_blank"
                rel="noopener noreferrer"
                class="underline underline-offset-4 hover:decoration-2"
              >www.aekn.de</a>
            </p>
            <p>
              Ärztekammer Bezirksstelle Göttingen<br>
              Elbinger Str. 2, 37083 Göttingen<br>
              Telefax: +49 551 3070 23 29<br>
              E-Mail: <a
                href="mailto:bz.goettingen@aekn.de"
                class="underline underline-offset-4 hover:decoration-2"
              >bz.goettingen@aekn.de</a>
            </p>
          </div>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Zuständige kassenärztliche Vereinigung
          </h2>
          <div class="grid gap-x-10 gap-y-5 sm:grid-cols-2">
            <p>
              Kassenärztliche Vereinigung Niedersachsen<br>
              Berliner Allee 22, 30175 Hannover<br>
              Telefon: <a
                href="tel:+4951138003"
                class="whitespace-nowrap underline underline-offset-4 hover:decoration-2"
              >+49 511 380 03</a><br>
              Telefax: +49 511 380 3491<br>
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
              >+49 551 70 70 9 0</a><br>
              Telefax: +49 551 70 70 9 170<br>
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
              <li>Berufsordnung der Landesärztekammer Niedersachsen</li>
              <li>Heilberufegesetz des Landes Niedersachsen</li>
            </ul>
            <p class="mt-3">
              (Die Regelungen finden sich auf der Homepage der Ärztekammer Niedersachsen unter dem Stichpunkt „Beratung“.)
            </p>
          </div>
        </div>
        <div class="grid gap-x-16 gap-y-3 border-t border-primary py-6 text-base lg:grid-cols-[1fr_2fr]">
          <h2 class="text-balance text-xl font-bold leading-tight md:text-[1.375rem]">
            Inhaltlich Verantwortlicher
          </h2>
          <p>Gemäß § 18 Abs. 2 MStV: Th. Holstein-Diepold (Anschrift wie oben)</p>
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

    <!-- 3. Haftungsausschluss -->
    <section
      class="bg-primary-50 py-12 md:py-14"
      aria-labelledby="haftung-titel"
    >
      <UContainer class="grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_2fr]">
        <h2
          id="haftung-titel"
          class="text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]"
        >
          Haftungsausschluss
        </h2>
        <div class="max-w-[42em] space-y-8 hyphens-auto text-base">
          <div>
            <h3 class="mb-2 text-xl font-bold leading-tight md:text-[1.375rem]">
              Haftung für Inhalte
            </h3>
            <p>
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
            </p>
          </div>
          <div>
            <h3 class="mb-2 text-xl font-bold leading-tight md:text-[1.375rem]">
              Haftung für Links
            </h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
            </p>
          </div>
          <div>
            <h3 class="mb-2 text-xl font-bold leading-tight md:text-[1.375rem]">
              Urheberrecht
            </h3>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.
            </p>
          </div>
        </div>
      </UContainer>
    </section>
  </div>
</template>
