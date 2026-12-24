/**
 * Derzeit sichtbare Neuigkeiten, neueste zuerst. Startseite und Hinweiszeile teilen sich
 * diese Liste, damit die Anker (`meldungAnker`) auf beiden Seiten zusammenpassen.
 *
 * Das Sichtbarkeitsfenster wird zur Build-Zeit (Prerender) mit dem aktuellen Datum
 * ausgewertet – ein täglicher Rebuild lässt Einträge am Stichtag auf-/abtauchen.
 */
export function useAktuelles() {
  return useAsyncData('aktuelles-latest', async () => {
    const alle = await queryCollection('aktuelles').order('datum', 'DESC').all()
    const heute = heuteIso()
    return alle.filter(n => istSichtbar(n.anzeigenAb, n.anzeigenBis, heute))
  })
}

/** Anker-ID der Meldung auf der Startseite. */
export function meldungAnker(index: number) {
  return `meldung-${index + 1}`
}
