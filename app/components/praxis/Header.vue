<script setup lang="ts">
const route = useRoute()

const items = computed(() => [
  {
    label: 'Startseite',
    to: '/',
    active: route.path === '/',
  },
  {
    label: 'Über uns',
    to: '/ueber-uns',
    active: route.path === '/ueber-uns',
  },
  {
    label: 'Leistungen',
    to: '/leistungen',
    active: route.path === '/leistungen',
  },
  {
    label: 'Patienteninfos',
    to: '/patienteninfos',
    active: route.path === '/patienteninfos',
  },
  {
    label: 'Termine & Kontakt',
    to: '/termine',
    active: route.path === '/termine',
  },
  {
    label: 'Notfälle',
    to: '/notfaelle',
    active: route.path === '/notfaelle',
  },
])

const HERVORGEHOBEN = ['/termine', '/notfaelle']
const rubriken = computed(() => items.value.filter(item => !HERVORGEHOBEN.includes(item.to)))
const hervorgehoben = computed(() => items.value.filter(item => HERVORGEHOBEN.includes(item.to)))
</script>

<template>
  <UHeader>
    <template #title>
      <div class="flex items-center gap-4">
        <UIcon
          name="i-praxis-logo"
          alt="Logo"
          class="size-12 text-highlighted"
        />
        <div class="text-base font-bold leading-tight text-highlighted">
          <p>Praxis für Kinder- und</p>
          <p>Jugendmedizin Northeim</p>
        </div>
      </div>
    </template>
    <!-- Desktop: Navigation rechtbündig (nur ab lg sichtbar) -->
    <template #right>
      <div class="hidden lg:flex items-center">
        <UNavigationMenu
          :items="items"
          variant="link"
          highlight
          highlight-color="secondary"
          :ui="{ list: 'gap-1', link: 'px-3 text-base text-default', linkLabel: 'overflow-visible' }"
        />
      </div>
    </template>
    <!-- Mobile: Rubriken als Liste, darunter die beiden wichtigsten Ziele als Schaltflächen -->
    <template #body>
      <nav aria-label="Hauptmenü">
        <ul class="border-b border-primary">
          <li
            v-for="item in rubriken"
            :key="item.to"
            class="border-t border-primary first:border-t-0"
          >
            <NuxtLink
              :to="item.to"
              class="block py-3.5 text-xl text-highlighted"
              :class="item.active ? 'font-bold underline decoration-secondary decoration-4 underline-offset-8' : 'font-medium'"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <div class="mt-7 grid gap-3">
          <UButton
            v-for="item in hervorgehoben"
            :key="item.to"
            :to="item.to"
            :color="item.to === '/notfaelle' ? 'secondary' : 'primary'"
            block
            class="rounded-sm px-6 py-3.5 text-xl font-bold"
            :class="{ 'text-highlighted': item.to === '/notfaelle' }"
          >
            {{ item.label }}
          </UButton>
        </div>
      </nav>
    </template>
  </UHeader>
</template>
