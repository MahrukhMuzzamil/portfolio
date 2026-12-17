const rowA = ['Django', 'React', 'AWS', 'Docker', 'CI/CD', 'Langfuse', 'FastAPI', 'PostgreSQL', 'Celery', 'Flutter', 'TensorFlow']
const rowB = ['end to end', 'production first', 'AI inside', 'pretty pixels', 'founding engineer', 'Lahore → the world']
const glyphs = ['✿', '♡', '☆', '☁']

function Row({ items, className, animation }) {
  const doubled = [...items, ...items]
  return (
    <div className={`flex overflow-hidden border-y-2 border-ink py-3 ${className}`}>
      <div className={`flex shrink-0 ${animation} items-center gap-6 pr-6 hover:[animation-play-state:paused]`}>
        {doubled.map((w, i) => (
          <span key={i} className="flex items-center gap-6 whitespace-nowrap">
            <span className="soft-serif font-display text-2xl font-bold md:text-3xl">{w}</span>
            <span className="text-xl">{glyphs[i % glyphs.length]}</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="relative my-10 py-8" aria-hidden="true">
      <div className="-rotate-2">
        <Row items={rowA} className="bg-blush" animation="animate-marquee" />
      </div>
      <div className="mt-[-14px] rotate-1">
        <Row items={rowB} className="bg-lilac" animation="animate-marquee-rev" />
      </div>
    </div>
  )
}
