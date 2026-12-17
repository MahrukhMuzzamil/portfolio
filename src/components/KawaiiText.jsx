import { motion } from 'motion/react'

const hues = ['#f6a9c1', '#bba8f0', '#8fd3b6', '#ffc94d', '#8ec3ff']

/**
 * Letters hop in one by one with a squishy spring, and each letter
 * does a little jelly bounce (and blushes a pastel colour) on hover.
 */
export default function KawaiiText({ text, className = '', letterClassName = '', delay = 0, stagger = 0.045, once = true }) {
  let index = 0
  const words = text.split(' ')

  return (
    <span className={className} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden="true">
          {[...word].map((char) => {
            const i = index++
            return (
              <motion.span
                key={i}
                className={`inline-block origin-bottom will-change-transform ${letterClassName}`}
                initial={{ y: '0.55em', opacity: 0, scaleY: 0.3, scaleX: 1.3, rotate: i % 2 ? 10 : -10 }}
                whileInView={{ y: 0, opacity: 1, scaleY: 1, scaleX: 1, rotate: 0 }}
                viewport={{ once }}
                transition={{ type: 'spring', stiffness: 380, damping: 13, delay: delay + i * stagger }}
                whileHover={{
                  y: [0, -16, 0, -4, 0],
                  scaleX: [1, 0.85, 1.18, 0.96, 1],
                  scaleY: [1, 1.2, 0.82, 1.04, 1],
                  color: hues[i % hues.length],
                  transition: { duration: 0.6, ease: 'easeOut' },
                }}
              >
                {char}
              </motion.span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}
