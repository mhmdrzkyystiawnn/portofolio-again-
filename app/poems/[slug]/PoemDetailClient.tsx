'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import type { PoemFull } from '@/lib/mdx'

function AnimatedLine({
  line,
  lineIndex,
  isVisible,
}: {
  line: string
  lineIndex: number
  isVisible: boolean
}) {
  if (line.trim() === '') {
    return <div className="poem__stanza-break" aria-hidden="true" />
  }

  const words = line.split(' ').filter(w => w !== '')

  return (
    <p className="poem__line">
      {words.map((word, wordIndex) => (
        // Render kata + spasi sebagai satu unit — spasi tidak hilang
        <motion.span
          key={wordIndex}
          className="poem__word"
          initial={{ opacity: 0, y: 8 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.5,
            delay: lineIndex * 0.12 + wordIndex * 0.05,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
        >
          {word}{wordIndex < words.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </p>
  )
}

export default function PoemDetailClient({ poem }: { poem: PoemFull }) {
  const contentRef          = useRef<HTMLDivElement>(null)
  const inView              = useInView(contentRef, { once: true, margin: '-40px' })
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setPlaying(true), 500)
    return () => clearTimeout(t)
  }, [])

  const lines = poem.content
    .split('\n')
    .map(l => l.trimEnd())

  return (
    <div className="poem-detail">

      {/* Back */}
      <div className="container-narrow poem-detail__back">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/poems" className="poem-detail__back-link label">
            ← semua puisi
          </Link>
        </motion.div>
      </div>

      {/* Header */}
      <header className="poem-detail__header">
        <div className="container-narrow">
          <motion.div
            className="poem-detail__header-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            style={{ transformOrigin: 'left' }}
          />

          <motion.h1
            className="display-italic poem-detail__title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
          >
            {poem.title}
          </motion.h1>

          <motion.div
            className="poem-detail__meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <span className="label">{poem.date}</span>
            <span className="poem-detail__meta-sep" aria-hidden="true">·</span>
            <span className="label">{poem.lines} baris</span>
          </motion.div>
        </div>
      </header>

      {/* Isi puisi */}
      <main className="poem-detail__body">
        <div className="container-narrow" ref={contentRef}>
          <div className="poem__content">
            {lines.map((line, i) => (
              <AnimatedLine
                key={i}
                line={line}
                lineIndex={i}
                isVisible={playing}
              />
            ))}
          </div>

          <motion.div
            className="poem__end-mark"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{
              duration: 0.8,
              delay: lines.length * 0.12 + 0.5,
              ease: [0.16, 1, 0.3, 1] as const,
            }}
            style={{ transformOrigin: 'left' }}
          />
        </div>
      </main>

      {/* Tags */}
      <section className="poem-detail__tags-section">
        <div className="container-narrow">
          <motion.div
            className="poem-detail__tags"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {poem.tags.map((tag) => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="poem-detail__footer">
        <div className="container-narrow">
          <div className="divider" />
          <div className="poem-detail__footer-links">
            <Link href="/poems" className="btn btn-ghost">← semua puisi</Link>
            <Link href="/about" className="btn btn-ghost">tentang penulis →</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}