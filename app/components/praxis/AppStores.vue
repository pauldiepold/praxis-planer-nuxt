<script setup lang="ts">
/** Download-Links der Praxis App „Meine pädiatrische Praxis“. */
const stores = [
  { label: 'App Store', to: 'https://cux.link/appstore', icon: 'i-simple-icons-appstore' },
  { label: 'Google Play', to: 'https://cux.link/playstore', icon: 'i-simple-icons-googleplay' },
] as const
</script>

<template>
  <div>
    <p class="mb-3 font-bold">
      App herunterladen
    </p>
    <div class="flex flex-wrap gap-3">
      <UButton
        v-for="store in stores"
        :key="store.to"
        :to="store.to"
        target="_blank"
        variant="outline"
        :icon="store.icon"
        class="rounded-sm bg-white font-bold"
      >
        {{ store.label }}
      </UButton>
    </div>
  </div>
</template>
