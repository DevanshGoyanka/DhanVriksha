import { useId } from 'react'

type Leaf = { x: number; y: number; r: number; s: number }

// Deterministic canopy: leaves scattered (seeded) inside a dome, denser at the rim.
function buildLeaves(): Leaf[] {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const cx = 60
  const cy = 44
  const leaves: Leaf[] = []
  const rings: [number, number][] = [
    [45, 30],
    [37, 24],
    [28, 18],
    [19, 12],
    [10, 6],
  ]
  rings.forEach(([radius, count]) => {
    for (let i = 0; i < count; i++) {
      const deg = -18 + (216 * (i + rand() * 0.8)) / count
      const rad = (deg * Math.PI) / 180
      const rr = radius + (rand() - 0.5) * 6
      leaves.push({
        x: cx + rr * Math.cos(rad),
        y: cy - rr * Math.sin(rad) * 0.78 + (rand() - 0.5) * 3,
        r: rand() * 180,
        s: 0.75 + rand() * 0.5,
      })
    }
  })
  return leaves
}

const LEAVES = buildLeaves()

export default function TreeMark({ className, title = 'DhanVriksha tree emblem' }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, '')
  const gold = `gold-${id}`
  const goldDark = `golddark-${id}`
  return (
    <svg className={className} viewBox="0 0 120 112" {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe58a" />
          <stop offset="0.55" stopColor="#e0b02b" />
          <stop offset="1" stopColor="#a87910" />
        </linearGradient>
        <linearGradient id={goldDark} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a520" />
          <stop offset="1" stopColor="#8a6309" />
        </linearGradient>
      </defs>
      {/* branches */}
      <g fill="none" stroke={`url(#${goldDark})`} strokeLinecap="round">
        <path d="M60 92 C60 80 59 70 60 58" strokeWidth="6" />
        <path d="M60 66 C52 60 44 54 34 44" strokeWidth="3" />
        <path d="M60 64 C68 58 76 52 86 43" strokeWidth="3" />
        <path d="M60 60 C56 50 52 40 47 28" strokeWidth="2.4" />
        <path d="M60 60 C64 50 68 40 73 28" strokeWidth="2.4" />
        <path d="M60 58 L60 20" strokeWidth="2.2" />
        <path d="M46 52 C38 50 30 50 22 50" strokeWidth="1.8" />
        <path d="M74 52 C82 50 90 50 98 50" strokeWidth="1.8" />
      </g>
      {/* canopy */}
      <g fill={`url(#${gold})`} stroke="#8a6309" strokeWidth="0.35">
        {LEAVES.map((l, i) => (
          <path
            key={i}
            d="M-5 0 Q0 -3.4 5 0 Q0 3.4 -5 0 Z"
            transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.r.toFixed(1)}) scale(${l.s.toFixed(2)})`}
          />
        ))}
      </g>
      {/* roots */}
      <g fill="none" stroke={`url(#${goldDark})`} strokeLinecap="round" strokeWidth="1.8">
        <path d="M60 90 C54 96 44 100 30 104" />
        <path d="M60 90 C57 98 52 104 46 109" />
        <path d="M60 90 C63 98 68 104 74 109" />
        <path d="M60 90 C66 96 76 100 90 104" />
        <path d="M60 91 L60 108" />
      </g>
      <path d="M18 96 Q60 84 102 96" fill="none" stroke={`url(#${gold})`} strokeWidth="1.4" />
    </svg>
  )
}
