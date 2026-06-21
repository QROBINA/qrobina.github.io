import { createContext, useContext, useEffect, useState } from 'react'

/* ─────────────────────────────────────────────────────────────
   Bilingual content (EN / RU). Edit copy here.
   ───────────────────────────────────────────────────────────── */
export const content = {
  en: {
    nav: { work: 'Work', about: 'About', contact: 'Contact' },
    hero: {
      kicker: 'Freelance web designer · open for 2026',
      lineA: 'Muhammad',
      lineB: 'designs websites',
      lineC: 'that sell.',
      sub: 'I design and build marketing sites and portfolios. Clean work, fast on every phone, shipped when I said it would be.',
      cta: 'Start a project',
      scroll: 'Scroll',
    },
    marquee: ['Web Design', 'UI / UX', 'Art Direction', 'Webflow', 'Brand Sites', 'Landing Pages', 'Design Systems'],
    about: {
      label: '01 · About',
      heading: 'I make websites people remember after they close the tab.',
      body: 'I build sites for founders and small studios that need to look good and pull their weight. I start with what you actually sell and who is buying it, then the layout, and the polish comes last.',
      body2: 'I do not reuse templates. Every screen gets drawn for your project, then tested on a real phone before it goes live.',
      servicesLabel: 'What I do',
      services: [
        { t: 'Web Design', d: 'Landing pages, marketing sites, and portfolios. Pages that sell. Looking sharp is the easy part.' },
        { t: 'UI / UX', d: 'Product screens and design systems your team can actually build on.' },
        { t: 'Art Direction', d: 'Type, color, and motion that make people remember which site was yours.' },
        { t: 'Build & Handoff', d: 'Clean Webflow or React builds. Or tidy files your developers will thank you for.' },
      ],
    },
    work: {
      label: '02 · Selected work',
      heading: 'Selected work',
      view: 'View project',
    },
    contact: {
      label: '03 · Contact',
      heading: 'Let’s make something',
      headingAccent: 'you’re proud of.',
      body: 'Tell me what you’re building. I usually reply the same day.',
      cta: 'Message on Telegram',
      availability: 'Open to new projects',
    },
    footer: {
      tag: 'Designed & built by Muhammad',
      back: 'Back to top',
      rights: 'All rights reserved',
    },
  },
  ru: {
    nav: { work: 'Работы', about: 'Обо мне', contact: 'Контакт' },
    hero: {
      kicker: 'Веб-дизайнер на фрилансе · беру проекты на 2026',
      lineA: 'Мухаммад',
      lineB: 'создаёт сайты,',
      lineC: 'которые продают.',
      sub: 'Делаю промо-сайты и портфолио. Чисто, быстро на любом телефоне, в срок.',
      cta: 'Начать проект',
      scroll: 'Листайте',
    },
    marquee: ['Веб-дизайн', 'UI / UX', 'Арт-дирекшн', 'Webflow', 'Сайты брендов', 'Лендинги', 'Дизайн-системы'],
    about: {
      label: '01 · Обо мне',
      heading: 'Делаю сайты, которые помнят даже после закрытия вкладки.',
      body: 'Делаю сайты для фаундеров и небольших студий. Сначала разбираюсь, что вы продаёте и кому, потом собираю структуру, а красоту навожу в самом конце.',
      body2: 'Шаблоны не использую. Каждый экран рисую под ваш проект и проверяю на живом телефоне до запуска.',
      servicesLabel: 'Что я делаю',
      services: [
        { t: 'Веб-дизайн', d: 'Лендинги, промо-сайты и портфолио. Чтобы продавали. Красивая обёртка идёт бонусом.' },
        { t: 'UI / UX', d: 'Интерфейсы и дизайн-системы, на которых команде удобно работать.' },
        { t: 'Арт-дирекшн', d: 'Шрифты, цвет и анимация, по которым ваш сайт узнают из тысячи.' },
        { t: 'Вёрстка', d: 'Соберу на Webflow или React. Или отдам аккуратные файлы, за которые разработчики скажут спасибо.' },
      ],
    },
    work: {
      label: '02 · Избранное',
      heading: 'Избранные работы',
      view: 'Смотреть проект',
    },
    contact: {
      label: '03 · Контакт',
      heading: 'Сделаем то,',
      headingAccent: 'чем будете гордиться.',
      body: 'Расскажите, что задумали. Обычно отвечаю в тот же день.',
      cta: 'Написать в Telegram',
      availability: 'Открыт для новых проектов',
    },
    footer: {
      tag: 'Дизайн и код: Мухаммад',
      back: 'Наверх',
      rights: 'Все права защищены',
    },
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('lang') || (navigator.language?.startsWith('ru') ? 'ru' : 'en')
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggle = () => setLang((l) => (l === 'en' ? 'ru' : 'en'))

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, t: content[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
