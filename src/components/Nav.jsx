import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'motion/react'
import { scrollToId } from '../scroll'

const links = [
  { id: 'about', label: 'about' },
  { id: 'impact', label: 'impact' },
  { id: 'work', label: 'work' },
  { id: 'projects', label: 'projects' },
  { id: 'skills', label: 'skills' },
  { id: 'awards', label: 'awards' },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hovered, setHovered] = useState(null)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToId(id)
  }

  return (
    <motion.header
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20, delay: 0.2 }}
    >
      <nav
        className={`flex w-full max-w-4xl items-center justify-between rounded-full bg-paper/90 px-3 py-2 backdrop-blur transition-[box-shadow] duration-300 ${
          scrolled ? 'sticker' : 'border-2 border-ink'
        }`}
      >
        <a href="#top" onClick={go('top')} className="group flex items-center gap-2 pl-1">
          <img
            src="/mm-monogram.svg"
            alt=""
            className="size-9 transition-transform duration-300 group-hover:-rotate-6"
          />
          <span className="soft-serif font-display text-lg font-bold whitespace-nowrap">
            mahrukh<span className="hidden sm:inline"> muzzamil</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
          {links.map((l) => (
            <li key={l.id} className="relative">
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                onMouseEnter={() => setHovered(l.id)}
                className="relative z-10 block px-4 py-1.5 text-sm font-bold"
              >
                {l.label}
              </a>
              {hovered === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-lilac"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={go('contact')}
            className="contact-btn rounded-full border-2 border-ink bg-ink px-4 py-1.5 text-sm font-bold whitespace-nowrap text-cream transition-transform hover:-rotate-2 active:scale-95"
          >
            say hi ✿
          </a>
          <button
            className="grid size-9 place-items-center rounded-full border-2 border-ink bg-butter lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <span className="text-lg leading-none">{open ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="sticker absolute top-16 right-4 left-4 rounded-3xl bg-paper p-3 lg:hidden"
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
          >
            {links.map((l, i) => (
              <motion.li key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
                <a href={`#${l.id}`} onClick={go(l.id)} className="block rounded-2xl px-4 py-3 font-bold hover:bg-blush">
                  {l.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
