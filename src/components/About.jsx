import Reveal, { RevealWords } from './Reveal.jsx'
import { useLang } from '../i18n.jsx'

export default function About() {
  const { t } = useLang()
  const a = t.about

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-line px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[88rem]">
        <Reveal>
          <span className="eyebrow">{a.label}</span>
        </Reveal>

        {/* Heading */}
        <h2 className="mt-8 max-w-4xl font-display text-[clamp(1.9rem,5vw,4rem)] font-medium leading-[1.08] tracking-[-0.01em] text-ink">
          <RevealWords text={a.heading} />
        </h2>

        {/* Body */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-12">
          <Reveal delay={0.05}>
            <p className="text-lg leading-relaxed text-ink-soft">{a.body}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-lg leading-relaxed text-ink-soft">{a.body2}</p>
          </Reveal>
        </div>

        {/* Services */}
        <div className="mt-24">
          <Reveal>
            <span className="eyebrow">{a.servicesLabel}</span>
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {a.services.map((s, i) => (
              <Reveal key={s.t} delay={0.06 * i} className="h-full">
                <article className="group flex h-full flex-col bg-paper p-7 transition-colors duration-300 hover:bg-card">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <h3 className="mt-6 font-display text-2xl font-medium text-ink">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
