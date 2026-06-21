import { ArrowUp } from 'lucide-react'
import { useLang } from '../i18n.jsx'
import { TELEGRAM } from './Contact.jsx'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-paper-2 px-5 py-12 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl font-bold text-ink">
            Muhammad<span className="text-wine">.</span>
          </span>
          <span className="hidden text-sm text-muted sm:inline">{t.footer.tag}</span>
        </div>

        <div className="flex items-center gap-8">
          <a
            href={`https://t.me/${TELEGRAM}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-sm text-ink-soft transition-colors hover:text-ink"
          >
            Telegram
          </a>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
          >
            {t.footer.back}
            <ArrowUp
              size={15}
              strokeWidth={1.75}
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[88rem] items-center justify-between border-t border-line pt-6">
        <span className="font-mono text-xs text-muted">
          © {year} Muhammad
        </span>
        <span className="font-mono text-xs text-muted">{t.footer.rights}</span>
      </div>
    </footer>
  )
}
