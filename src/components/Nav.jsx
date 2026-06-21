import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLang } from '../i18n.jsx'

function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <div
      className={`flex items-center gap-1 font-mono text-xs tracking-widest ${className}`}
      role="group"
      aria-label="Language"
    >
      {['en', 'ru'].map((code, i) => (
        <span key={code} className="flex items-center">
          {i === 1 && <span className="px-1 text-muted">/</span>}
          <button
            onClick={() => setLang(code)}
            className={`cursor-pointer uppercase transition-colors duration-200 ${
              lang === code ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
            aria-pressed={lang === code}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

export default function Nav() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const links = [
    { href: '#work', label: t.nav.work },
    { href: '#about', label: t.nav.about },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-paper/80 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Logo */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
            aria-label="Muhammad, home"
          >
            Muhammad<span className="text-wine">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="link-underline text-sm text-ink-soft transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <LangToggle className="ml-2" />
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-4 md:hidden">
            <LangToggle />
            <button
              onClick={() => setOpen(true)}
              className="cursor-pointer text-ink"
              aria-label="Open menu"
            >
              <Menu strokeWidth={1.5} size={26} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-paper md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
              <span className="font-display text-xl font-bold text-ink">
                Muhammad<span className="text-wine">.</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="cursor-pointer text-ink"
                aria-label="Close menu"
              >
                <X strokeWidth={1.5} size={28} />
              </button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-2 px-6 pb-24">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-5xl font-medium text-ink"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="mr-3 align-middle font-mono text-sm text-muted">
                    0{i + 1}
                  </span>
                  {l.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
