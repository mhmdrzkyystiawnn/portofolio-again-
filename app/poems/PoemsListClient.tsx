'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { PoemMeta } from '@/lib/mdx'

function PoemCard({ poem, index }: { poem: PoemMeta; index: number }) {
  const ref    = useRef<HTMLAnchorElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.a
      ref={ref}
      href={`/poems/${poem.slug}`}
      className="poem-card"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.05 * (index % 3),
        ease: [0.16, 1, 0.3, 1] as const,
      }}
    >
      <span className="poem-card__num label">
        {String(index + 1).padStart(2, '0')}
      </span>

      <h2 className="poem-card__title display-italic">
        {poem.title}
      </h2>

      <p className="poem-card__excerpt">
        {poem.excerpt.split('\n').map((line, i, arr) => (
          <span key={i}>
            {line}
            {i < arr.length - 1 && <br />}
          </span>
        ))}
      </p>

      <div className="poem-card__meta">
        <span className="label poem-card__date">{poem.date}</span>
        <span className="label poem-card__lines">{poem.lines} baris</span>
      </div>

      <div className="poem-card__tags">
        {poem.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>

      <span className="poem-card__arrow" aria-hidden="true">→</span>
    </motion.a>
  )
}

export default function PoemsListClient({ poems }: { poems: PoemMeta[] }) {
  return (
    <div className="poems-list">
      <section className="poems-list__hero">
        <div className="container-narrow">
          <motion.p
            className="label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            puisi — kata yang tersisa
          </motion.p>

          <motion.div
            className="poems-list__hero-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            style={{ transformOrigin: 'left' }}
          />

          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          >
            kumpulan<br />
            <em className="display-italic">sajak.</em>
          </motion.h1>

          <motion.p
            className="poems-list__hero-sub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {poems.length} puisi — ditulis di antara debugging dan deadline.
          </motion.p>
        </div>
      </section>

      <section className="poems-list__grid-section">
        <div className="container">
          {poems.length === 0 ? (
            <p className="label" style={{ color: 'var(--color-ink-500)', padding: '2rem 0' }}>
              belum ada puisi. buat file .mdx pertamamu di content/poems/
            </p>
          ) : (
            <div className="poems-list__grid">
              {poems.map((poem, i) => (
                <PoemCard key={poem.slug} poem={poem} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}