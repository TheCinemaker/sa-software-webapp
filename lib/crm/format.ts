// A szerveren és a böngészőben is ugyanazt a napot mutatja.
export const day = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString('hu-HU', { timeZone: 'Europe/Budapest' }) : '–'
