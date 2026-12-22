<!-- Fehlerseite, z. B. bei unbekannten Adressen. Der Pflege-Planer bekommt eine schlichte Variante. -->
<script setup lang="ts">
import type { NuxtError } from '#app'
import { de } from '@nuxt/ui/locale'

const props = defineProps<{
  error: NuxtError
}>()

const route = useRoute()
const imPlaner = computed(() => route.path.startsWith('/pflege-planer'))

const nichtGefunden = computed(() => props.error.statusCode === 404)
const titel = computed(() => nichtGefunden.value ? 'Seite nicht gefunden' : 'Etwas ist schiefgelaufen')
const text = computed(() => nichtGefunden.value
  ? 'Diese Seite gibt es nicht oder nicht mehr.'
  : 'Bitte laden Sie die Seite neu oder versuchen Sie es später noch einmal.')

useHead({ title: titel })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <UApp :locale="de">
    <UError
      v-if="imPlaner"
      :error="{ statusCode: error.statusCode, statusMessage: titel }"
      redirect="/pflege-planer"
    />
    <NuxtLayout
      v-else
      name="default"
    >
      <section class="py-12 md:py-20">
        <UContainer>
          <h1 class="text-3xl font-bold leading-[1.1] text-highlighted lg:text-[2.75rem]">
            {{ titel }}
          </h1>
          <p class="mb-7 mt-4 max-w-xl text-lg">
            {{ text }}
          </p>
          <UButton
            class="rounded-sm px-6 py-3 text-lg font-bold"
            @click="clearError({ redirect: '/' })"
          >
            Zur Startseite
          </UButton>
          <p class="mt-7">
            <NuxtLink
              to="/termine"
              class="text-lg font-bold underline decoration-2 underline-offset-4"
            >
              Termine & Kontakt
            </NuxtLink>
          </p>
        </UContainer>
      </section>
    </NuxtLayout>
  </UApp>
</template>
