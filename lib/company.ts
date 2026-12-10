// Egységes céges identitás és kapcsolati adatok.
export const company = {
  brand: 'SA Software and Network Solutions',
  name: 'SA Software and Network Solutions',
  owner: 'Avar Szilveszter',
  email: 'sasoftandnet@gmail.com',
  inbox: 'sasoftandnet@gmail.com',
  zip: '9730',
  city: 'Kőszeg',
  street: 'Mélyút utca 10.',
  registrationNumber: '63131787',
  taxNumber: '91848521-1-38',
  url: process.env.NEXT_PUBLIC_SITE_URL as string,
  googleSiteVerification: '',
  areaServed: ['Kőszeg', 'Szombathely', 'Vas vármegye', 'Nyugat-Magyarország', 'Magyarország', 'Ausztria'],
} as const
