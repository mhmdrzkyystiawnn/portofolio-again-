// Server component — tidak perlu 'use client'
// Data dibaca langsung dari file MDX saat build

import { getAllPoems } from '@/lib/mdx'
import PoemsListClient from './PoemsListClient'

export const metadata = {
  title: 'Puisi',
  description: 'Kumpulan sajak — ditulis di antara dua dunia.',
}

export default function PoemsPage() {
  const poems = getAllPoems()
  return <PoemsListClient poems={poems} />
}