import { getAllProjects } from '@/lib/mdx'
import ProjectsListClient from './ProjectsListClient'

export const metadata = {
  title: 'Project',
  description: 'Hal-hal yang pernah kubangun — dari yang serius sampai yang iseng.',
}

export default function ProjectsPage() {
  const projects = getAllProjects()
  return <ProjectsListClient projects={projects} />
}