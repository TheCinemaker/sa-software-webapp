// CSAK szerveroldalon: e-mail az új ajánlatkérésről, a Resend szolgáltatással.
// Szándékosan nincs benne személyes adat: a részletek az adminban olvashatók.
// Ha adat is kerülne bele, a Resend adatfeldolgozóként fel kell venni az adatkezelési tájékoztatóba.

/** Beállítás a tárhelyen: RESEND_API_KEY (kötelező), NOTIFY_EMAIL és NOTIFY_FROM (elhagyható). */
export async function notifyNewRequest({ services, to, adminUrl }: { services: string[]; to: string; adminUrl: string }) {
  const key = process.env.RESEND_API_KEY
  if (!key) return

  // a levél hibája soha nem akaszthatja meg a már elmentett ajánlatkérést
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        // saját, hitelesített domain nélkül a Resend csak a fiók saját e-mail-címére kézbesít
        from: process.env.NOTIFY_FROM || 'SA Software and Network Solutions <onboarding@resend.dev>',
        to: process.env.NOTIFY_EMAIL || to,
        subject: 'Új ajánlatkérés érkezett a weboldalról',
        text: `Új ajánlatkérés érkezett.\n\nTéma: ${services.join(', ') || 'nincs megjelölve'}\n\nRészletek az adminban:\n${adminUrl}\n`,
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) console.error('Értesítő e-mail elutasítva:', response.status, await response.text())
  } catch (error) {
    console.error('Értesítő e-mail nem küldhető:', error)
  }
}
