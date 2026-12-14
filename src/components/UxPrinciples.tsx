import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

/* Editorial tokens */
const BG = '#ffffff'
const SURFACE = '#fafafa'
const INK = '#0a0a0a'
const BODY = '#404040'
const MUTE = '#737373'
const HAIR = 'rgba(10,10,10,0.06)'
const HAIR_2 = 'rgba(10,10,10,0.10)'
const ACCENT = '#6366f1'
const ACCENT_SOFT = '#eef2ff'

const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FB = "'Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

const ease = [0.22, 1, 0.36, 1]
const fade = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease },
})

/* ── Abstract SVG visuals for each law ──────────────── */

function HicksVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* Branching tree */}
      <g stroke={ACCENT} strokeWidth="2" fill="none" strokeLinecap="round">
        <line x1="100" y1="40" x2="100" y2="80" />
        <line x1="100" y1="80" x2="50" y2="120" />
        <line x1="100" y1="80" x2="100" y2="120" />
        <line x1="100" y1="80" x2="150" y2="120" />
        <line x1="50"  y1="120" x2="30"  y2="160" />
        <line x1="50"  y1="120" x2="70"  y2="160" />
        <line x1="100" y1="120" x2="100" y2="160" />
        <line x1="150" y1="120" x2="130" y2="160" />
        <line x1="150" y1="120" x2="170" y2="160" />
      </g>
      <g fill={ACCENT}>
        <circle cx="100" cy="40" r="6" />
        <circle cx="50"  cy="120" r="4" />
        <circle cx="100" cy="120" r="4" />
        <circle cx="150" cy="120" r="4" />
        <circle cx="30"  cy="160" r="3" opacity="0.5" />
        <circle cx="70"  cy="160" r="3" opacity="0.5" />
        <circle cx="100" cy="160" r="3" opacity="0.5" />
        <circle cx="130" cy="160" r="3" opacity="0.5" />
        <circle cx="170" cy="160" r="3" opacity="0.5" />
      </g>
    </svg>
  )
}

function FittsVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* Target rings */}
      <g fill="none" stroke={ACCENT} strokeWidth="2">
        <circle cx="120" cy="110" r="60" opacity="0.2" />
        <circle cx="120" cy="110" r="40" opacity="0.4" />
        <circle cx="120" cy="110" r="20" opacity="0.7" />
        <circle cx="120" cy="110" r="6"  fill={ACCENT} />
      </g>
      {/* Cursor arrow */}
      <g fill={INK}>
        <path d="M 50 50 L 78 70 L 64 74 L 70 90 L 64 92 L 58 76 L 48 84 Z" />
      </g>
      {/* Trajectory dashed line */}
      <line
        x1="64" y1="74" x2="118" y2="108"
        stroke={ACCENT} strokeWidth="1.5" strokeDasharray="3 4" opacity="0.6"
      />
    </svg>
  )
}

function JakobsVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* Two identical windows side by side */}
      <g fill="none" stroke={ACCENT} strokeWidth="2">
        <rect x="20"  y="60" width="70" height="90" rx="6" />
        <rect x="110" y="60" width="70" height="90" rx="6" />
      </g>
      <g fill={ACCENT}>
        {/* Window 1 content */}
        <rect x="28"  y="68" width="54" height="6" rx="3" opacity="0.4" />
        <rect x="28"  y="80" width="30" height="4" rx="2" opacity="0.25" />
        <rect x="28"  y="92" width="54" height="20" rx="3" opacity="0.15" />
        <rect x="28"  y="120" width="40" height="6" rx="3" opacity="0.4" />
        <rect x="28"  y="132" width="30" height="4" rx="2" opacity="0.25" />
        {/* Window 2 content (identical) */}
        <rect x="118" y="68" width="54" height="6" rx="3" opacity="0.4" />
        <rect x="118" y="80" width="30" height="4" rx="2" opacity="0.25" />
        <rect x="118" y="92" width="54" height="20" rx="3" opacity="0.15" />
        <rect x="118" y="120" width="40" height="6" rx="3" opacity="0.4" />
        <rect x="118" y="132" width="30" height="4" rx="2" opacity="0.25" />
      </g>
      {/* Equal sign between */}
      <g fill={ACCENT}>
        <rect x="92" y="100" width="14" height="2" rx="1" />
        <rect x="92" y="108" width="14" height="2" rx="1" />
      </g>
    </svg>
  )
}

function MillersVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* 7 dots clustered, with grouping brackets */}
      <g fill={ACCENT}>
        {[
          [50, 90], [80, 90], [110, 90],
          [50, 120], [80, 120], [110, 120], [140, 105],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 6 ? 8 : 10} />
        ))}
      </g>
      {/* Group A bracket */}
      <g fill="none" stroke={ACCENT} strokeWidth="1.5" opacity="0.5">
        <path d="M 36 76 Q 36 70 42 70 L 118 70 Q 124 70 124 76" />
        <path d="M 36 134 Q 36 140 42 140 L 118 140 Q 124 140 124 134" />
      </g>
      {/* Label */}
      <text x="76" y="60" fontFamily="monospace" fontSize="10" fill={ACCENT} fontWeight="700" letterSpacing="2">
        7 ITEMS
      </text>
    </svg>
  )
}

function AestheticVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* Sparkle / asterisk arrangement */}
      <g fill={ACCENT}>
        {/* Big center sparkle */}
        <g transform="translate(100 110)">
          <rect x="-3"  y="-50" width="6"  height="100" rx="3" />
          <rect x="-50" y="-3"  width="100" height="6" rx="3" />
          <rect x="-3"  y="-50" width="6"  height="100" rx="3" transform="rotate(45)" />
          <rect x="-3"  y="-50" width="6"  height="100" rx="3" transform="rotate(90)" />
        </g>
        {/* Small sparkles */}
        <g transform="translate(40 60)" opacity="0.5">
          <rect x="-2" y="-14" width="4" height="28" rx="2" />
          <rect x="-14" y="-2" width="28" height="4" rx="2" />
        </g>
        <g transform="translate(160 70)" opacity="0.35">
          <rect x="-2" y="-10" width="4" height="20" rx="2" />
          <rect x="-10" y="-2" width="20" height="4" rx="2" />
        </g>
        <g transform="translate(150 160)" opacity="0.4">
          <rect x="-2" y="-12" width="4" height="24" rx="2" />
          <rect x="-12" y="-2" width="24" height="4" rx="2" />
        </g>
      </g>
    </svg>
  )
}

function PeakEndVisual() {
  return (
    <svg viewBox="0 0 200 200" width="100%" height="100%">
      {/* Wave with a peak and ending high */}
      <path
        d="M 20 140 Q 50 130 70 120 Q 90 110 110 60 Q 130 110 150 130 Q 170 100 180 70"
        stroke={ACCENT} strokeWidth="3" fill="none" strokeLinecap="round"
      />
      {/* Peak marker */}
      <circle cx="110" cy="60" r="6" fill={ACCENT} />
      <line x1="110" y1="60" x2="110" y2="180" stroke={ACCENT} strokeWidth="1" strokeDasharray="3 4" opacity="0.4" />
      <text x="105" y="190" fontFamily="monospace" fontSize="10" fill={ACCENT} fontWeight="700" textAnchor="middle" letterSpacing="2">
        PEAK
      </text>
      {/* End marker */}
      <circle cx="180" cy="70" r="6" fill={ACCENT} />
      <text x="180" y="62" fontFamily="monospace" fontSize="10" fill={ACCENT} fontWeight="700" textAnchor="middle" letterSpacing="2">
        END
      </text>
      {/* baseline */}
      <line x1="10" y1="170" x2="190" y2="170" stroke={ACCENT} strokeWidth="1" opacity="0.2" />
    </svg>
  )
}

interface Law {
  num: string
  name: string
  hint: string
  decision: string
  outcome: string
  project: string
  projectColor: string
  Visual: () => JSX.Element
}

