import { getPoemBySlug, getAllPoemSlugs } from '@/lib/mdx'
import PoemDetailClient from './PoemDetailClient'
import { notFound } from 'next/navigation'

export const dynamicParams = true

export function generateStaticParams() {
  return getAllPoemSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const poem = getPoemBySlug(slug)
  if (!poem) return {}
  return {
    title: poem.title,
    description: poem.excerpt,
  }
}

// ← async + await params — wajib di Next.js 15
export default async function PoemPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const poem = getPoemBySlug(slug)
  if (!poem) notFound()
  return <PoemDetailClient poem={poem!} />
}