'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import type { PoemMeta } from '@/lib/mdx'

function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const }}
    >
      {children}
    </motion.div>
  )
}

export default function HomePoemsPreview({ poems }: { poems: PoemMeta[] }) {
  return (
    <section className="home-poems">
      <div className="container">

        <div className="home-section__header">
          <Reveal>
            <p className="label home-section__num">03</p>
            <h2 className="display home-section__title">
              sajak &<br />
              <em className="display-italic">puisi.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/poems" className="btn btn-ghost home-section__see-all">
              semua puisi →
            </Link>
          </Reveal>
        </div>

        <div className="home-poems__grid">
          {poems.map((poem, i) => (
            <Reveal key={poem.slug} delay={0.08 * i}>
              <Link href={`/poems/${poem.slug}`} className="home-poem-card">

                <div className="home-poem-card__top">
                  <span className="label home-poem-card__num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="label home-poem-card__date">{poem.date}</span>
                </div>

                <h3 className="home-poem-card__title display-italic">
                  {poem.title}
                </h3>

                <p className="home-poem-card__excerpt">
                  {poem.excerpt.split('\n').map((line, j, arr) => (
                    <span key={j}>
                      {line}{j < arr.length - 1 && <br />}
                    </span>
                  ))}
                </p>

                <div className="home-poem-card__footer">
                  <div className="home-poem-card__tags">
                    {poem.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <span className="label home-poem-card__lines">
                    {poem.lines} baris
                  </span>
                </div>

                <span className="home-poem-card__arrow" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="home-poems__quote-wrap">
          <blockquote className="home-poems__quote">
            <p className="display-italic">
              &ldquo;Tetaplah menjadi Melati di kala<br />
              bunga Mawar terjual habis.<br />
              Tetaplah menjadi Melati di saat<br />
              bunga Matahari mencari cahaya.&rdquo;
            </p>
          </blockquote>
        </Reveal>

      </div>
    </section>
  )
}