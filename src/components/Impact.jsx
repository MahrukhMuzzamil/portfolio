import { motion } from 'motion/react'
import SectionTitle from './SectionTitle'
import { impact } from '../data'

function Metric({ m, i }) {
  return (
    <motion.div
      className="rounded-2xl border-2 border-ink bg-paper p-4"
      initial={{ opacity: 0, y: 20, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 + i * 0.08 }}
    >
      <p className="soft-serif font-display text-4xl leading-none font-black">{m.value}</p>
      <p className="mt-2 text-sm leading-snug font-semibold text-ink-soft">{m.label}</p>
    </motion.div>
  )
}

export default function Impact() {
  return (
    <section id="impact" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="what changed because I was there" title="Impact" color="#f6a9c1" />
      <div className="mt-12 space-y-10">
        {impact.map((c, ci) => (
          <motion.article
            key={c.company}
            className={`sticker relative grid gap-8 rounded-[36px] p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10 ${c.color}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          >
            <span className="tape bg-paper" />
            <div>
              <p className="font-hand text-2xl text-berry">
                {String(ci + 1).padStart(2, '0')} · {c.dates}
              </p>
              <h3 className="soft-serif mt-1 font-display text-4xl leading-tight font-black md:text-5xl">{c.company}</h3>
              <p className="mt-1 font-extrabold text-ink-soft">{c.role}</p>
              <ul className="mt-6 space-y-3">
                {c.did.map((d, i) => (
                  <motion.li
                    key={d}
                    className="flex gap-3 leading-snug font-semibold"
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-ink" />
                    <span>{d}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            <div className="grid content-start gap-4 sm:grid-cols-2">
              {c.metrics.map((m, i) => (
                <Metric key={m.label} m={m} i={i} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
