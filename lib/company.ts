// Egy helyen az összes céges adat: itt módosítsd, az egész oldalon frissül.
export const company = {
  // rövid név a fejlécben és a címekben; a teljes márkanév ajánlaton, levélben, impresszumban
  brand: 'SA Software',
  name: 'SA Software and Network Solutions',
  owner: 'Avar Szilveszter',
  email: 'sasoftandnet@gmail.com',
  // ide jönnek az értesítők új ajánlatkérésről (a Resend-fiók saját címe)
  inbox: 'sasoftandnet@gmail.com',
  zip: '9730',
  city: 'Kőszeg',
  street: 'Mélyút utca 10.',
  registrationNumber: '63131787',
  taxNumber: '91848521-1-38',
  // A webhely címe a buildből jön (lásd next.config.mjs).
  url: process.env.NEXT_PUBLIC_SITE_URL as string,
  // Google Search Console → HTML-címke módszer: ide csak a content="..." értéke kerül.
  googleSiteVerification: '',
  areaServed: ['Kőszeg', 'Szombathely', 'Vas vármegye', 'Nyugat-Magyarország', 'Magyarország', 'Ausztria'],
} as const
