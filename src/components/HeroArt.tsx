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
