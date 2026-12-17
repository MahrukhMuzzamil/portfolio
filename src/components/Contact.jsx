import { useState } from 'react'
import { motion } from 'motion/react'
import KawaiiText from './KawaiiText'
import { profile } from '../data'
import { scrollToId } from '../scroll'

function Field({ id, label, textarea, value, onChange }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <div className="group relative">
      <Tag
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder=" "
        rows={textarea ? 4 : undefined}
        className="peer w-full resize-none rounded-2xl border-2 border-ink bg-paper px-4 pt-6 pb-2 font-semibold outline-none transition-shadow focus:shadow-[4px_4px_0_#f6a9c1]"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-4 left-4 text-ink-soft transition-all peer-focus:top-1.5 peer-focus:text-xs peer-focus:font-extrabold peer-focus:text-berry peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-extrabold"
      >
        {label}
      </label>
    </div>
  )
}

export default function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const send = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Hello from ${name || 'your portfolio'} ✿`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(msg)}`
  }

  const links = [
    { label: 'Email', href: `mailto:${profile.email}`, color: 'bg-blush' },
    { label: 'LinkedIn', href: profile.linkedin, color: 'bg-sky' },
    { label: 'GitHub', href: profile.github, color: 'bg-lilac' },
    { label: 'CV (PDF)', href: profile.cv, color: 'bg-butter' },
  ]

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <div className="sticker relative overflow-hidden rounded-[44px] bg-blush p-8 md:p-14">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 animate-spin-slow rounded-full border-2 border-dashed border-ink/30" />
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="font-hand text-3xl text-berry">got an idea?</p>
            <h2 className="soft-serif font-display text-5xl leading-[1] font-black md:text-7xl">
              <KawaiiText text="Let’s make something lovely" />
            </h2>
            <p className="mt-5 max-w-md text-lg font-semibold">
              Platforms, AI features, a whole product from zero: I’d love to hear about it. I usually reply within a day.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className={`sticker-sm rounded-full px-5 py-2 font-extrabold ${l.color}`}
                  whileHover={{ y: -4, rotate: i % 2 ? 3 : -3 }}
                  whileTap={{ scale: 0.94 }}
                >
                  {l.label} ↗
                </motion.a>
              ))}
            </div>
          </div>

          <form onSubmit={send} className="sticker space-y-3 rounded-[30px] bg-cream p-5 md:p-6">
            <Field id="name" label="your name" value={name} onChange={setName} />
            <Field id="msg" label="what should we build?" textarea value={msg} onChange={setMsg} />
            <motion.button
              type="submit"
              className="w-full rounded-2xl border-2 border-ink bg-ink py-3 font-extrabold text-cream"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              send it my way ♡
            </motion.button>
          </form>
        </div>
      </div>

      <footer className="mt-16 flex flex-col items-center justify-between gap-4 text-sm font-bold text-ink-soft sm:flex-row">
        <p>designed &amp; built by {profile.first} {profile.last} · Lahore · 2026</p>
        <motion.button
          onClick={() => scrollToId('top')}
          className="sticker-sm rounded-full bg-paper px-4 py-1.5 text-ink"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          back to top ↑
        </motion.button>
      </footer>
    </section>
  )
}
