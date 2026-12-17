import { useState } from 'react'
import { motion } from 'motion/react'
import SectionTitle from './SectionTitle'
import { achievements, education } from '../data'

const icons = {
  medal: (
    <>
      <path d="M22 6 L30 26 M42 6 L34 26" />
      <circle cx="32" cy="40" r="14" fill="#f6a9c1" />
      <path d="M32 32 l2.5 5 5.5 .8 -4 3.9 1 5.5 -5 -2.6 -5 2.6 1 -5.5 -4 -3.9 5.5 -.8 Z" fill="#fffdfa" />
    </>
  ),
  trophy: (
    <>
      <path d="M20 10 H44 V24 A12 12 0 0 1 20 24 Z" fill="#ffd36e" />
      <path d="M20 14 H12 A8 8 0 0 0 20 28 M44 14 H52 A8 8 0 0 1 44 28" />
      <path d="M32 36 V46 M22 54 H42 V48 H22 Z" fill="#ffd36e" />
    </>
  ),
  star: <path d="M32 8 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2 Z" fill="#8fd3b6" />,
  palette: (
    <>
      <path d="M32 8 C 14 8, 8 24, 10 34 C 12 46, 24 56, 32 54 C 38 52, 34 44, 40 42 C 48 40, 56 40, 56 30 C 56 18, 46 8, 32 8 Z" fill="#bba8f0" />
      <circle cx="22" cy="24" r="4" fill="#f6a9c1" />
      <circle cx="34" cy="18" r="4" fill="#ffd36e" />
      <circle cx="44" cy="26" r="4" fill="#8fd3b6" />
    </>
  ),
  pen: (
    <>
      <path d="M32 6 L46 30 L36 52 H28 L18 30 Z" fill="#8fd3b6" />
      <path d="M32 6 V30" />
      <circle cx="32" cy="32" r="3.5" fill="#fffdfa" />
      <path d="M26 58 H38" />
    </>
  ),
  crown: <path d="M10 46 L14 18 L24 32 L32 12 L40 32 L50 18 L54 46 Z" fill="#ffdcc8" />,
  heart: <path d="M32 54 C 10 40, 6 24, 16 16 C 24 10, 30 16, 32 22 C 34 16, 40 10, 48 16 C 58 24, 54 40, 32 54 Z" fill="#f6a9c1" />,
}

function Icon({ name }) {
  return (
    <svg viewBox="0 0 64 64" className="size-16" fill="none" stroke="#3e2c3b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

function FlipCard({ a, i }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: i % 2 ? 4 : -4 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 170, damping: 15, delay: (i % 3) * 0.08 }}
      style={{ perspective: 1000 }}
      className="h-64 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
    >
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        onHoverStart={() => setFlipped(true)}
        onHoverEnd={() => setFlipped(false)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 17 }}
        className="preserve-3d relative h-full w-full text-left"
        aria-label={`${a.title}, ${a.sub}. ${a.detail}`}
      >
        <div className={`sticker backface-hidden absolute inset-0 flex flex-col justify-between rounded-[28px] p-6 ${a.color}`}>
          <motion.div animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }} className="w-fit">
            <Icon name={a.icon} />
          </motion.div>
          <div>
            <p className="soft-serif font-display text-3xl font-black">{a.title}</p>
            <p className="font-extrabold text-ink-soft">{a.sub}</p>
          </div>
          <span className="absolute top-5 right-5 font-hand text-lg text-ink-soft">flip me ↻</span>
        </div>
        <div
          className="sticker backface-hidden absolute inset-0 flex flex-col justify-center rounded-[28px] bg-paper p-6"
          style={{ transform: 'rotateY(180deg)' }}
        >
          <p className="font-hand text-2xl text-berry">{a.sub}</p>
          <p className="mt-2 text-lg leading-snug font-bold">{a.detail}</p>
        </div>
      </motion.button>
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <section id="awards" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="shiny things" title="Achievements" color="#f6a9c1" />
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {achievements.map((a, i) => (
          <FlipCard key={a.title} a={a} i={i} />
        ))}
      </div>

      <div className="mt-24">
        <SectionTitle kicker="where I learned" title="Education" color="#bba8f0" />
        <div className="mt-12 flex flex-wrap justify-center gap-10 md:justify-start">
          {education.map((e, i) => (
            <motion.div
              key={e.school}
              className="sticker relative w-72 bg-paper p-3 pb-5"
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: i ? 3 : -3 }}
              viewport={{ once: true }}
              whileHover={{ rotate: 0, scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 160, damping: 14 }}
            >
              <span className={`tape ${i ? 'bg-sage' : 'bg-lav'}`} />
              <div className={`grid h-40 place-items-center border-2 border-ink ${e.color}`}>
                <span className="soft-serif font-display text-6xl font-black">{e.dates.slice(-4)}</span>
              </div>
              <p className="soft-serif mt-4 font-display text-2xl leading-tight font-bold">{e.degree}</p>
              <p className="font-extrabold">{e.school}</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-sm font-bold text-ink-soft">{e.dates}</span>
                <span className="font-hand text-xl text-berry">{e.note}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
