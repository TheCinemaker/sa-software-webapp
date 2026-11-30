import type { Metadata } from 'next'
import { AdminApp } from '@/components/admin/admin-app'
import './admin.css'

export const metadata: Metadata = {
  title: 'SA CRM',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <AdminApp />
}
