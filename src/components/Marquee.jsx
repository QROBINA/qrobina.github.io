import { useLang } from '../i18n.jsx'

/* Continuous editorial marquee. CSS-animated, pauses on reduced-motion. */
export default function Marquee() {
  const { t } = useLang()
  const items = t.marquee

  // Duplicate the list so the -50% translate loops seamlessly.
  const loop = [...items, ...items]

  return (
    <div className="border-y border-line bg-paper-2 py-5 sm:py-6">
      <div className="relative flex overflow-hidden">
        <div className="marquee-track flex shrink-0 items-center whitespace-nowrap">
          {loop.map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="px-6 font-display text-2xl italic text-ink-soft sm:px-10 sm:text-3xl">
                {item}
              </span>
              <span className="text-wine" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
