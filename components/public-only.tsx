'use client'

import { usePathname } from 'next/navigation'

/** Az admin felületen és az elküldött ajánlat oldalán nincs nyilvános fejléc, lábléc, sütisáv és követés. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  const path = usePathname()
  return path.startsWith('/admin') || path.startsWith('/ajanlat/') ? null : <>{children}</>
}
