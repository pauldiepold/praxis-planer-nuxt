<script setup lang="ts">
definePageMeta({
  title: 'Anmelden',
})

useSeoMeta({
  title: 'Anmelden',
  robots: 'noindex, nofollow',
})

const route = useRoute()
const toast = useToast()

// Die Seite wird prerendert – das ausgelieferte HTML kennt weder Cookie noch Session.
// Beide Karten zeigen deshalb bis zur Hydration einen Platzhalter statt eines falschen
// Zustands (sonst sieht ein angemeldeter Nutzer kurz "Anmelden" und klickt daneben).
const hydriert = ref(false)
onMounted(() => {
  hydriert.value = true
})

// Studio setzt dieses Cookie beim Login bewusst mit `httpOnly: false` und löscht es beim
// Abmelden; das Modul selbst ermittelt den Anmeldestatus clientseitig genauso.
const studioCookie = useCookie<string | null>('studio-session-check')
const studioAngemeldet = computed(() => hydriert.value && String(studioCookie.value) === 'true')

const { loggedIn, user, ready, clear } = useUserSession()
// `ready` wird erst nach dem Session-Fetch true, der auf prerenderten Seiten in
// `app:mounted` läuft.
const planerBereit = computed(() => hydriert.value && ready.value)

const planerFehler = computed(() => {
  switch (route.query.fehler) {
    case 'nicht-berechtigt':
      return 'Dieser GitHub-Account ist nicht für den Pflege-Planer freigeschaltet.'
    case 'oauth':
      return 'Die Anmeldung ist fehlgeschlagen. Bitte versuche es noch einmal.'
    default:
      return null
  }
})

// Der Studio-Editor ist bereits gemountet, wenn die Session galt – er verschwindet erst
// mit einem echten Reload. Deshalb hier kein Toast, sondern neu laden.
const studioAbmelden = async () => {
  try {
    await $fetch('/__nuxt_studio/auth/session', { method: 'DELETE' })
    window.location.reload()
  }
  catch (error) {
    console.error('Studio-Logout fehlgeschlagen:', error)
    toast.add({
      title: 'Abmelden fehlgeschlagen',
      color: 'error',
      icon: 'i-lucide-alert-circle',
    })
  }
}

const planerAbmelden = async () => {
  try {
    await clear()
    toast.add({
      title: 'Vom Pflege-Planer abgemeldet',
      color: 'success',
      icon: 'i-lucide-check-circle',
    })
  }
  catch (error) {
    console.error('Planer-Logout fehlgeschlagen:', error)
    toast.add({
      title: 'Abmelden fehlgeschlagen',
      color: 'error',
      icon: 'i-lucide-alert-circle',
    })
  }
}
</script>

<template>
  <div>
    <section class="py-8 md:py-11">
      <UContainer class="grid items-end gap-5 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
          Anmelden
        </h1>
        <p class="max-w-xl text-lg">
          Nur für das Praxisteam. Termine buchen Sie unter <NuxtLink
            to="/termine"
            class="underline underline-offset-4 hover:decoration-2"
          >Termine & Kontakt</NuxtLink>.
        </p>
      </UContainer>
    </section>

    <!-- Die Seite ist öffentlich erreichbar. Nach außen steht nur, dass es die beiden Zugänge
         gibt. Was dahinter liegt, erfährt erst, wer angemeldet ist. -->
    <section class="bg-secondary py-12 md:py-14">
      <UContainer class="grid gap-9 text-base md:grid-cols-2 md:gap-10 lg:gap-16">
        <!-- Redaktion: Nuxt Studio -->
        <div class="border-t border-primary pt-4 md:pt-5">
          <h2 class="mb-4 text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]">
            Website-Inhalte bearbeiten
          </h2>

          <USkeleton
            v-if="!hydriert"
            class="h-13 w-64 max-w-full rounded-sm bg-primary/15"
          />

          <div
            v-else-if="studioAngemeldet"
            class="max-w-[38em] space-y-4"
          >
            <p>Neuigkeiten auf der Startseite und die Patienteninfos pflegst du hier selbst.</p>
            <p class="flex items-center gap-2 font-bold">
              <UIcon
                name="i-lucide-check"
                class="size-5 shrink-0"
              />
              Du bist angemeldet.
            </p>
            <p>
              Öffne den Editor über den Button unten links auf der Website. Bearbeitet wird in
              der Seitenleiste – die Änderung erscheint sofort auf der Seite dahinter.
            </p>
            <div class="flex flex-wrap gap-3">
              <UButton
                to="/"
                class="rounded-sm px-6 py-3 text-lg font-bold"
              >
                Neuigkeiten
              </UButton>
              <UButton
                to="/patienteninfos"
                class="rounded-sm px-6 py-3 text-lg font-bold"
              >
                Patienteninfos
              </UButton>
            </div>
            <button
              type="button"
              class="underline underline-offset-4 hover:decoration-2"
              @click="studioAbmelden"
            >
              Abmelden
            </button>
          </div>

          <UButton
            v-else
            to="/_studio?redirect=/anmelden"
            external
            icon="i-lucide-github"
            class="rounded-sm px-6 py-3 text-lg font-bold"
          >
            Mit GitHub anmelden
          </UButton>
        </div>

        <!-- Pflege-Planer -->
        <div class="border-t border-primary pt-4 md:pt-5">
          <h2 class="mb-4 text-balance text-[1.625rem] font-bold leading-tight text-highlighted md:text-[2rem]">
            Pflege-Planer
          </h2>

          <p
            v-if="planerFehler"
            role="alert"
            class="mb-5 flex max-w-[38em] items-start gap-2 bg-white px-4 py-3 font-bold text-red-600"
          >
            <UIcon
              name="i-lucide-alert-circle"
              class="mt-0.5 size-5 shrink-0"
            />
            {{ planerFehler }}
          </p>

          <USkeleton
            v-if="!planerBereit"
            class="h-13 w-64 max-w-full rounded-sm bg-primary/15"
          />

          <div
            v-else-if="loggedIn"
            class="max-w-[38em] space-y-4"
          >
            <p>Interne Planung der Schülerinnen- und Wocheneinteilung.</p>
            <p class="flex items-center gap-2 font-bold">
              <UIcon
                name="i-lucide-check"
                class="size-5 shrink-0"
              />
              Angemeldet als {{ user?.name }}
            </p>
            <UButton
              to="/pflege-planer"
              class="rounded-sm px-6 py-3 text-lg font-bold"
            >
              Zum Pflege-Planer
            </UButton>
            <button
              type="button"
              class="block underline underline-offset-4 hover:decoration-2"
              @click="planerAbmelden"
            >
              Abmelden
            </button>
          </div>

          <UButton
            v-else
            to="/auth/github"
            external
            icon="i-lucide-github"
            class="rounded-sm px-6 py-3 text-lg font-bold"
          >
            Mit GitHub anmelden
          </UButton>
        </div>
      </UContainer>
    </section>
  </div>
</template>
