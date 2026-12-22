<script setup lang="ts">
/**
 * Wellenlinien nach dem Motiv auf der Glastür der Praxis: feine Linien, die nach unten
 * kräftiger werden und in einem breiten Band enden. Gezeichnet in `currentColor`.
 *
 * flaeche: Das Band geht nach unten in eine geschlossene Fläche über (Bildkante im Hero).
 * logo:    Ab `lg` sitzt rechts das Praxis-Logo in den Linien. Mobil entfällt es, dort
 *          wäre es über dem Foto nicht lesbar.
 */
const props = defineProps<{
  flaeche?: boolean
  logo?: boolean
}>()

const linien = [
  { breite: 2.5, d: 'M-20 140 C260 60 420 50 700 100 S1180 110 1460 10' },
  { breite: 3, d: 'M-20 157 C260 80 420 70 700 120 S1180 130 1460 30' },
  { breite: 3.5, d: 'M-20 175 C260 101 420 91 700 141 S1180 151 1460 51' },
  { breite: 4.5, d: 'M-20 196 C260 124 420 114 700 164 S1180 174 1460 74' },
  { breite: 6, d: 'M-20 218 C260 149 420 139 700 189 S1180 199 1460 99' },
] as const

const bandOberkante = 'M-20 256 C260 184 420 176 700 224 S1180 238 1460 134'
const band = computed(() => props.flaeche
  ? `${bandOberkante} V400 H-20 Z`
  : `${bandOberkante} V165 C1180 275 900 270 700 247 S260 209 -20 273 Z`)

const maskenId = useId()
</script>

<template>
  <div
    class="pointer-events-none"
    aria-hidden="true"
  >
    <svg
      class="block size-full"
      viewBox="0 -140 1440 440"
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      stroke="currentColor"
    >
      <!-- Aussparung entlang der Logo-Außenkante, damit die Linien direkt anschließen -->
      <mask
        v-if="logo"
        :id="maskenId"
        maskUnits="userSpaceOnUse"
        x="-20"
        y="-140"
        width="1480"
        height="540"
        stroke="none"
      >
        <path
          fill="white"
          d="M-20 -140 H1460 V400 H-20 Z"
        />
        <path
          fill="black"
          d="M1140 98 L1180 46 L1252 77 C1308 86 1308 170 1228 198 L1204 218 H1140 Z"
        />
      </mask>
      <g :class="{ 'lg:hidden': logo }">
        <path
          v-for="linie in linien"
          :key="linie.d"
          :d="linie.d"
          :stroke-width="linie.breite"
        />
      </g>
      <g
        v-if="logo"
        class="hidden lg:block"
        :mask="`url(#${maskenId})`"
      >
        <path
          v-for="linie in linien"
          :key="linie.d"
          :d="linie.d"
          :stroke-width="linie.breite"
        />
      </g>
      <path
        :d="band"
        fill="currentColor"
        stroke="none"
      />
    </svg>
    <UIcon
      v-if="logo"
      name="i-praxis-logo"
      class="absolute left-[77.8%] top-[40.5%] hidden aspect-square h-auto w-[12.5%] lg:block"
    />
  </div>
</template>
