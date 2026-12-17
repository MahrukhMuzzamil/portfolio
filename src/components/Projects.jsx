import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import SectionTitle from './SectionTitle'
import { compliance, projects } from '../data'

/* ---------- little animated illustrations, one per project ---------- */

function PathologyArt() {
  const fills = ['#f6a9c1', '#bba8f0', '#ffd9e3', '#e6dcff', '#fffdfa']
  return (
    <div className="relative grid h-full grid-cols-6 gap-2 p-5">
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.span
          key={i}
          className="aspect-square rounded-full border-2 border-ink"
          style={{ background: fills[(i * 7) % fills.length] }}
          animate={{ scale: [1, i % 3 ? 1.12 : 0.9, 1] }}
          transition={{ duration: 2.4 + (i % 5) * 0.3, repeat: Infinity, delay: (i % 6) * 0.15 }}
        />
      ))}
      <motion.div
        className="absolute size-20 rounded-full border-[3px] border-ink bg-white/30"
        animate={{ x: [10, 150, 80, 10], y: [10, 30, 70, 10] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function ResearchArt() {
  const lines = ['▸ query: market sizing', '▸ agent: reading 14 sources', '▸ ws: streaming logs…', '▸ celery: summarising', '▸ oauth + otp ✓', '▸ report ready ✓']
  return (
    <div className="h-full p-5">
      <div className="h-full overflow-hidden rounded-2xl border-2 border-ink bg-ink p-4 font-mono text-[13px] text-mint">
        <div className="mb-3 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-rose" />
          <span className="size-2.5 rounded-full bg-honey" />
          <span className="size-2.5 rounded-full bg-sage" />
        </div>
        <motion.div animate={{ y: [0, -168] }} transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}>
          {[...lines, ...lines].map((l, i) => (
            <p key={i} className="leading-7">
              {l}
            </p>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

function WaitingArt() {
  return (
    <div className="flex h-full items-center justify-center gap-6 p-5">
      <div className="relative">
        <svg viewBox="0 0 64 48" className="w-20" fill="none" stroke="#3e2c3b" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="10" width="40" height="28" rx="6" fill="#d4e8ff" />
          <path d="M44 20 L60 12 V36 L44 28 Z" fill="#bba8f0" />
          <circle cx="24" cy="24" r="7" fill="#fffdfa" />
        </svg>
        <motion.span
          className="absolute top-1 left-1 size-2.5 rounded-full bg-[#e5484d]"
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      </div>
      <div className="space-y-2">
        <div className="flex gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <motion.span
              key={i}
              className="size-5 rounded-full border-2 border-ink bg-peach"
              animate={{ x: [0, -26], opacity: i === 0 ? [1, 0] : [1, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
            />
          ))}
        </div>
        <div className="rounded-xl border-2 border-ink bg-paper px-3 py-1.5 text-center">
          <p className="text-[11px] font-extrabold tracking-wider text-ink-soft uppercase">your wait</p>
          <motion.p
            className="soft-serif font-display text-2xl font-black"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ~10 min
          </motion.p>
        </div>
      </div>
    </div>
  )
}

function BookingArt() {
  return (
    <div className="flex h-full items-center justify-center gap-5 p-5">
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border-2 border-ink bg-paper p-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="size-6 rounded-md border-2 border-ink/70"
            animate={i === 6 ? { backgroundColor: ['#fffdfa', '#f6a9c1', '#f6a9c1', '#fffdfa'] } : {}}
            transition={{ duration: 3, repeat: Infinity, times: [0, 0.2, 0.8, 1] }}
            style={{ background: i === 6 ? undefined : i % 5 === 0 ? '#e6dcff' : '#fffdfa' }}
          />
        ))}
      </div>
      <motion.span
        className="text-2xl font-black"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        aria-hidden="true"
      >
        ⟳
      </motion.span>
      <div className="relative h-32 w-16 rounded-[16px] border-2 border-ink bg-paper p-2">
        <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-ink/30" />
        <motion.div
          className="h-5 rounded-md border-2 border-ink bg-rose"
          animate={{ opacity: [0, 0, 1, 1, 0], y: [6, 6, 0, 0, 0] }}
          transition={{ duration: 3, repeat: Infinity, times: [0, 0.25, 0.35, 0.8, 1] }}
        />
        <div className="mt-1.5 h-5 rounded-md bg-lilac" />
        <div className="mt-1.5 h-5 rounded-md bg-lilac/60" />
      </div>
    </div>
  )
}

function JusticeArt() {
  return (
    <div className="flex h-full items-center justify-center gap-6 p-5">
      <motion.svg
        viewBox="0 0 80 70"
        className="w-28"
        fill="none"
        stroke="#3e2c3b"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M40 8 V60 M26 62 H54" />
        <motion.g animate={{ rotate: [-6, 6, -6] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} style={{ originX: '40px', originY: '14px' }}>
          <path d="M12 14 H68" />
          <path d="M12 14 L4 36 H20 Z" fill="#ffd36e" />
          <path d="M68 14 L60 36 H76 Z" fill="#ffd36e" />
        </motion.g>
        <circle cx="40" cy="8" r="4" fill="#fffdfa" />
      </motion.svg>
      <div className="space-y-2">
        {['Family law', 'Corporate', 'Property'].map((t, i) => (
          <motion.div
            key={t}
            className="flex items-center gap-2 rounded-xl border-2 border-ink bg-paper px-2.5 py-1"
            animate={{ x: [0, i === 1 ? 6 : 0, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.3 }}
          >
            <span className="size-4 rounded-full border-2 border-ink bg-lilac" />
            <span className="text-xs font-extrabold">{t}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function InvoiceArt() {
  return (
    <div className="flex h-full items-center justify-center p-5">
      <motion.div
        className="relative w-40 rounded-xl border-2 border-ink bg-paper p-3"
        animate={{ y: [6, -4, 6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <p className="text-[11px] font-extrabold tracking-wider uppercase">Sales tax invoice</p>
        {[80, 60, 70, 45].map((w, i) => (
          <div key={i} className="mt-2 h-1.5 rounded-full bg-ink/20" style={{ width: `${w}%` }} />
        ))}
        <div className="mt-3 flex items-end justify-between">
          <div className="grid size-10 grid-cols-4 gap-px border-2 border-ink p-0.5">
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className={(i * 7) % 3 ? 'bg-ink' : 'bg-paper'} />
            ))}
          </div>
          <motion.span
            className="rounded-md border-2 border-[#2f9e6e] px-1.5 text-xs font-black text-[#2f9e6e]"
            animate={{ scale: [0, 0, 1.25, 1], rotate: [-20, -20, -8, -8] }}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.35, 0.45, 0.55] }}
          >
            FBR ✓
          </motion.span>
        </div>
      </motion.div>
    </div>
  )
}

function SkinArt() {
  return (
    <div className="flex h-full items-center justify-center gap-4 p-4">
      <div className="relative h-40 w-24 overflow-hidden rounded-[22px] border-2 border-ink bg-paper">
        <div className="mx-auto mt-2 h-1.5 w-8 rounded-full bg-ink/30" />
        <svg viewBox="0 0 60 70" className="mx-auto mt-3 w-14" aria-hidden="true">
          <ellipse cx="30" cy="36" rx="20" ry="25" fill="#f6d6c4" stroke="#3e2c3b" strokeWidth="2" />
          <path d="M10 28 Q12 8 30 9 Q48 8 50 28 Q42 16 30 17 Q18 16 10 28 Z" fill="#2f1f29" />
          <circle cx="23" cy="36" r="1.8" fill="#3e2c3b" />
          <circle cx="37" cy="36" r="1.8" fill="#3e2c3b" />
          <circle cx="19" cy="45" r="1.4" fill="#d98c7a" />
          <circle cx="40" cy="43" r="1.2" fill="#d98c7a" />
          <path d="M26 49 Q30 51 34 49" stroke="#3e2c3b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </svg>
        <motion.div
          className="absolute inset-x-0 h-1 bg-rose shadow-[0_0_0_4px_rgba(246,169,193,0.35)]"
          animate={{ top: ['20%', '78%', '20%'] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-x-1.5 bottom-2 rounded-lg border-2 border-ink bg-blush px-1 py-0.5 text-center text-[9px] font-extrabold">
          analysing…
        </div>
      </div>
      <div className="space-y-2">
        {[
          ['Hydration', 72],
          ['Texture', 58],
          ['Pigmentation', 41],
        ].map(([k, v], i) => (
          <div key={k} className="w-32">
            <div className="flex justify-between text-xs font-extrabold">
              <span>{k}</span>
              <span>{v}%</span>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full border-2 border-ink bg-paper">
              <motion.div
                className="h-full bg-rose"
                initial={{ width: 0 }}
                whileInView={{ width: `${v}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.2 }}
              />
            </div>
          </div>
        ))}
        <motion.div
          className="sticker-sm w-32 rounded-xl bg-mint px-2 py-1.5 text-[11px] font-extrabold"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          ✦ after-treatment preview ready
        </motion.div>
      </div>
    </div>
  )
}

function AeoArt() {
  const sites = [
    { name: 'WordPress', color: 'bg-sky' },
    { name: 'Sanity', color: 'bg-blush' },
    { name: 'Shopify', color: 'bg-mint' },
  ]
  return (
    <div className="flex h-full items-center justify-center gap-2 p-4">
      <div className="w-28 rounded-2xl border-2 border-ink bg-paper p-2.5">
        <p className="text-[11px] font-extrabold tracking-wider uppercase">Portal</p>
        <div className="mt-2 space-y-1.5">
          {['Facts ✓', 'Draft ✓', 'Checks ✓'].map((t, i) => (
            <motion.div
              key={t}
              className="rounded-md bg-lilac px-2 py-1 text-[11px] font-extrabold"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 1, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, times: [0, 0.2, 0.8, 1] }}
            >
              {t}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="relative h-32 w-12">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute left-0 size-2.5 rounded-full bg-berry"
            style={{ top: `${18 + i * 32}%` }}
            animate={{ x: [0, 40], opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.35, ease: 'easeInOut' }}
          />
        ))}
        <svg viewBox="0 0 56 144" className="absolute inset-0 h-full w-full" fill="none" stroke="#3e2c3b" strokeWidth="2" strokeDasharray="4 4" aria-hidden="true">
          <path d="M0 72 C 28 72, 28 30, 56 30 M0 72 H56 M0 72 C 28 72, 28 114, 56 114" />
        </svg>
      </div>
      <div className="space-y-2.5">
        {sites.map((s) => (
          <div key={s.name} className={`sticker-sm rounded-xl px-3 py-1.5 text-xs font-extrabold ${s.color}`}>
            {s.name}
          </div>
        ))}
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-ink-soft">
          <span className="size-2 rounded-full bg-sage" /> Sentry → Slack
        </div>
      </div>
    </div>
  )
}

const art = {
  pathology: PathologyArt,
  research: ResearchArt,
  waiting: WaitingArt,
  booking: BookingArt,
  justice: JusticeArt,
  invoice: InvoiceArt,
  skin: SkinArt,
  aeo: AeoArt,
}

/* ---------- cards ---------- */

function useTilt(max = 10) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 200, damping: 18 })
  const sx = useTransform(mx, (v) => `${v * 100}%`)
  const sy = useTransform(my, (v) => `${v * 100}%`)
  const glow = useSpring(0, { stiffness: 200, damping: 25 })
  const shine = useMotionTemplate`radial-gradient(circle at ${sx} ${sy}, rgba(255,255,255,0.45), transparent 40%)`
  const onPointerMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
    glow.set(1)
  }
  const onPointerLeave = () => {
    mx.set(0.5)
    my.set(0.5)
    glow.set(0)
  }
  return { ref, rx, ry, shine: { background: shine, opacity: glow }, handlers: { onPointerMove, onPointerLeave } }
}

function TiltCard({ project, index }) {
  const { ref, rx, ry, shine, handlers } = useTilt(10)
  const Art = art[project.kind]
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 140, damping: 16, delay: (index % 3) * 0.1 }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={ref}
        {...handlers}
        style={{ rotateX: rx, rotateY: ry }}
        className={`sticker preserve-3d relative flex h-full flex-col overflow-hidden rounded-[30px] ${project.color}`}
      >
        <div className="h-48 border-b-2 border-ink bg-paper/60" style={{ transform: 'translateZ(30px)' }}>
          <Art />
        </div>
        <div className="flex flex-1 flex-col p-6" style={{ transform: 'translateZ(45px)' }}>
          <h3 className="soft-serif font-display text-2xl leading-tight font-bold">{project.name}</h3>
          <p className="mt-3 leading-relaxed font-semibold text-ink/85">{project.blurb}</p>
          <ul className="mt-4 space-y-1 font-extrabold">
            {project.wins.map((w) => (
              <li key={w}>☆ {w}</li>
            ))}
          </ul>
          <p className="mt-auto pt-5 text-sm font-bold text-ink-soft">{project.stack.join(' · ')}</p>
        </div>
        <motion.div className="pointer-events-none absolute inset-0" style={shine} />
      </motion.article>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="things I’ve built and shipped" title="Projects" color="#8fd3b6" />

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <TiltCard key={p.name} project={p} index={i} />
        ))}
      </div>

      <motion.div
        className="sticker mt-12 rounded-[30px] bg-ink p-6 text-cream md:p-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="font-hand text-2xl text-rose">and keeping it all safe</p>
        <p className="soft-serif mt-1 font-display text-3xl font-bold">Security & compliance I’ve delivered for clients</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {compliance.map((c, i) => (
            <motion.span
              key={c}
              className="rounded-full border-2 border-cream/80 px-4 py-1.5 text-sm font-extrabold"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 300, damping: 18 }}
            >
              {c}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
