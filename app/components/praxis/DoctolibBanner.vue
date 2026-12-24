<script setup lang="ts">
import { DOCTOLIB_URL } from '~/utils/doctolib'
import doctolibLogo from '../../assets/images/doctolib-white-transparent.png'

const route = useRoute()

// Auf „Termine & Kontakt“ steht der Button schon groß in der Seite, bei Notfällen führt er in die Irre.
const OHNE_BANNER = ['/termine', '/notfaelle', '/anmelden']
const sichtbar = computed(() => !OHNE_BANNER.includes(route.path.replace(/(.)\/$/, '$1')))

// Auf schmaleren Bildschirmen weicht der Button beim Herunterscrollen aus, damit er den Text nicht verdeckt.
const ausgeblendet = ref(false)
let letztePosition = 0

function beimScrollen() {
  const position = Math.max(0, window.scrollY)
  if (Math.abs(position - letztePosition) < 8) return
  ausgeblendet.value = position > letztePosition
  letztePosition = position
}

onMounted(() => window.addEventListener('scroll', beimScrollen, { passive: true }))
onBeforeUnmount(() => window.removeEventListener('scroll', beimScrollen))
</script>

<template>
  <!-- Farben, Logo und Position auf breiten Bildschirmen wie im Einbettungscode von Doctolib, sonst flacher -->
  <a
    v-if="sichtbar"
    :href="DOCTOLIB_URL"
    target="_blank"
    rel="noopener noreferrer"
    crossorigin="anonymous"
    class="doctolib-banner"
    :class="{ 'doctolib-banner--ausgeblendet': ausgeblendet }"
    aria-label="Termin online buchen bei Doctolib"
  >
    <span class="doctolib-banner__text">Termin <br class="doctolib-banner__umbruch">online buchen</span>
    <img
      :src="doctolibLogo"
      alt="Doctolib"
      class="doctolib-banner__logo"
      width="auto"
      height="15"
      loading="lazy"
      crossorigin="anonymous"
    >
  </a>
</template>

<style scoped>
/* Standard: flache Zeile unten rechts */
.doctolib-banner {
  position: fixed;
  bottom: 0.5rem;
  right: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #0596de;
  color: #ffffff;
  font-size: 14px;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;
  padding: 10px 12px;
  border-radius: 4px 0 0 4px;
  transition: transform 0.2s, visibility 0.2s;
}

.doctolib-banner__umbruch {
  display: none;
}

.doctolib-banner__logo {
  display: block;
  height: 15px;
  width: auto;
}

@media (max-width: 1439px) {
  .doctolib-banner--ausgeblendet {
    transform: translateX(100%);
    visibility: hidden;
  }
}

@media (prefers-reduced-motion: reduce) {
  .doctolib-banner {
    transition: none;
  }
}

/* Erst ab hier ist neben dem Inhalt Platz für den Kasten am rechten Rand */
@media (min-width: 1440px) {
  .doctolib-banner {
    top: 180px;
    bottom: auto;
    flex-direction: column;
    justify-content: center;
    width: 100px;
    padding: 10px;
    opacity: 0.85;
  }

  .doctolib-banner:hover {
    opacity: 1;
  }

  .doctolib-banner__umbruch {
    display: inline;
  }
}
</style>
