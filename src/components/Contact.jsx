import { motion, useReducedMotion } from 'framer-motion'
import { Send } from 'lucide-react'
import Reveal, { RevealWords } from './Reveal.jsx'
import { useLang } from '../i18n.jsx'

// Replace with the real Telegram username.
export const TELEGRAM = 'OffIineStatus'

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const reduce = useReducedMotion()

  return (
    <section
      id="contact"
      className="scroll-mt-20 px-5 py-28 sm:px-8 sm:py-40 lg:px-12"
    >
      <div className="mx-auto max-w-[88rem]">
        <Reveal>
          <span className="eyebrow">{c.label}</span>
        </Reveal>

        {/* Availability pill */}
        <Reveal delay={0.05}>
          <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2">
            <span className="relative flex h-2 w-2">
              {!reduce && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wine opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-wine" />
            </span>
            <span className="text-sm text-ink-soft">{c.availability}</span>
          </div>
        </Reveal>

        {/* Big heading */}
        <h2 className="mt-10 max-w-5xl font-display text-[clamp(2.5rem,9vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.02em] text-ink">
          <RevealWords text={c.heading} />{' '}
          <span className="italic text-wine">
            <RevealWords text={c.headingAccent} delay={0.2} />
          </span>
        </h2>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-md text-lg leading-relaxed text-ink-soft">{c.body}</p>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.15}>
          <motion.a
            href={`https://t.me/${TELEGRAM}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-wine px-8 py-5 text-base font-medium text-paper transition-colors duration-300 hover:bg-wine-deep"
            whileHover={reduce ? undefined : { scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Send size={19} strokeWidth={1.75} />
            {c.cta}
          </motion.a>
        </Reveal>
      </div>
    </section>
  )
}
