// Server component — baca data di sini, pass ke client component
import { getAllProjects, getAllPoems } from '@/lib/mdx'
import HeroSection from '@/components/sections/HeroSection'
import HomeProjectsPreview from '@/components/sections/HomeProjectsPreview'
import HomePoemsPreview from '@/components/sections/HomePoemsPreview'
import HomeAboutTeaser from '@/components/sections/HomeAboutTeaser'

export default function HomePage() {
  // Data dibaca di server — tidak menyentuh browser
  const projects = getAllProjects().slice(0, 3)
  const poems    = getAllPoems().slice(0, 3)

  return (
    <>
      <HeroSection />
      <HomeProjectsPreview projects={projects} />
      <HomePoemsPreview poems={poems} />
      <HomeAboutTeaser />
    </>
  )
}