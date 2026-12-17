import { motion } from 'motion/react'
import KawaiiText from './KawaiiText'

export default function SectionTitle({ kicker, title, align = 'left', color = '#f6a9c1' }) {
  const center = align === 'center'
  return (
    <div className={center ? 'text-center' : ''}>
      <motion.p
        className="mb-4 font-hand text-2xl leading-none text-berry md:text-3xl"
        initial={{ opacity: 0, rotate: -6, y: 10 }}
        whileInView={{ opacity: 1, rotate: -3, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, damping: 12 }}
      >
        {kicker}
      </motion.p>
      <h2 className="soft-serif font-display text-5xl leading-[1.05] font-bold tracking-tight md:text-7xl">
        <KawaiiText text={title} />
      </h2>
      <svg
        viewBox="0 0 220 18"
        className={`mt-2 h-4 w-48 md:w-56 ${center ? 'mx-auto' : ''}`}
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M3 11 C 22 2, 34 17, 54 9 S 88 2, 108 10 S 144 17, 164 8 S 198 3, 217 10"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.3 }}
        />
      </svg>
    </div>
  )
}
