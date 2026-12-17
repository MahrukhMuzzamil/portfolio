import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import KawaiiText from './KawaiiText'
import MinaPortrait from './MinaPortrait'
import { profile, rotatingWords } from '../data'
import { scrollToId } from '../scroll'

function RotatingWord() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % rotatingWords.length), 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={rotatingWords[i]}
          className="col-start-1 row-start-1 rounded-xl bg-butter px-2 whitespace-nowrap"
          initial={{ y: '110%', rotate: 6 }}
          animate={{ y: 0, rotate: 0 }}
          exit={{ y: '-110%', rotate: -6 }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
          {rotatingWords[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const pop = (delay) => ({
  initial: { opacity: 0, y: 24, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: 'spring', stiffness: 260, damping: 18, delay },
})

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto grid overflow-x-clip min-h-[100svh] max-w-6xl items-center gap-6 px-5 pt-28 pb-12 md:grid-cols-[1.05fr_1fr] md:pt-24">
      {/* left: words */}
      <div className="relative z-20 order-2 md:order-1">
        <motion.p {...pop(0.3)} className="font-hand text-3xl text-berry md:text-4xl">
          hi there, i’m
        </motion.p>
        <h1 className="soft-serif font-display text-[clamp(3.6rem,11vw,7.5rem)] leading-[0.92] font-black tracking-tight">
          <KawaiiText text={profile.first} delay={0.45} stagger={0.06} />
          <br />
          <span className="text-ink-soft">
            <KawaiiText text={profile.last} delay={0.8} stagger={0.05} />
          </span>
        </h1>

        <motion.p {...pop(1.2)} className="mt-6 max-w-lg text-xl leading-relaxed font-semibold md:text-2xl">
          I build <RotatingWord /> <br className="hidden sm:block" />
          end to end, and I make them pretty.
        </motion.p>

        <motion.p {...pop(1.35)} className="mt-4 max-w-md leading-relaxed text-ink-soft">
          Founding Engineer at The Prompt Group. I lead the engineering team and own the platform, from
          architecture and AWS to CI/CD, production and LLM observability.
        </motion.p>

        <motion.div {...pop(1.5)} className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => scrollToId('work')}
            className="sticker rounded-full bg-ink px-6 py-3 font-bold text-cream transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#f6a9c1] active:translate-y-0.5 active:shadow-none"
          >
            walk through my work →
          </button>
          <a
            href={profile.cv}
            download
            className="sticker rounded-full bg-paper px-6 py-3 font-bold transition-all hover:-translate-y-0.5 hover:bg-blush active:translate-y-0.5 active:shadow-none"
          >
            grab my CV
          </a>
          <button
            onClick={() => scrollToId('contact')}
            className="contact-btn sticker rounded-full bg-rose px-6 py-3 font-bold transition-all hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none"
          >
            contact me ✿
          </button>
        </motion.div>

        <motion.div {...pop(1.65)} className="mt-8 flex flex-wrap items-center gap-4 text-sm font-bold text-ink-soft">
          <span className="flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sage" />
            </span>
            open to new opportunities
          </span>
          <span>📍 {profile.location}</span>
        </motion.div>
      </div>

      {/* right: the living portrait in the pink circle */}
      <motion.div
        className="relative order-1 grid h-[52svh] place-items-center md:order-2 md:h-[640px]"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.1 }}
      >
        <div className="absolute inset-[8%] rounded-full border-2 border-ink bg-blush" />
        <div className="absolute inset-[3%] animate-spin-slow rounded-full border-2 border-dashed border-rose" />
        <div className="absolute inset-[16%] rounded-full bg-[radial-gradient(#f6a9c1_1.5px,transparent_1.5px)] [background-size:14px_14px] opacity-50" />

        <div className="relative w-[78%] md:w-[96%]">
          <MinaPortrait className="portrait-in-column" />
        </div>

        {/* hand-drawn note */}
        <motion.div
          className="pointer-events-none absolute -bottom-2 left-0 z-20 hidden items-end gap-1 md:flex"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, type: 'spring' }}
        >
          <span className="-rotate-6 font-hand text-2xl">go on, poke her!</span>
          <svg viewBox="0 0 60 50" className="mb-4 h-10 w-14" fill="none" aria-hidden="true">
            <motion.path
              d="M4 44 C 20 40, 36 30, 50 8 M50 8 L 40 12 M50 8 L 52 19"
              stroke="#3e2c3b"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 2.2, duration: 0.8 }}
            />
          </svg>
        </motion.div>

        <motion.span
          className="sticker-sm absolute top-[10%] right-[2%] z-20 rotate-6 rounded-full bg-mint px-3 py-1 text-sm font-extrabold"
          {...pop(1.8)}
        >
          founding engineer ✿
        </motion.span>
        <motion.span
          className="sticker-sm absolute top-[46%] -left-1 z-20 -rotate-6 rounded-full bg-butter px-3 py-1 text-sm font-extrabold md:left-[-4%]"
          {...pop(2)}
        >
          AWS ☁ + Langfuse
        </motion.span>
      </motion.div>
    </section>
  )
}
