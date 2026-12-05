import TreeMark from './TreeMark'

/** Left side of the hero: golden tree rising between growth bars. */
export function HeroEmblem() {
  const leftBars = [70, 95, 120, 150, 175]
  const rightBars = [60, 85, 115, 150, 190]
  return (
    <div className="emblem">
      <svg className="emblem__art" viewBox="0 0 560 300" aria-hidden>
        <defs>
          <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c8f25a" />
            <stop offset="0.5" stopColor="#3dae37" />
            <stop offset="1" stopColor="#0d5a22" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="arrow" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#f6cf45" stopOpacity="0" />
            <stop offset="0.5" stopColor="#f6cf45" />
            <stop offset="1" stopColor="#fff0a8" />
          </linearGradient>
          <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ffd84d" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd84d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="280" cy="250" rx="230" ry="60" fill="url(#glow)" />
        {leftBars.map((h, i) => (
          <rect key={`l${i}`} x={20 + i * 34} y={260 - h} width="22" height={h} rx="2" fill="url(#bar)" />
        ))}
        {rightBars.map((h, i) => (
          <rect key={`r${i}`} x={378 + i * 34} y={260 - h} width="22" height={h} rx="2" fill="url(#bar)" />
        ))}
        <path d="M360 230 C420 200 470 140 515 62" fill="none" stroke="url(#arrow)" strokeWidth="9" strokeLinecap="round" />
        <path d="M494 62 L528 38 L524 80 Z" fill="#fff0a8" />
        <path d="M60 262 Q280 205 500 262" fill="none" stroke="#f1c232" strokeOpacity="0.85" strokeWidth="2.5" />
        <svg x="160" y="0" width="240" height="250">
          <TreeMark />
        </svg>
      </svg>
      <p className="emblem__name">DhanVriksha</p>
      <p className="emblem__sub">
        <span aria-hidden /> Financial Services <span aria-hidden />
      </p>
      <p className="emblem__tag">Growing Wealth. Securing Futures.</p>
    </div>
  )
}

function Stack({ x, coins, base, sprout }: { x: number; coins: number; base: number; sprout: number }) {
  const w = 84
  const ch = 9
  const rx = w / 2
  const ry = 9
  const cx = x + rx
  const top = base - coins * ch
  const parts = []
  for (let i = 0; i < coins; i++) {
    const yb = base - i * ch
    parts.push(<ellipse key={`e${i}`} cx={cx} cy={yb} rx={rx} ry={ry} fill="url(#coinSide)" stroke="#7a5506" strokeWidth="0.8" />)
    parts.push(<rect key={`r${i}`} x={x} y={yb - ch} width={w} height={ch} fill="url(#coinSide)" />)
  }
  return (
    <g>
      {parts}
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="url(#coinFace)" stroke="#9c7209" strokeWidth="0.8" />
      <ellipse cx={cx} cy={top} rx={rx - 8} ry={ry - 3} fill="none" stroke="#b88a12" strokeWidth="1" />
      <path d={`M${cx - 14} ${top - 2} Q${cx} ${top - 10} ${cx + 14} ${top - 2}`} fill="#3b2a12" opacity="0.85" />
      {/* sprout */}
      <path d={`M${cx} ${top - 4} C${cx - 2} ${top - sprout * 0.5} ${cx + 2} ${top - sprout * 0.8} ${cx} ${top - sprout}`} stroke="#4c9a24" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d={`M${cx} ${top - sprout * 0.85} C${cx - sprout * 0.25} ${top - sprout * 1.25} ${cx - sprout * 0.9} ${top - sprout * 1.15} ${cx - sprout * 0.95} ${top - sprout * 1.05} C${cx - sprout * 0.7} ${top - sprout * 0.8} ${cx - sprout * 0.25} ${top - sprout * 0.75} ${cx} ${top - sprout * 0.85} Z`} fill="url(#leaf)" />
      <path d={`M${cx} ${top - sprout * 0.95} C${cx + sprout * 0.25} ${top - sprout * 1.4} ${cx + sprout * 0.9} ${top - sprout * 1.35} ${cx + sprout} ${top - sprout * 1.25} C${cx + sprout * 0.75} ${top - sprout * 0.95} ${cx + sprout * 0.3} ${top - sprout * 0.85} ${cx} ${top - sprout * 0.95} Z`} fill="url(#leaf)" />
    </g>
  )
}

/** Right side of the hero: coin stacks growing with sprouts on soil. */
export function CoinStacks() {
  const base = 320
  const stacks = [
    { coins: 4, sprout: 26 },
    { coins: 8, sprout: 30 },
    { coins: 13, sprout: 34 },
    { coins: 18, sprout: 40 },
    { coins: 25, sprout: 52 },
  ]
  return (
    <svg className="coins" viewBox="0 0 520 360" aria-hidden>
      <defs>
        <linearGradient id="coinSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a6b07" />
          <stop offset="0.35" stopColor="#f5cd4c" />
          <stop offset="0.6" stopColor="#ffe38a" />
          <stop offset="1" stopColor="#a87a0e" />
        </linearGradient>
        <radialGradient id="coinFace" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#fff1b0" />
          <stop offset="0.6" stopColor="#efc443" />
          <stop offset="1" stopColor="#b6860f" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6ec5c" />
          <stop offset="1" stopColor="#3f9a22" />
        </linearGradient>
        <radialGradient id="soil" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#4a3320" />
          <stop offset="0.6" stopColor="#2c1d10" stopOpacity="0.9" />
          <stop offset="1" stopColor="#1b120a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="270" cy="334" rx="290" ry="34" fill="url(#soil)" />
      {stacks.map((s, i) => (
        <Stack key={i} x={14 + i * 100} coins={s.coins} base={base - i * 4} sprout={s.sprout} />
      ))}
      <ellipse cx="260" cy="342" rx="250" ry="20" fill="url(#soil)" />
      {Array.from({ length: 48 }, (_, i) => (
        <circle key={i} cx={60 + ((i * 53) % 420)} cy={330 + ((i * 17) % 18)} r={1 + (i % 3) * 0.6} fill="#6b4c2e" opacity="0.7" />
      ))}
    </svg>
  )
}

/** About section: a young tree held over soil, in a gold-framed green panel. */
export function SaplingArt() {
  return (
    <svg className="sapling" viewBox="0 0 400 320" aria-hidden>
      <defs>
        <radialGradient id="sunlight" cx="0.55" cy="0.25" r="0.75">
          <stop offset="0" stopColor="#fff6c4" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#9ccb5a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0b4a1d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd14f" />
          <stop offset="1" stopColor="#2f7d23" />
        </linearGradient>
        <linearGradient id="earth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3320" />
          <stop offset="1" stopColor="#1e130a" />
        </linearGradient>
      </defs>
      <rect width="400" height="320" fill="url(#sunlight)" />
      <path d="M200 205 C198 180 202 160 200 130" stroke="#5b3b1f" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M200 165 C185 150 172 145 160 138 M200 155 C214 140 228 136 240 128" stroke="#5b3b1f" strokeWidth="4" fill="none" strokeLinecap="round" />
      <g fill="url(#crown)">
        <circle cx="200" cy="100" r="46" />
        <circle cx="160" cy="118" r="32" />
        <circle cx="242" cy="114" r="34" />
        <circle cx="180" cy="80" r="30" />
        <circle cx="224" cy="78" r="30" />
      </g>
      <g fill="#c4ee7a" opacity="0.35">
        <circle cx="188" cy="76" r="12" />
        <circle cx="226" cy="92" r="9" />
        <circle cx="160" cy="108" r="8" />
      </g>
      {/* ground */}
      <path d="M0 214 Q200 186 400 214 L400 320 L0 320 Z" fill="url(#earth)" />
      <path d="M0 222 Q200 196 400 222" fill="none" stroke="#f4c430" strokeWidth="3" />
      {/* golden roots below ground */}
      <g fill="none" stroke="#f4c430" strokeLinecap="round" opacity="0.9">
        <path d="M200 205 C196 236 170 256 128 276" strokeWidth="3" />
        <path d="M200 205 C204 236 230 256 272 276" strokeWidth="3" />
        <path d="M200 205 C199 240 196 270 200 306" strokeWidth="3.5" />
        <path d="M188 238 C172 252 160 262 150 300" strokeWidth="2" />
        <path d="M212 238 C228 252 240 262 250 300" strokeWidth="2" />
        <path d="M160 262 C140 268 110 268 84 262" strokeWidth="1.6" />
        <path d="M240 262 C260 268 290 268 316 262" strokeWidth="1.6" />
      </g>
    </svg>
  )
}