const LAWS: Law[] = [
  {
    num: '01', name: "Hick's Law",
    hint: 'Decision time grows with options.',
    decision: 'Cut MSC Go onboarding from 9 steps to 5 — removed branching choices, deferred non-critical inputs to post-signup.',
    outcome: '2× booking conversion',
    project: 'MSC Go', projectColor: '#fbbf24',
    Visual: HicksVisual,
  },
  {
    num: '02', name: "Fitts's Law",
    hint: 'Target size + distance defines tap effort.',
    decision: 'Bottom-anchored primary actions on iNode mobile — thumb-zone reach for one-handed field operators.',
    outcome: '60% setup time saved',
    project: 'iNode', projectColor: '#06b6d4',
    Visual: FittsVisual,
  },
  {
    num: '03', name: "Jakob's Law",
    hint: 'Users expect new tools to behave like ones they know.',
    decision: 'Matched RAMS dashboard patterns to SAP / ServiceNow conventions familiar to enterprise inspectors.',
    outcome: '40% faster tasks',
    project: 'RAMS', projectColor: '#6366f1',
    Visual: JakobsVisual,
  },
  {
    num: '04', name: "Miller's Law",
    hint: 'Working memory holds about 7±2 items.',
    decision: 'Grouped 73 MSC Go screens into 9 modules of 5–8 items each — kept any surface within recall capacity.',
    outcome: '9 modules · 73 screens',
    project: 'MSC Go', projectColor: '#fbbf24',
    Visual: MillersVisual,
  },
  {
    num: '05', name: 'Aesthetic-Usability',
    hint: 'Polished interfaces feel more usable — even when behaviour is identical.',
    decision: 'Invested in high-fidelity polish for iNode demos — improved stakeholder confidence with govt reviewers.',
    outcome: 'Adopted across 4 states',
    project: 'iNode', projectColor: '#06b6d4',
    Visual: AestheticVisual,
  },
  {
    num: '06', name: 'Peak-End Rule',
    hint: 'Users judge an experience by its peak and its end.',
    decision: 'Designed RAMS inspection completion screens to celebrate the win — summary + impact metric on close.',
    outcome: '3× repeat usage',
    project: 'RAMS', projectColor: '#6366f1',
    Visual: PeakEndVisual,
  },
]

