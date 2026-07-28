'use client'

// Seeded deterministic random — same result on every render, no hydration mismatch
function r(n: number) {
  const x = Math.sin(n + 1) * 43758.5453
  return x - Math.floor(x)
}

// Near skyline — key buildings; tops shifted down so sky is clearly visible
const NEAR = [
  { x: 0,    w: 95,  top: 482, wf: 0.52 },
  { x: 100,  w: 75,  top: 318, wf: 0.50 },
  { x: 180,  w: 58,  top: 498, wf: 0.53 },
  { x: 243,  w: 88,  top: 248, wf: 0.58 }, // tall tower L
  { x: 336,  w: 68,  top: 458, wf: 0.50 },
  { x: 409,  w: 102, top: 372, wf: 0.55 },
  { x: 516,  w: 63,  top: 518, wf: 0.48 },
  { x: 584,  w: 92,  top: 218, wf: 0.60 }, // tallest centerpiece
  { x: 681,  w: 78,  top: 388, wf: 0.53 },
  { x: 764,  w: 68,  top: 492, wf: 0.50 },
  { x: 837,  w: 98,  top: 268, wf: 0.56 }, // tall center-R
  { x: 940,  w: 72,  top: 448, wf: 0.51 },
  { x: 1017, w: 88,  top: 288, wf: 0.55 }, // tall tower R
  { x: 1110, w: 68,  top: 475, wf: 0.50 },
  { x: 1183, w: 92,  top: 348, wf: 0.53 },
  { x: 1280, w: 72,  top: 485, wf: 0.50 },
  { x: 1357, w: 88,  top: 398, wf: 0.52 },
]

// Mid-ground buildings — shifted down to stay below near building tops
const MID: [number, number, number][] = [
  [0,558,45],[48,538,40],[92,550,38],[134,522,52],[190,542,36],
  [230,516,50],[284,534,40],[328,550,36],[368,520,52],[424,512,44],
  [472,538,38],[514,524,50],[568,508,46],[618,530,40],[662,518,50],
  [716,542,36],[756,512,54],[814,526,44],[862,544,38],[904,510,52],
  [960,525,44],[1008,540,40],[1052,512,54],[1110,532,38],[1152,516,50],
  [1206,544,36],[1246,508,54],[1304,526,44],[1352,542,38],[1398,512,42],
]

