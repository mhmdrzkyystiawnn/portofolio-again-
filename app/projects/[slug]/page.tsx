import { getProjectBySlug, getAllProjectSlugs } from '@/lib/mdx'
import ProjectDetailClient from './ProjectDetailClient'
import { notFound } from 'next/navigation'

export const dynamicParams = true

export function generateStaticParams() {
  return getAllProjectSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()
  return <ProjectDetailClient project={project!} />
}