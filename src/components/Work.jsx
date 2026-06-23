import { useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { useLang } from '../i18n.jsx'
import { projects } from '../data/projects.js'

export default function Work() {
  const { lang, t } = useLang()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(null)

  // Cursor-following preview (desktop only, skipped for reduced motion).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 350, damping: 40, mass: 0.4 })
  const y = useSpring(my, { stiffness: 350, damping: 40, mass: 0.4 })

  const handleMove = (e) => {
    mx.set(e.clientX)
    my.set(e.clientY)
  }

  return (
    <section
      id="work"
      onMouseMove={reduce ? undefined : handleMove}
      className="relative scroll-mt-20 border-b border-line px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[88rem]">
        {/* Header */}
        <div className="flex items-end justify-between gap-6">
          <Reveal>
            <span className="eyebrow">{t.work.label}</span>
          </Reveal>
          <Reveal delay={0.05}>
            <span className="font-mono text-xs text-muted">
              ({String(projects.length).padStart(2, '0')})
            </span>
          </Reveal>
        </div>

        {/* Index list */}
        <ul className="mt-10 sm:mt-14">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.05} y={20}>
              <a
                href={p.url}
                aria-label={`${p.title[lang]}, ${p.discipline[lang]}`}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 border-t border-line py-6 sm:gap-x-8 sm:py-9"
              >
                {/* Index */}
                <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-wine">
                  {p.index}
                </span>

                {/* Title + discipline */}
                <div className="flex min-w-0 items-baseline gap-4">
                  {/* Inline thumbnail below md (desktop uses the cursor preview instead) */}
                  <img
                    src={import.meta.env.BASE_URL + p.image.slice(1)}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="h-12 w-16 shrink-0 self-center rounded-[2px] border border-line object-cover md:hidden"
                  />
                  <h3 className="truncate font-display text-3xl font-medium text-ink transition-all duration-300 group-hover:translate-x-2 group-hover:text-wine sm:text-5xl lg:text-6xl">
                    {p.title[lang]}
                  </h3>
                  <span className="hidden shrink-0 text-sm text-ink-soft md:inline">
                    {p.discipline[lang]}
                  </span>
                </div>

                {/* Year + arrow */}
                <span className="flex items-center gap-3 sm:gap-5">
                  <span className="font-mono text-xs text-muted sm:text-sm">{p.year}</span>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-wine"
                  />
                </span>
              </a>
            </Reveal>
          ))}
          {/* Closing hairline */}
          <li aria-hidden="true" className="border-t border-line" />
        </ul>
      </div>

      {/* Floating cursor preview (desktop) */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          style={{ x, y }}
          className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
        >
          <motion.div
            animate={{
              opacity: active !== null ? 1 : 0,
              scale: active !== null ? 1 : 0.85,
            }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[230px] w-[360px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm border border-line bg-paper-2 shadow-[0_30px_70px_-25px_rgba(27,24,19,0.5)]"
          >
            {projects.map((p, i) => (
              <motion.img
                key={p.id}
                src={import.meta.env.BASE_URL + p.image.slice(1)}
                alt=""
                animate={{ opacity: active === i ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
