import { useId } from 'react'

export function Cloud({ width = 380, variant = 'warm' }: { width?: number; variant?: 'warm' | 'cool' | 'mixed' }) {
  const id = useId()
  const fills = variant === 'cool'
    ? { a: '#c9c6df', b: '#b3afd1', c: '#a6a4cd' }
    : variant === 'mixed'
    ? { a: '#f4d6b8', b: '#d6c2db', c: '#b4b0d4' }
    : { a: '#f6e2c4', b: '#f3c69e', c: '#e8b58a' }
  return (
    <svg viewBox="0 0 400 240" width={width} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-a`} cx="35%" cy="50%" r="70%"><stop offset="0%" stopColor={fills.a} /><stop offset="65%" stopColor={fills.b} stopOpacity="0.85" /><stop offset="100%" stopColor={fills.c} stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-b`} cx="70%" cy="55%" r="55%"><stop offset="0%" stopColor={fills.a} stopOpacity="0.95" /><stop offset="80%" stopColor={fills.c} stopOpacity="0" /></radialGradient>
        <filter id={`${id}-stipple`}><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0 0.21  0 0 0 0.7 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
        <filter id={`${id}-soft`}><feGaussianBlur stdDeviation="0.4" /></filter>
      </defs>
      <g filter={`url(#${id}-soft)`}>
        <ellipse cx="130" cy="140" rx="120" ry="65" fill={`url(#${id}-a)`} />
        <ellipse cx="240" cy="120" rx="100" ry="55" fill={`url(#${id}-b)`} />
        <ellipse cx="180" cy="100" rx="80" ry="45" fill={`url(#${id}-a)`} opacity="0.8" />
        <ellipse cx="300" cy="150" rx="70" ry="40" fill={`url(#${id}-b)`} opacity="0.7" />
      </g>
      <g>
        <ellipse cx="130" cy="140" rx="120" ry="65" fill={fills.c} filter={`url(#${id}-stipple)`} opacity="0.6" />
        <ellipse cx="240" cy="120" rx="100" ry="55" fill={fills.c} filter={`url(#${id}-stipple)`} opacity="0.55" />
        <ellipse cx="180" cy="100" rx="80" ry="45" fill={fills.c} filter={`url(#${id}-stipple)`} opacity="0.45" />
        <ellipse cx="300" cy="150" rx="70" ry="40" fill={fills.c} filter={`url(#${id}-stipple)`} opacity="0.4" />
      </g>
    </svg>
  )
}

export function Sun({ size = 520 }: { size?: number }) {
  return (
    <svg viewBox="0 0 520 520" width={size} height={size} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="sun-core" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fff5d4" /><stop offset="35%" stopColor="#fae0a8" stopOpacity="0.95" /><stop offset="60%" stopColor="#f3c890" stopOpacity="0.6" /><stop offset="85%" stopColor="#eaa478" stopOpacity="0.15" /><stop offset="100%" stopColor="#eaa478" stopOpacity="0" /></radialGradient>
        <radialGradient id="sun-disk" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#fff8dd" /><stop offset="78%" stopColor="#f9dca5" /><stop offset="100%" stopColor="#eba76e" /></radialGradient>
        <filter id="sun-stipple" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.92  0 0 0 0 0.66  0 0 0 0 0.42  0 0 0 0.5 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <circle cx="260" cy="260" r="260" fill="url(#sun-core)" />
      <circle cx="260" cy="260" r="135" fill="url(#sun-disk)" />
      <circle cx="260" cy="260" r="135" fill="#eba76e" filter="url(#sun-stipple)" opacity="0.55" />
      <circle cx="225" cy="225" r="55" fill="#fff8dd" opacity="0.35" />
    </svg>
  )
}