export function UxPrinciples() {
  return (
    <section id="principles" style={{
      padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: BG,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <motion.div {...fade()} style={{
          fontFamily: FM, fontSize: 11, letterSpacing: '.26em',
          textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
          marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <motion.span
            initial={{ width: 0 }} whileInView={{ width: 24 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            style={{ display: 'inline-block', height: 1, background: ACCENT }}
          />
          Laws of UX · Applied
        </motion.div>

        <div style={{ overflow: 'hidden', marginBottom: 24 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{
              fontFamily: FD, fontWeight: 700,
              fontSize: 'clamp(34px,4.6vw,60px)', color: INK,
              letterSpacing: '-0.04em', lineHeight: 1.02, margin: 0,
              maxWidth: 900,
            }}>
            Six principles. <span style={{ color: ACCENT }}>Real decisions.</span>
          </motion.h2>
        </div>

        <motion.p {...fade(0.1)} style={{
          fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
          color: BODY, lineHeight: 1.7, fontWeight: 300,
          maxWidth: 660, marginTop: 20, marginBottom: 0,
        }}>
          Every screen ships for a reason. Here's how foundational UX laws drove specific decisions across MSC Go, iNode, and RAMS.
        </motion.p>

        {/* Cards grid */}
        <div style={{
          marginTop: 72,
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 20,
        }} className="r-laws-grid">
          {LAWS.map((law, i) => {
            const Visual = law.Visual
            return (
              <motion.div
                key={law.num}
                {...fade(i * 0.06)}
                className="r-flip-card"
                style={{ perspective: 1000, cursor: 'default' }}
              >
                <div className="r-flip-inner" style={{
                  position: 'relative', width: '100%', height: '100%',
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.65s cubic-bezier(0.22,1,0.36,1)',
                }}>

                  {/* ── FRONT ─────────────────────────────── */}
                  <article style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                    background: BG, border: `1px solid ${HAIR_2}`,
                    borderRadius: 20, padding: 24,
                    display: 'flex', flexDirection: 'column',
                  }}>
                    {/* Top row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.2em', color: ACCENT, fontWeight: 700 }}>
                        {law.num}
                      </div>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                        padding: '4px 10px', borderRadius: 100,
                        background: `${law.projectColor}14`, color: law.projectColor,
                        fontFamily: FM, fontSize: 9, letterSpacing: '.18em',
                        textTransform: 'uppercase', fontWeight: 700,
                      }}>
                        <span style={{ width: 5, height: 5, borderRadius: '50%', background: law.projectColor }} />
                        {law.project}
                      </div>
                    </div>
                    {/* Visual */}
                    <div style={{
                      width: '100%', aspectRatio: '1',
                      background: ACCENT_SOFT, borderRadius: 14,
                      marginBottom: 20, padding: 20,
                      position: 'relative', overflow: 'hidden',
                    }}>
                      <div aria-hidden style={{
                        position: 'absolute', inset: 0,
                        backgroundImage: `radial-gradient(rgba(99,102,241,0.18) 1px, transparent 1px)`,
                        backgroundSize: '14px 14px', opacity: 0.5,
                      }} />
                      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                        <Visual />
                      </div>
                    </div>
                    {/* Law name */}
                    <h3 style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 8px' }}>
                      {law.name}
                    </h3>
                    {/* Hint */}
                    <p style={{ fontFamily: FB, fontStyle: 'italic', fontSize: 13, color: MUTE, lineHeight: 1.5, fontWeight: 300, margin: 0, marginBottom: 16 }}>
                      {law.hint}
                    </p>
                    {/* Bottom */}
                    <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: `1px solid ${HAIR}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 14, color: INK, letterSpacing: '-0.01em' }}>
                        {law.outcome}
                      </div>
                      <div style={{ width: 30, height: 30, borderRadius: '50%', background: ACCENT_SOFT, color: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <ArrowUpRight size={13} />
                      </div>
                    </div>
                  </article>

                  {/* ── BACK ──────────────────────────────── */}
                  <article style={{
                    position: 'absolute', inset: 0,
                    backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    background: BG, border: `1px solid ${HAIR_2}`,
                    borderRadius: 20, padding: 28,
                    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  }}>
                    {/* Project chip */}
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
                      padding: '4px 10px', borderRadius: 100,
                      background: `${law.projectColor}14`, color: law.projectColor,
                      fontFamily: FM, fontSize: 9, letterSpacing: '.18em',
                      textTransform: 'uppercase', fontWeight: 700,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: '50%', background: law.projectColor }} />
                      {law.project}
                    </div>
                    {/* Heading */}
                    <h3 style={{ fontFamily: FD, fontWeight: 700, fontSize: 20, color: INK, letterSpacing: '-0.02em', lineHeight: 1.2, margin: '20px 0 10px' }}>
                      How I applied it
                    </h3>
                    {/* Decision */}
                    <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.7, fontWeight: 400, margin: '0 0 auto' }}>
                      {law.decision}
                    </p>
                    {/* Outcome + law name */}
                    <div style={{ paddingTop: 16, borderTop: `1px solid ${HAIR}` }}>
                      <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 18, color: ACCENT, letterSpacing: '-0.03em', marginBottom: 4 }}>
                        {law.outcome}
                      </div>
                      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>
                        {law.name}
                      </div>
                    </div>
                  </article>

                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Footer attribution */}
        <motion.div {...fade(0.2)} style={{
          marginTop: 32, textAlign: 'center',
          fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
          textTransform: 'uppercase', color: MUTE, fontWeight: 600,
        }}>
          Reference · <a
            href="https://lawsofux.com/" target="_blank" rel="noopener noreferrer"
            style={{ color: ACCENT, textDecoration: 'none' }}
          >lawsofux.com</a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .r-laws-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          .r-laws-grid { grid-template-columns: 1fr !important; }
        }
        .r-flip-card { min-height: 420px; }
        .r-flip-card:hover .r-flip-inner { transform: rotateY(180deg); }
        @media (max-width: 640px) {
          .r-flip-card { min-height: 360px; }
        }
      `}</style>
    </section>
  )
}
