import { motion, useReducedMotion } from 'framer-motion'

/* Fade + translate on scroll into view. transform/opacity only (no CLS).
   Honors prefers-reduced-motion automatically. */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 24,
  duration = 0.7,
  className = '',
  amount = 0.3,
  once = true,
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  )
}

/* Word-by-word reveal for editorial headlines. */
export function RevealWords({ text, className = '', wordClassName = '', delay = 0, stagger = 0.06 }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) return <span className={className}>{text}</span>

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            aria-hidden="true"
            className={`inline-block ${wordClassName}`}
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