export function Mark({ size = 26, color = '#1d2336' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="20" r="9" fill={color} />
      <circle cx="16" cy="8" r="2.4" fill={color} />
      <path d="M4 28 H28" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function OrbCreature({ size = 240, variant = 'warm' }: { size?: number; variant?: 'warm' | 'cool' | 'mint' }) {
  const id = useId()
  const palette = variant === 'cool'
    ? { a: '#c9d3ec', b: '#7d8bb7', c: '#3f4a72' }
    : variant === 'mint'
    ? { a: '#e3ecc8', b: '#a7be7a', c: '#5d7340' }
    : { a: '#fae0bd', b: '#dba076', c: '#7a4527' }
  return (
    <svg viewBox="0 0 240 240" width={size} height={size} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx="40%" cy="35%" r="65%"><stop offset="0%" stopColor={palette.a} /><stop offset="70%" stopColor={palette.b} /><stop offset="100%" stopColor={palette.c} /></radialGradient>
        <filter id={`${id}-stipple`}><feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0 0.21  0 0 0 0.7 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <circle cx="120" cy="135" r="80" fill={`url(#${id}-g)`} />
      <circle cx="120" cy="135" r="80" fill={palette.c} filter={`url(#${id}-stipple)`} opacity="0.45" />
      <ellipse cx="120" cy="135" rx="105" ry="22" fill="none" stroke={palette.c} strokeWidth="2.5" opacity="0.55" strokeDasharray="3 5" />
      <circle cx="200" cy="115" r="6" fill={palette.c} opacity="0.85" />
      <g transform="translate(60 50)"><path d="M0 -22 L4 -4 L22 0 L4 4 L0 22 L-4 4 L-22 0 L-4 -4 Z" fill={palette.c} opacity="0.8" /></g>
    </svg>
  )
}

export function CitySkyline({ size = 200 }: { size?: number }) {
  const id = useId()
  return (
    <svg viewBox="0 0 200 280" width={size} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c9d3ec" /><stop offset="100%" stopColor="#e8d6b8" /></linearGradient>
        <filter id={`${id}-stipple`}><feTurbulence type="fractalNoise" baseFrequency="2" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0 0.21  0 0 0 0.55 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <rect width="200" height="280" rx="12" fill={`url(#${id}-sky)`} />
      <rect width="200" height="280" rx="12" fill="#7d8bb7" filter={`url(#${id}-stipple)`} opacity="0.25" />
      <g fill="#a8acca">
        <rect x="20" y="160" width="36" height="100" /><rect x="62" y="120" width="28" height="140" /><rect x="96" y="100" width="34" height="160" /><rect x="136" y="140" width="40" height="120" />
      </g>
      <g fill="#7d8bb7" filter={`url(#${id}-stipple)`} opacity="0.45">
        <rect x="20" y="160" width="36" height="100" /><rect x="62" y="120" width="28" height="140" /><rect x="96" y="100" width="34" height="160" /><rect x="136" y="140" width="40" height="120" />
      </g>
      <g fill="#fae0a8" opacity="0.9">
        {Array.from({ length: 8 }, (_, r) => Array.from({ length: 3 }, (_, c) => <rect key={`a${r}${c}`} x={26 + c * 10} y={170 + r * 10} width="4" height="4" />))}
        {Array.from({ length: 11 }, (_, r) => Array.from({ length: 2 }, (_, c) => <rect key={`b${r}${c}`} x={68 + c * 10} y={128 + r * 10} width="4" height="4" />))}
      </g>
    </svg>
  )
}

export function VisionOrb({ size = 500 }: { size?: number }) {
  return (
    <svg viewBox="0 0 500 500" width={size} height={size} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="vorb-g" cx="35%" cy="30%" r="70%"><stop offset="0%" stopColor="#fff5d4" /><stop offset="30%" stopColor="#fae0a8" /><stop offset="65%" stopColor="#e89e7a" /><stop offset="100%" stopColor="#3f4a72" /></radialGradient>
        <filter id="vorb-stipple"><feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.05  0 0 0 0 0.07  0 0 0 0 0.16  0 0 0 0.55 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <circle cx="250" cy="250" r="200" fill="url(#vorb-g)" />
      <circle cx="250" cy="250" r="200" fill="#3f4a72" filter="url(#vorb-stipple)" opacity="0.5" />
      <circle cx="250" cy="250" r="250" fill="none" stroke="rgba(247,240,220,0.08)" strokeWidth="1" />
      <circle cx="250" cy="250" r="220" fill="none" stroke="rgba(247,240,220,0.05)" strokeWidth="1" />
      <g fill="#e3ecc8" opacity="0.9"><circle cx="430" cy="120" r="3" /><circle cx="60" cy="380" r="2.5" /><circle cx="380" cy="430" r="2" /></g>
    </svg>
  )
}

export function TrainScene({ width = 540 }: { width?: number }) {
  const id = useId()
  return (
    <svg viewBox="0 0 540 300" width={width} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-tr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fae0a8" /><stop offset="100%" stopColor="#d49968" /></linearGradient>
        <radialGradient id={`${id}-c`} cx="50%" cy="50%" r="60%"><stop offset="0%" stopColor="#f6dcbb" /><stop offset="100%" stopColor="#c9b0d8" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-stipple`}><feTurbulence type="fractalNoise" baseFrequency="1.8" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.11  0 0 0 0 0.13  0 0 0 0 0.21  0 0 0 0.65 0" /><feComposite in2="SourceAlpha" operator="in" /></filter>
      </defs>
      <ellipse cx="80" cy="240" rx="90" ry="40" fill={`url(#${id}-c)`} />
      <ellipse cx="430" cy="260" rx="110" ry="48" fill={`url(#${id}-c)`} />
      <ellipse cx="280" cy="270" rx="120" ry="38" fill={`url(#${id}-c)`} />
      <g transform="translate(70 110)">
        <path d="M0 60 Q40 0 220 0 Q360 0 400 30 L400 60 Q400 80 380 80 L20 80 Q0 80 0 60 Z" fill={`url(#${id}-tr)`} />
        <path d="M0 60 Q40 0 220 0 Q360 0 400 30 L400 60 Q400 80 380 80 L20 80 Q0 80 0 60 Z" fill="#a76b3f" filter={`url(#${id}-stipple)`} opacity="0.35" />
        <g fill="#1d2336" opacity="0.5">
          {[50, 82, 114, 146, 178, 210, 242, 274, 306].map(x => <rect key={x} x={x} y="28" width="22" height="14" rx="3" />)}
        </g>
        <circle cx="370" cy="44" r="6" fill="#1d2336" opacity="0.4" />
      </g>
    </svg>
  )
}

export function StepIllustration({ kind }: { kind: string }) {
  const id = useId()
  if (kind === 'observe') return (
    <svg viewBox="0 0 280 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(29,35,54,0.12)" strokeWidth="0.5" /></pattern></defs>
      <rect width="280" height="200" fill={`url(#${id}-grid)`} />
      <g fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336">
        <rect x="20" y="22" width="240" height="14" rx="3" fill="rgba(29,35,54,0.06)" /><text x="28" y="32" opacity="0.8">14:02:11  thought  "what should I…"</text>
        <rect x="20" y="42" width="240" height="14" rx="3" fill="rgba(29,35,54,0.06)" /><text x="28" y="52" opacity="0.8">14:02:14  intent   "draft the email"</text>
        <rect x="20" y="62" width="240" height="14" rx="3" fill="rgba(29,35,54,0.06)" /><text x="28" y="72" opacity="0.8">14:02:18  edit     "punch up tone"</text>
        <rect x="20" y="82" width="240" height="14" rx="3" fill="rgba(29,35,54,0.16)" stroke="#1d2336" strokeWidth="0.5" /><text x="28" y="92" opacity="0.9">14:02:21  action   send()</text>
        <rect x="20" y="102" width="240" height="14" rx="3" fill="rgba(29,35,54,0.06)" /><text x="28" y="112" opacity="0.8">14:02:24  reflect  "should follow up"</text>
      </g>
      <circle cx="240" cy="158" r="5" fill="#e89570"><animate attributeName="opacity" values="1;0.3;1" dur="1.8s" repeatCount="indefinite" /></circle>
      <text x="20" y="162" fontFamily="ui-monospace, monospace" fontSize="10" fill="#1d2336" opacity="0.6">STREAM-OF-THOUGHT  · LIVE</text>
      <line x1="20" y1="180" x2="260" y2="180" stroke="#1d2336" strokeWidth="0.5" opacity="0.3" />
    </svg>
  )
  if (kind === 'reason') return (
    <svg viewBox="0 0 280 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="#1d2336" strokeWidth="1" opacity="0.4" fill="none"><path d="M40 100 Q80 60 130 80 Q180 100 230 60" /><path d="M40 100 Q90 130 140 130 Q200 130 240 110" /><path d="M130 80 L140 130" /><path d="M180 100 L240 110" /></g>
      <g fill="#1d2336"><circle cx="40" cy="100" r="7" /><circle cx="130" cy="80" r="5" /><circle cx="180" cy="100" r="5" /><circle cx="140" cy="130" r="5" /><circle cx="230" cy="60" r="8" fill="#e89570" stroke="#1d2336" strokeWidth="1.5" /><circle cx="240" cy="110" r="5" /></g>
      <text x="40" y="172" fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336" opacity="0.7">14 chains  ·  3 branches considered</text>
      <text x="148" y="55" fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336" opacity="0.9">selected</text>
      <line x1="178" y1="50" x2="222" y2="58" stroke="#1d2336" strokeWidth="0.6" opacity="0.5" />
    </svg>
  )
  if (kind === 'initiate') return (
    <svg viewBox="0 0 280 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="20" width="240" height="160" rx="8" fill="rgba(29,35,54,0.04)" stroke="rgba(29,35,54,0.15)" />
      <text x="30" y="38" fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336" opacity="0.7">UNPROMPTED  ACTIONS</text>
      <g fontFamily="Geist, sans-serif" fontSize="11" fill="#1d2336">
        <g transform="translate(30 55)"><rect width="220" height="26" rx="6" fill="#f0b194" /><text x="12" y="17" fontWeight="500">→ Pinged Maya — re: Q3 numbers</text></g>
        <g transform="translate(30 88)"><rect width="220" height="26" rx="6" fill="rgba(29,35,54,0.08)" /><text x="12" y="17">→ Drafted retro doc</text></g>
        <g transform="translate(30 121)"><rect width="220" height="26" rx="6" fill="rgba(29,35,54,0.08)" /><text x="12" y="17">→ Cleared 12 spam tickets</text></g>
        <g transform="translate(30 154)" opacity="0.5"><rect width="220" height="20" rx="6" fill="rgba(29,35,54,0.05)" /><text x="12" y="14" fontSize="10">+ 3 more queued</text></g>
      </g>
    </svg>
  )
  if (kind === 'adapt') return (
    <svg viewBox="0 0 280 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e89570" stopOpacity="0.4" /><stop offset="1" stopColor="#e89570" stopOpacity="0" /></linearGradient></defs>
      <g opacity="0.3"><line x1="30" y1="160" x2="260" y2="160" stroke="#1d2336" /><line x1="30" y1="40" x2="30" y2="160" stroke="#1d2336" />{[40, 80, 120].map(y => <line key={y} x1="30" y1={y} x2="260" y2={y} stroke="#1d2336" strokeDasharray="2 4" strokeWidth="0.5" />)}</g>
      <path d="M30 150 Q70 140 110 125 Q150 110 190 85 Q230 60 260 50" fill="none" stroke="#1d2336" strokeWidth="2" />
      <path d="M30 150 Q70 140 110 125 Q150 110 190 85 Q230 60 260 50 L260 160 L30 160 Z" fill={`url(#${id}-fill)`} />
      <g fill="#e89570" stroke="#1d2336" strokeWidth="1"><circle cx="110" cy="125" r="4" /><circle cx="190" cy="85" r="4" /><circle cx="260" cy="50" r="5" /></g>
      <text x="30" y="180" fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336" opacity="0.7">accuracy  ·  week 1 → week 12</text>
      <text x="220" y="42" fontFamily="ui-monospace, monospace" fontSize="9" fill="#1d2336" opacity="0.9">+34%</text>
    </svg>
  )
  return null
}

export function Wordmark() {
  return (
    <svg viewBox="0 0 1200 220" width="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <text x="600" y="180" textAnchor="middle" fontFamily="'Bricolage Grotesque', sans-serif" fontWeight="700" fontSize="240" letterSpacing="-8" fill="#1d2336">Proactive</text>
    </svg>
  )
}

export function NoteThumb({ idx }: { idx: number }) {
  const id = useId()
  if (idx === 0) return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <defs><filter id={`${id}-st`}><feTurbulence baseFrequency="1.6" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.27  0 0 0 0 0.15  0 0 0 0.6 0" /><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
      <ellipse cx="120" cy="160" rx="110" ry="50" fill="#f4d6b8" /><ellipse cx="300" cy="190" rx="120" ry="50" fill="#e89e7a" />
      <ellipse cx="120" cy="160" rx="110" ry="50" fill="#a76b3f" filter={`url(#${id}-st)`} opacity="0.5" />
      <ellipse cx="300" cy="190" rx="120" ry="50" fill="#a76b3f" filter={`url(#${id}-st)`} opacity="0.5" />
      <circle cx="280" cy="80" r="40" fill="#fff5d4" /><circle cx="280" cy="80" r="40" fill="#eba76e" filter={`url(#${id}-st)`} opacity="0.35" />
    </svg>
  )
  if (idx === 1) return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <g opacity="0.85">
        <g stroke="#1d2336" strokeWidth="1" fill="none" opacity="0.6"><path d="M70 80 L150 130 L240 90 L320 160" /><path d="M70 80 L150 200" /><path d="M150 130 L150 200" /><path d="M240 90 L320 60" /><path d="M320 60 L320 160" /></g>
        <g fill="#1d2336"><circle cx="70" cy="80" r="6" /><circle cx="150" cy="130" r="6" /><circle cx="240" cy="90" r="6" /><circle cx="320" cy="160" r="6" /><circle cx="150" cy="200" r="6" /><circle cx="320" cy="60" r="8" /></g>
      </g>
    </svg>
  )
  return (
    <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <defs><filter id={`${id}-st`}><feTurbulence baseFrequency="1.6" numOctaves={2} stitchTiles="stitch" /><feColorMatrix values="0 0 0 0 0.36  0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0.5 0" /><feComposite in2="SourceAlpha" operator="in" /></filter></defs>
      <ellipse cx="200" cy="200" rx="180" ry="50" fill="#a7be7a" opacity="0.6" />
      <g transform="translate(120 70)">
        <rect x="40" y="80" width="40" height="40" rx="4" fill="#1d2336" opacity="0.85" />
        <path d="M60 80 C 30 60 30 30 60 20 C 90 30 90 60 60 80 Z" fill="#5d7340" />
        <path d="M60 80 C 30 60 30 30 60 20 C 90 30 90 60 60 80 Z" fill="#5d7340" filter={`url(#${id}-st)`} opacity="0.5" />
      </g>
    </svg>
  )
}
