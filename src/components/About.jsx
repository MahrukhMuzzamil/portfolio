import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'motion/react'
import SectionTitle from './SectionTitle'
import { profile, stats } from '../data'

function CountUp({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {prefix}
      {n.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:items-start">
        <div>
          <SectionTitle kicker="a little about me" title="Hello" />
          <motion.p
            className="mt-6 text-lg leading-relaxed md:text-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {profile.summary}
          </motion.p>

          <motion.div
            className="sticker relative mt-10 rotate-[-1.5deg] rounded-3xl bg-paper p-6"
            initial={{ opacity: 0, rotate: -6, y: 30 }}
            whileInView={{ opacity: 1, rotate: -1.5, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            <span className="tape bg-rose" />
            <p className="font-hand text-2xl text-berry">currently…</p>
            <ul className="mt-2 space-y-2 font-semibold">
              <li>✿ leading engineering at The Prompt Group (Toronto, remote)</li>
              <li>♡ owning AWS, CI/CD and production deploys</li>
              <li>☆ tracing every LLM call in Langfuse</li>
            </ul>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:mt-16">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className={`sticker rounded-3xl p-5 ${s.color}`}
              style={{ rotate: i % 2 ? '2deg' : '-2deg' }}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 16, delay: i * 0.08 }}
              whileHover={{ rotate: 0, y: -6, scale: 1.03 }}
            >
              <p className="soft-serif font-display text-4xl font-black md:text-5xl">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm leading-snug font-semibold">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