export default function CitySVG() {
  return (
    <svg
      viewBox="0 0 1440 900"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        {/* Golden-hour sky: white at top (blends with navbar) → amber → deep red → near black */}
        <linearGradient id="cs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#ffffff" />
          <stop offset="10%"  stopColor="#fef4e4" />
          <stop offset="28%"  stopColor="#f8c860" />
          <stop offset="48%"  stopColor="#e87028" />
          <stop offset="65%"  stopColor="#963010" />
          <stop offset="82%"  stopColor="#481408" />
          <stop offset="100%" stopColor="#180604" />
        </linearGradient>
        {/* Sun glow */}
        <radialGradient id="cs-sun" cx="52%" cy="43%" r="38%">
          <stop offset="0%"   stopColor="rgba(255,190,60,0.52)" />
          <stop offset="55%"  stopColor="rgba(255,130,30,0.16)" />
          <stop offset="100%" stopColor="rgba(255,130,30,0)" />
        </radialGradient>
        {/* Ground */}
        <linearGradient id="cs-gnd" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#180c08" />
          <stop offset="100%" stopColor="#060402" />
        </linearGradient>
        <style>{`
          @keyframes cs-glow   { 0%,100%{opacity:.68} 50%{opacity:.90} }
          @keyframes cs-blink1 { 0%,44%,56%,100%{opacity:.90} 50%{opacity:.08} }
          @keyframes cs-blink2 { 0%,72%,82%,100%{opacity:.82} 77%{opacity:.05} }
          @keyframes cs-blink3 { 0%,28%,38%,100%{opacity:.86} 33%{opacity:.04} }
        `}</style>
      </defs>

      {/* Sky */}
      <rect width="1440" height="900" fill="url(#cs-sky)" />
      <rect width="1440" height="900" fill="url(#cs-sun)" />

      {/* Horizon shimmer */}
      <rect x="0" y="375" width="1440" height="18" fill="rgba(255,180,60,0.14)" />

      {/* FAR layer — hazy atmospheric silhouettes at horizon level */}
      <g fill="#9aabc0" opacity="0.35">
        {Array.from({ length: 60 }, (_, i) => {
          const x = Math.round(i * 24 + r(i * 3) * 6)
          const bh = Math.round(55 + r(i * 7) * 105)
          const y  = 900 - bh - Math.round(480 + r(i * 11) * 55)
          return (
            <rect key={i} x={x} y={y}
              width={Math.round(13 + r(i * 5) * 12)} height={900 - y} />
          )
        })}
      </g>

      {/* MID layer — medium buildings with warm/cool faces */}
      <g>
        {MID.map(([x, y, w], i) => {
          const ww = Math.round(w * (0.45 + r(i + 50) * 0.18))
          const cw = w - ww
          return (
            <g key={i}>
              <rect x={x} y={y} width={cw} height={900 - y} fill="#586878" />
              <rect x={x + cw} y={y} width={ww} height={900 - y} fill="#b07840"
                style={{
                  animation: `cs-glow ${3.8 + r(i) * 2.2}s ease-in-out infinite`,
                  animationDelay: `${r(i + 30) * 2.5}s`,
                }}
              />
              <rect x={x} y={y} width={w} height={3} fill="rgba(255,170,70,0.28)" />
            </g>
          )
        })}
      </g>

      {/* NEAR layer — main skyline with windows */}
      {NEAR.map(({ x, w, top, wf }, bi) => {
        const h    = 900 - top
        const cw   = Math.round(w * (1 - wf))
        const ww   = w - cw
        const rows = Math.floor(h / 18)
        const cCols = Math.max(1, Math.floor(cw / 14))
        const wCols = Math.max(1, Math.floor(ww / 14))
        return (
          <g key={bi}>
            {/* Shadow face */}
            <rect x={x} y={top} width={cw} height={h} fill="#344050" />
            {/* Sunlit face — pulsing warm glow */}
            <rect x={x + cw} y={top} width={ww} height={h} fill="#a07038"
              style={{
                animation: `cs-glow ${4.2 + r(bi) * 2}s ease-in-out infinite`,
                animationDelay: `${r(bi + 10) * 3}s`,
              }}
            />
            {/* Roof cap highlight */}
            <rect x={x} y={top} width={w} height={5} fill="rgba(255,200,90,0.50)" />
            {/* Spire on tall buildings */}
            {top < 360 && (
              <rect
                x={x + Math.round(w * 0.45)} y={top - Math.round(28 + r(bi * 7) * 38)}
                width={4} height={Math.round(28 + r(bi * 7) * 38)}
                fill="#2a3848" opacity={0.9}
              />
            )}
            {/* Shadow-side windows */}
            {Array.from({ length: rows }, (_, ry) =>
              Array.from({ length: cCols }, (_, cx) => {
                const s   = bi * 1000 + ry * 50 + cx
                const lit = r(s) > 0.38
                const blink = r(s + 500) > 0.92
                const anim  = blink ? `cs-blink${1 + (cx % 3)}` : undefined
                return (
                  <rect key={`c${ry}-${cx}`}
                    x={x + 3 + cx * 14} y={top + 5 + ry * 18}
                    width={8} height={11}
                    fill={lit ? '#f8d060' : '#1a2438'}
                    opacity={lit ? 0.90 : 0.65}
                    style={anim ? {
                      animation: `${anim} ${4.5 + r(s) * 3}s step-end infinite`,
                      animationDelay: `${r(s + 200) * 5}s`,
                    } : undefined}
                  />
                )
              })
            )}
            {/* Sunlit-side windows */}
            {Array.from({ length: rows }, (_, ry) =>
              Array.from({ length: wCols }, (_, cx) => {
                const s   = bi * 1000 + ry * 50 + cx + 300
                const lit = r(s) > 0.26
                return (
                  <rect key={`w${ry}-${cx}`}
                    x={x + cw + 3 + cx * 14} y={top + 5 + ry * 18}
                    width={8} height={11}
                    fill={lit ? '#ffd058' : '#201208'}
                    opacity={lit ? 0.94 : 0.58}
                  />
                )
              })
            )}
          </g>
        )
      })}

      {/* Ground */}
      <rect x="0" y="812" width="1440" height="88" fill="url(#cs-gnd)" />
      {/* Ambient city light glow on ground */}
      <rect x="0" y="768" width="1440" height="88"
        fill="rgba(180,80,20,0.18)"
        style={{ animation: 'cs-glow 7s ease-in-out infinite' }}
      />
    </svg>
  )
}
