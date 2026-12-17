import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import SectionTitle from './SectionTitle'
import { experience, profile } from '../data'
import { lockScroll, scrollByPx, scrollToId } from '../scroll'

/*
 * A pastel take on the "card tunnel" gallery: a long hall with the
 * experience cards hung on both walls. Scrolling walks the camera
 * down the hall while a little girl strolls ahead of you.
 */

const GAP = 720 // distance between cards along the hall
const CARD_W = 440

function useViewport() {
  const [vp, setVp] = useState(() => ({
    w: typeof window === 'undefined' ? 1280 : window.innerWidth,
    h: typeof window === 'undefined' ? 800 : window.innerHeight,
  }))
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return vp
}

function place(x, y, z, ry = 0, rx = 0) {
  return `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${ry}deg) rotateX(${rx}deg)`
}

function ExpCard({ item, full = false }) {
  return (
    <div className={`sticker relative h-full w-full rounded-[28px] p-7 ${item.color}`}>
      <span className={`tape ${item.tape}`} />
      <div className="flex items-start justify-between gap-3">
        <p className="font-hand text-2xl leading-none text-berry">{item.dates}</p>
        {item.current && (
          <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 text-xs font-extrabold">now ✿</span>
        )}
      </div>
      <h3 className="soft-serif mt-3 font-display text-3xl leading-tight font-bold">{item.role}</h3>
      <p className="mt-1 font-extrabold">{item.company}</p>
      <p className="text-sm font-semibold text-ink-soft">{item.place}</p>
      <ul className="mt-4 space-y-2 text-[15px] leading-snug font-semibold">
        {(full ? item.points : item.points.slice(0, 3)).map((p) => (
          <li key={p} className="flex gap-2">
            <span className="text-berry">♡</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CardModal({ index, onClose, onStep }) {
  const item = index === null ? null : experience[index]
  useEffect(() => {
    if (index === null) return
    lockScroll(true)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [index, onClose, onStep])

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          key="backdrop"
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.role} at ${item.company}`}
        >
          <div className="relative w-full max-w-xl" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.85, rotate: -3, y: 30 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <ExpCard item={item} full />
              </motion.div>
            </AnimatePresence>
            <div className="mt-5 flex items-center justify-between">
              <button
                onClick={() => onStep(-1)}
                className="sticker-sm rounded-full bg-paper px-4 py-2 text-sm font-extrabold"
                aria-label="Previous role"
              >
                ← newer
              </button>
              <span className="rounded-full bg-paper/90 px-3 py-1 text-sm font-extrabold">
                {index + 1} / {experience.length}
              </span>
              <button
                onClick={() => onStep(1)}
                className="sticker-sm rounded-full bg-paper px-4 py-2 text-sm font-extrabold"
                aria-label="Next role"
              >
                older →
              </button>
            </div>
            <button
              onClick={onClose}
              className="sticker-sm absolute -top-4 -right-4 grid size-10 place-items-center rounded-full bg-rose text-xl font-black"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

function useCardModal() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + experience.length) % experience.length)),
    [],
  )
  return { open, setOpen, modal: <CardModal index={open} onClose={close} onStep={step} /> }
}

function HungCard({ item, index, sceneZ, half, floorY, onOpen }) {
  const side = index % 2 === 0 ? -1 : 1
  const z = -(index + 1) * GAP
  const x = side * (half - 150)
  // fade cards in from the far end and out once we've walked past
  const opacity = useTransform(sceneZ, (s) => {
    const rel = z + s
    if (rel > 520) return 0
    if (rel > 260) return 1 - (rel - 260) / 260
    if (rel < -GAP * 4.2) return 0
    if (rel < -GAP * 3.2) return (rel + GAP * 4.2) / GAP
    return 1
  })
  return (
    <motion.div
      className="absolute top-0 left-0"
      style={{
        width: CARD_W,
        height: 470,
        opacity,
        transform: place(x, -floorY * 0.12, z, side * -58),
      }}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        className="block h-full w-full cursor-pointer text-left transition-transform duration-300 hover:-translate-y-3"
        aria-label={`Open ${item.role} at ${item.company}`}
      >
        <ExpCard item={item} />
      </button>
    </motion.div>
  )
}

function Walker({ progress }) {
  const phase = useTransform(progress, (v) => Math.sin(v * 140))
  const legL = useTransform(phase, (p) => p * 22)
  const legR = useTransform(phase, (p) => -p * 22)
  const armL = useTransform(phase, (p) => -p * 18)
  const armR = useTransform(phase, (p) => p * 18)
  const bob = useTransform(phase, (p) => -Math.abs(p) * 5)
  const scale = useTransform(progress, [0, 1], [1, 0.72])

  // grab her and drag: up walks deeper into the hall, down walks back
  const [grabbed, setGrabbed] = useState(false)
  const lastY = useRef(0)
  const onPointerDown = (e) => {
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    lastY.current = e.clientY
    setGrabbed(true)
  }
  const onPointerMove = (e) => {
    if (!grabbed) return
    const dy = e.clientY - lastY.current
    lastY.current = e.clientY
    scrollByPx(-dy * 6)
  }
  const onPointerUp = () => setGrabbed(false)

  return (
    <div className="absolute bottom-[3vh] left-1/2 -translate-x-1/2">
      <motion.span
        className="pointer-events-none absolute -top-6 left-full ml-1 font-hand text-xl whitespace-nowrap text-ink-soft"
        animate={{ y: [0, -5, 0], opacity: grabbed ? 0 : 1 }}
        transition={{ y: { duration: 1.6, repeat: Infinity } }}
      >
        grab me &amp; drag ↑
      </motion.span>
    <motion.svg
      viewBox="0 0 120 200"
      className={`h-[24vh] min-h-36 touch-none select-none ${grabbed ? 'cursor-grabbing' : 'cursor-grab'}`}
      style={{ y: bob, scale: grabbed ? 1.06 : scale, originY: 1 }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="slider"
      aria-label="Drag to walk through the hall"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress.get() * 100)}
    >
      <ellipse cx="60" cy="194" rx="34" ry="6" fill="#3e2c3b" opacity="0.15" />
      {/* legs */}
      <motion.g style={{ rotate: legL, transformBox: 'fill-box', originX: 0.5, originY: 0 }}>
        <rect x="42" y="132" width="13" height="52" rx="6.5" fill="#ffe2d2" stroke="#3e2c3b" strokeWidth="2.5" />
        <rect x="40" y="176" width="17" height="10" rx="5" fill="#f6a9c1" stroke="#3e2c3b" strokeWidth="2.5" />
      </motion.g>
      <motion.g style={{ rotate: legR, transformBox: 'fill-box', originX: 0.5, originY: 0 }}>
        <rect x="65" y="132" width="13" height="52" rx="6.5" fill="#ffe2d2" stroke="#3e2c3b" strokeWidth="2.5" />
        <rect x="63" y="176" width="17" height="10" rx="5" fill="#f6a9c1" stroke="#3e2c3b" strokeWidth="2.5" />
      </motion.g>
      {/* arms */}
      <motion.g style={{ rotate: armL, transformBox: 'fill-box', originX: 0.5, originY: 0 }}>
        <rect x="27" y="86" width="12" height="46" rx="6" fill="#c9b6f5" stroke="#3e2c3b" strokeWidth="2.5" />
        <circle cx="33" cy="134" r="6" fill="#ffe2d2" stroke="#3e2c3b" strokeWidth="2.5" />
      </motion.g>
      <motion.g style={{ rotate: armR, transformBox: 'fill-box', originX: 0.5, originY: 0 }}>
        <rect x="81" y="86" width="12" height="46" rx="6" fill="#c9b6f5" stroke="#3e2c3b" strokeWidth="2.5" />
        <circle cx="87" cy="134" r="6" fill="#ffe2d2" stroke="#3e2c3b" strokeWidth="2.5" />
      </motion.g>
      {/* sweater dress */}
      <path d="M36 86 Q60 76 84 86 L92 146 Q60 154 28 146 Z" fill="#c9b6f5" stroke="#3e2c3b" strokeWidth="2.5" strokeLinejoin="round" />
      {/* long hair from behind */}
      <path d="M30 52 Q30 18 60 16 Q90 18 90 52 L92 104 Q60 114 28 104 Z" fill="#4a2c3d" stroke="#3e2c3b" strokeWidth="2.5" />
      {/* buns + scrunchies */}
      <circle cx="35" cy="20" r="13" fill="#4a2c3d" stroke="#3e2c3b" strokeWidth="2.5" />
      <circle cx="85" cy="20" r="13" fill="#4a2c3d" stroke="#3e2c3b" strokeWidth="2.5" />
      <path d="M40 30 Q44 26 48 32" stroke="#f6a9c1" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M80 30 Q76 26 72 32" stroke="#f6a9c1" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* tiny star clip */}
      <path d="M84 48 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 Z" fill="#ffd36e" stroke="#3e2c3b" strokeWidth="1.5" strokeLinejoin="round" />
    </motion.svg>
    </div>
  )
}

function Hall() {
  const ref = useRef(null)
  const { setOpen, modal } = useCardModal()
  const { w, h } = useViewport()
  const half = Math.min(700, Math.max(520, w * 0.42))
  const floorY = h * 0.46
  const n = experience.length
  const length = (n + 2) * GAP + 1200
  const travel = n * GAP + 120

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const sceneZ = useTransform(progress, [0, 1], [0, travel])
  const transform = useTransform(sceneZ, (z) => `translate3d(0,0,${z}px)`)

  const [room, setRoom] = useState(1)
  useMotionValueEvent(progress, 'change', (v) => setRoom(Math.min(n, Math.max(1, Math.round(v * n + 0.4)))))

  const wallZ = -length / 2 + 600

  return (
    <div ref={ref} style={{ height: `${n * 85 + 120}vh` }} className="relative">
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: '900px', perspectiveOrigin: '50% 42%' }}>
        {/* soft sky at the end of the hall */}
        <div className="absolute inset-0 bg-[linear-gradient(#fff8f1,#ffe9f0_55%,#efe7ff)]" />

        <motion.div className="preserve-3d absolute top-1/2 left-1/2" style={{ transform }}>
          {/* floor */}
          <div
            className="absolute top-0 left-0 border-x-2 border-ink/20"
            style={{
              width: half * 2,
              height: length,
              transform: place(0, floorY, wallZ, 0, 90),
              backgroundColor: '#f3ecff',
              backgroundImage:
                'linear-gradient(45deg, #e6dcff 25%, transparent 25%, transparent 75%, #e6dcff 75%), linear-gradient(45deg, #e6dcff 25%, transparent 25%, transparent 75%, #e6dcff 75%)',
              backgroundSize: '120px 120px',
              backgroundPosition: '0 0, 60px 60px',
            }}
          />
          {/* ceiling */}
          <div
            className="absolute top-0 left-0"
            style={{
              width: half * 2,
              height: length,
              transform: place(0, -floorY * 1.25, wallZ, 0, 90),
              background: 'repeating-linear-gradient(0deg, #fffdfa 0 160px, #ffe9f0 160px 172px)',
            }}
          />
          {/* walls */}
          {[-1, 1].map((s) => (
            <div
              key={s}
              className="absolute top-0 left-0"
              style={{
                width: length,
                height: floorY * 2.25,
                transform: `${place(s * half, -floorY * 0.125, wallZ, 90)}`,
                background:
                  s < 0
                    ? 'repeating-linear-gradient(90deg, #ffe4ec 0 70px, #ffd9e3 70px 140px)'
                    : 'repeating-linear-gradient(90deg, #e9fbf2 0 70px, #d6f3e6 70px 140px)',
              }}
            />
          ))}

          {experience.map((item, i) => (
            <HungCard key={item.role + item.dates} item={item} index={i} sceneZ={sceneZ} half={half} floorY={floorY} onOpen={setOpen} />
          ))}

          {/* end of the hall: an invitation */}
          <div
            className="absolute top-0 left-0"
            style={{ width: 620, height: 380, transform: place(0, -floorY * 0.15, -(n + 1) * GAP - 200) }}
          >
            <div className="sticker grid h-full w-full place-items-center rounded-[36px] bg-paper p-10 text-center">
              <div>
                <p className="font-hand text-3xl text-berry">the next room is empty…</p>
                <p className="soft-serif mt-2 font-display text-5xl leading-tight font-black">could it be yours?</p>
                <button
                  onClick={() => scrollToId('contact')}
                  className="sticker mt-6 rounded-full bg-rose px-7 py-3 text-lg font-extrabold transition-transform hover:-rotate-2"
                >
                  let’s talk ✿
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <Walker progress={progress} />

        {/* HUD */}
        <div className="absolute top-24 left-1/2 flex -translate-x-1/2 flex-col items-center text-center">
          <p className="font-hand text-2xl text-berry">the hall of work</p>
          <p className="sticker-sm mt-1 rounded-full bg-paper px-4 py-1 text-sm font-extrabold">
            room {room} of {n} · click a card to open it
          </p>
        </div>
        <div className="absolute right-6 bottom-6 left-6 mx-auto h-2 max-w-md overflow-hidden rounded-full border-2 border-ink bg-paper">
          <motion.div className="h-full origin-left bg-rose" style={{ scaleX: progress }} />
        </div>
      </div>
      {modal}
    </div>
  )
}

function StackedList() {
  const { setOpen, modal } = useCardModal()
  return (
    <div className="mx-auto mt-12 grid max-w-xl gap-10 px-5">
      {modal}
      {experience.map((item, i) => (
        <motion.button
          type="button"
          onClick={() => setOpen(i)}
          className="block w-full text-left"
          key={item.role + item.dates}
          initial={{ opacity: 0, y: 40, rotate: i % 2 ? 3 : -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1 : -1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
        >
          <ExpCard item={item} />
        </motion.button>
      ))}
    </div>
  )
}

export default function CardTunnel() {
  const reduce = useReducedMotion()
  const { w } = useViewport()
  const tunnel = !reduce && w >= 900

  return (
    <section id="work" className="relative pt-16">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="where I’ve been" title="Experience" color="#bba8f0" />
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          {tunnel
            ? 'Take a little walk with me. Scroll, or grab the girl and drag her up. Click any card to open it.'
            : `${experience.length} roles, from my first internships to ${profile.role}. Tap one to open it.`}
        </p>
      </div>
      {tunnel ? <Hall /> : <StackedList />}
    </section>
  )
}
