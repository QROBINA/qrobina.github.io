import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n.jsx'

export default function Hero() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Subtle parallax — transform only, disabled for reduced motion.
  const yHead = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-8%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0])

  const ease = [0.16, 1, 0.3, 1]

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-dvh flex-col justify-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[88rem]">
        {/* Eyebrow */}
        <motion.div
          className="mb-8 flex items-center gap-3 sm:mb-12"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <span className="h-px w-10 bg-wine" />
          <span className="eyebrow">{t.hero.kicker}</span>
        </motion.div>

        {/* Headline */}
        <motion.div style={{ y: yHead }} className="relative">
          <h1 className="display relative z-10 font-display text-ink">
            {/* Line A — image clipped INTO the letters (the Septiembre move) */}
            <span
              className="text-clip-img block pb-[0.08em] text-[clamp(3.25rem,15vw,13rem)] font-bold leading-[0.95]"
              style={{ backgroundImage: `url('${import.meta.env.BASE_URL}projects/hero-fill.svg')` }}
            >
              {t.hero.lineA}
              <span className="text-wine" style={{ WebkitTextFillColor: '#7b2d26' }}>
                .
              </span>
            </span>

            {/* Lines B + C */}
            <span className="mt-6 block text-[clamp(1.75rem,6.5vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.01em] sm:mt-9">
              {t.hero.lineB}
            </span>
            <span className="block text-[clamp(1.75rem,6.5vw,5.5rem)] font-medium italic leading-[1.02] tracking-[-0.01em] text-wine">
              {t.hero.lineC}
            </span>
          </h1>
        </motion.div>

        {/* Sub + CTA */}
        <motion.div
          className="mt-10 flex flex-col gap-8 sm:mt-14 md:flex-row md:items-end md:justify-between"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.9 }}
        >
          <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            {t.hero.sub}
          </p>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full bg-ink px-7 py-4 text-sm font-medium text-paper transition-colors duration-300 hover:bg-wine md:self-auto"
          >
            {t.hero.cta}
            <ArrowUpRight
              size={18}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-muted">
          <span className="eyebrow">{t.hero.scroll}</span>
          <motion.span
            animate={reduce ? undefined : { y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown size={16} strokeWidth={1.5} />
          </motion.span>
        </div>
      </motion.div>
    </section>
  )
}
