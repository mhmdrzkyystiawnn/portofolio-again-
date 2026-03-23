import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const CONTENT_ROOT = path.join(process.cwd(), 'content')

export type PoemMeta = {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  lines: number
}

export type ProjectMeta = {
  slug: string
  title: string
  year: string
  type: string
  status: 'live' | 'archived'
  stack: string[]
  description: string
  featured: boolean
  image?: string
  link?: string
}

export type PoemFull    = PoemMeta    & { content: string }
export type ProjectFull = ProjectMeta & {
  content: string
  challenge?: string
  solution?: string
  github?: string
  highlights?: string[]
}

function toStr(val: unknown): string {
  if (!val) return ''
  if (val instanceof Date) {
    return val.toLocaleDateString('id-ID', {
      day: 'numeric', month: 'short', year: 'numeric',
    })
  }
  return String(val)
}

function getSlugs(folder: string): string[] {
  const dir = path.join(CONTENT_ROOT, folder)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter(f => f.endsWith('.mdx'))
    .map(f => f.replace('.mdx', ''))
}

function readMdx(folder: string, slug: string) {
  const filePath = path.join(CONTENT_ROOT, folder, `${slug}.mdx`)
  const raw      = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  return { frontmatter: data, content }
}

// ── PUISI ─────────────────────────────────────────────────────

export function getAllPoems(): PoemMeta[] {
  return getSlugs('poems')
    .map(slug => {
      const { frontmatter } = readMdx('poems', slug)
      return {
        slug,
        title:   toStr(frontmatter.title)   || slug,
        date:    toStr(frontmatter.date),
        excerpt: toStr(frontmatter.excerpt),
        tags:    Array.isArray(frontmatter.tags) ? frontmatter.tags.map(toStr) : [],
        lines:   Number(frontmatter.lines)   || 0,
      } satisfies PoemMeta
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPoemBySlug(slug: string): PoemFull | null {
  try {
    const { frontmatter, content } = readMdx('poems', slug)
    return {
      slug,
      title:   toStr(frontmatter.title)   || slug,
      date:    toStr(frontmatter.date),
      excerpt: toStr(frontmatter.excerpt),
      tags:    Array.isArray(frontmatter.tags) ? frontmatter.tags.map(toStr) : [],
      lines:   Number(frontmatter.lines)   || 0,
      content,
    }
  } catch { return null }
}

export function getAllPoemSlugs(): string[] {
  return getSlugs('poems')
}

// ── PROJECT ───────────────────────────────────────────────────

export function getAllProjects(): ProjectMeta[] {
  return getSlugs('projects')
    .map(slug => {
      const { frontmatter } = readMdx('projects', slug)
      return {
        slug,
        title:       toStr(frontmatter.title)       || slug,
        year:        toStr(frontmatter.year),
        type:        toStr(frontmatter.type),
        status:      frontmatter.status === 'archived' ? 'archived' : 'live',
        stack:       Array.isArray(frontmatter.stack) ? frontmatter.stack.map(toStr) : [],
        description: toStr(frontmatter.description),
        featured:    Boolean(frontmatter.featured),
        image:       frontmatter.image ? toStr(frontmatter.image) : undefined,
        link:        frontmatter.link  ? toStr(frontmatter.link)  : undefined,
      } satisfies ProjectMeta
    })
    .sort((a, b) => Number(b.year) - Number(a.year))
}

export function getProjectBySlug(slug: string): ProjectFull | null {
  try {
    const { frontmatter, content } = readMdx('projects', slug)
    return {
      slug,
      title:       toStr(frontmatter.title)       || slug,
      year:        toStr(frontmatter.year),
      type:        toStr(frontmatter.type),
      status:      frontmatter.status === 'archived' ? 'archived' : 'live',
      stack:       Array.isArray(frontmatter.stack) ? frontmatter.stack.map(toStr) : [],
      description: toStr(frontmatter.description),
      featured:    Boolean(frontmatter.featured),
      image:       frontmatter.image ? toStr(frontmatter.image) : undefined,
      link:        frontmatter.link  ? toStr(frontmatter.link)  : undefined,
      challenge:   frontmatter.challenge  ? toStr(frontmatter.challenge)  : undefined,
      solution:    frontmatter.solution   ? toStr(frontmatter.solution)   : undefined,
      github:      frontmatter.github     ? toStr(frontmatter.github)     : undefined,
      highlights:  Array.isArray(frontmatter.highlights)
                     ? frontmatter.highlights.map(toStr)
                     : [],
      content,
    }
  } catch { return null }
}

export function getAllProjectSlugs(): string[] {
  return getSlugs('projects')
}