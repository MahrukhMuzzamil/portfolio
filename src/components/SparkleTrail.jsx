import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const glyphs = ['♡', '✿', '☆', '✦']
const colors = ['#f6a9c1', '#bba8f0', '#8fd3b6', '#ffc94d']

/** A few tiny hearts and stars that trail behind the cursor (mouse only). */
export default function SparkleTrail() {
  const reduce = useReducedMotion()
  const [bits, setBits] = useState([])
  const last = useRef(0)
  const id = useRef(0)

  useEffect(() => {
    if (reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e) => {
      const now = performance.now()
      if (now - last.current < 70) return
      last.current = now
      const k = id.current++
      setBits((b) => [...b.slice(-14), { k, x: e.clientX, y: e.clientY, g: glyphs[k % 4], c: colors[k % 4], r: (k * 47) % 60 - 30 }])
      setTimeout(() => setBits((b) => b.filter((x) => x.k !== k)), 900)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]" aria-hidden="true">
      <AnimatePresence>
        {bits.map((b) => (
          <motion.span
            key={b.k}
            className="absolute text-base font-black"
            style={{ left: b.x, top: b.y, color: b.c }}
            initial={{ opacity: 1, scale: 0.4, x: '-50%', y: '-50%', rotate: 0 }}
            animate={{ opacity: 0, scale: 1.1, y: '30%', rotate: b.r }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          >
            {b.g}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
