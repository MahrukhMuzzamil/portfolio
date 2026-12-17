import { useRef } from 'react'
import { motion } from 'motion/react'
import SectionTitle from './SectionTitle'
import { skillGroups } from '../data'

// a finger on a phone or tablet should scroll the page, so stickers only drag with a mouse
const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

export default function Skills() {
  const board = useRef(null)
  let n = 0
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle kicker="my sticker collection" title="Skills" color="#ffd36e" />
        <p className="max-w-xs font-hand text-2xl -rotate-2 text-ink-soft">psst… they’re stickers, give one a {finePointer ? 'tug' : 'tap'} ✿</p>
      </div>

      <div
        ref={board}
        className="sticker relative mt-10 overflow-hidden rounded-[36px] bg-paper p-6 md:p-10"
        style={{ backgroundImage: 'linear-gradient(#f3e6ee 1px, transparent 1px), linear-gradient(90deg, #f3e6ee 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <p className="font-hand text-2xl text-berry">{g.title}</p>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {g.items.map((s) => {
                  const i = n++
                  const tilt = ((i * 37) % 9) - 4
                  return (
                    <motion.button
                      type="button"
                      key={s}
                      drag={finePointer}
                      dragSnapToOrigin
                      dragElastic={0.6}
                      dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
                      initial={{ opacity: 0, y: 16, rotate: tilt * 3 }}
                      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15, delay: (i % 12) * 0.03 }}
                      whileHover={{ scale: 1.08, rotate: 0, y: -3 }}
                      whileTap={{ scale: 1.15, rotate: tilt * -3 }}
                      whileDrag={{ scale: 1.18, rotate: tilt * -3, zIndex: 20, cursor: 'grabbing', boxShadow: '7px 7px 0 #3e2c3b' }}
                      className={`sticker-sm relative ${finePointer ? 'cursor-grab touch-none' : ''} rounded-2xl px-3.5 py-1.5 text-sm font-extrabold select-none ${g.color}`}
                    >
                      {s}
                    </motion.button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
