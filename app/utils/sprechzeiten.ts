/**
 * Sprechzeiten der Praxis (Angabe von Paul, wie im Google-Profil). Einzige Quelle für die
 * Anzeige auf der Website und die strukturierten Daten. Nicht verwechseln mit den kürzeren
 * Telefonzeiten.
 */
export const SPRECHZEITEN = [
  {
    tage: 'Montag, Dienstag, Donnerstag',
    kurz: 'Mo, Di, Do',
    zeit: '8:00 – 17:00 Uhr',
    schema: { dayOfWeek: ['Monday', 'Tuesday', 'Thursday'], opens: '08:00', closes: '17:00' },
  },
  {
    tage: 'Mittwoch, Freitag',
    kurz: 'Mi, Fr',
    zeit: '8:00 – 13:00 Uhr',
    schema: { dayOfWeek: ['Wednesday', 'Friday'], opens: '08:00', closes: '13:00' },
  },
] as const
