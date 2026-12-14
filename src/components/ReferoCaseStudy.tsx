import { useRef, useState, useEffect, type ReactNode, type ElementType } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, animate, useInView } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, Plus, Minus, TrendingUp, Zap, CheckCircle2, Mail, BadgeDollarSign, Target, GraduationCap, Briefcase, X } from 'lucide-react'

/* ───── TOKENS ──────────────────────────────────────────────── */
const BG        = '#ffffff'
const SURFACE   = '#fafafa'
const SURFACE_2 = '#f5f5f7'
const INK       = '#0a0a0a'
const INK_2     = '#27272a'
const BODY      = '#404040'
const MUTE      = '#737373'
const FAINT     = '#a3a3a3'
const HAIR      = 'rgba(10,10,10,0.06)'
const HAIR_2    = 'rgba(10,10,10,0.10)'
const ACCENT    = '#2563EB'
const ACCENT_SOFT = '#eff6ff'

const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FB = "'Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

const MAX_W  = 1200
const READ_W = 660
const ease   = [0.22, 1, 0.36, 1] as const
const fade   = (delay = 0, y = 24) => ({
  initial:    { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport:   { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease },
})

/* ───── PRIMITIVES ──────────────────────────────────────────── */
function Eyebrow({ children, color = ACCENT }: { children: ReactNode; color?: string }) {
  return (
    <motion.div {...fade()} style={{
      fontFamily: FM, fontSize: 11, letterSpacing: '.26em',
      textTransform: 'uppercase', color, marginBottom: 24,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <motion.span
        initial={{ width: 0 }} whileInView={{ width: 24 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1, ease }}
        style={{ display: 'inline-block', height: 1, background: color }}
      />
      {children}
    </motion.div>
  )
}

function H2({ children, max = 900 }: { children: ReactNode; max?: number }) {
  return (
    <motion.h2 {...fade(0.05)} style={{
      fontFamily: FD, fontWeight: 700,
      fontSize: 'clamp(30px,4vw,52px)', color: INK,
      letterSpacing: '-0.035em', lineHeight: 1.05,
      maxWidth: max, margin: 0,
    }}>
      {children}
    </motion.h2>
  )
}

function Lede({ children, max = READ_W }: { children: ReactNode; max?: number }) {
  return (
    <motion.p {...fade(0.1)} style={{
      fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
      color: BODY, lineHeight: 1.7, fontWeight: 300,
      maxWidth: max, marginTop: 20, marginBottom: 0,
    }}>
      {children}
    </motion.p>
  )
}

function DuoIcon({ icon: Icon, bg, fg, size = 44, radius = 12 }: { icon: ElementType; bg: string; fg: string; size?: number; radius?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: radius, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={size * 0.48} color={fg} strokeWidth={1.75} />
    </div>
  )
}

/* ───── MOBILE UI SCREENS ───────────────────────────────────── */
function SkeletonFrame({ variant = 'default' }: { variant?: string }) {

  /* Shared mobile primitives */
  const Avatar = ({ initials, bg = ACCENT, size = 32 }: { initials: string; bg?: string; size?: number }) => (
    <div style={{ width: size, height: size, borderRadius: '50%', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <span style={{ fontFamily: FD, fontWeight: 700, fontSize: size * 0.35, color: '#fff', letterSpacing: '-0.01em' }}>{initials}</span>
    </div>
  )
  /* Mobile status bar shared across all screens */
  const StatusBar = ({ light = false }: { light?: boolean }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px', marginBottom: 10, flexShrink: 0 }}>
      <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 11, color: light ? 'rgba(255,255,255,0.9)' : INK, letterSpacing: '-0.01em' }}>9:41</span>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
        {/* signal bars */}
        {[3,5,7,9].map((h,i) => <div key={i} style={{ width: 3, height: h, background: light ? 'rgba(255,255,255,0.85)' : INK, borderRadius: 1, opacity: i < 3 ? 1 : 0.35 }} />)}
        {/* wifi */}
        <div style={{ width: 13, height: 10, marginLeft: 2, position: 'relative' }}>
          {[10,7,4].map((w,i) => <div key={i} style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: w, height: w * 0.5, borderRadius: `${w}px ${w}px 0 0`, border: `1.5px solid ${light ? 'rgba(255,255,255,0.85)' : INK}`, borderBottom: 'none', opacity: i === 2 ? 1 : 0.4 }} />)}
        </div>
        {/* battery */}
        <div style={{ width: 20, height: 10, borderRadius: 2, border: `1.5px solid ${light ? 'rgba(255,255,255,0.7)' : MUTE}`, marginLeft: 2, position: 'relative', display: 'flex', alignItems: 'center', padding: '1px 1.5px' }}>
          <div style={{ flex: 0.78, height: '100%', background: light ? 'rgba(255,255,255,0.85)' : INK, borderRadius: 1 }} />
          <div style={{ position: 'absolute', right: -4, top: '50%', transform: 'translateY(-50%)', width: 2.5, height: 5, background: light ? 'rgba(255,255,255,0.5)' : MUTE, borderRadius: '0 1px 1px 0' }} />
        </div>
      </div>
    </div>
  )

  /* Shared pill tag */
  const Chip = ({ label, accent = false, green = false }: { label: string; accent?: boolean; green?: boolean }) => {
    const col = accent ? ACCENT : green ? '#10b981' : MUTE
    const bg  = accent ? ACCENT_SOFT : green ? '#ecfdf5' : SURFACE_2
    return <span style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.12em', textTransform: 'uppercase', color: col, background: bg, padding: '3px 8px', borderRadius: 100, border: `1px solid ${col}33`, whiteSpace: 'nowrap' }}>{label}</span>
  }

  /* ── 01 AI Referral Match ── */
  if (variant === 'match') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 0' }}>
      <StatusBar />
      {/* App header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 17, color: INK, letterSpacing: '-0.03em' }}>Find Referrers</div>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 14, height: 14, borderRadius: 3, border: `2px solid ${ACCENT}` }} />
        </div>
      </div>
      {/* Paste URL */}
      <div style={{ background: BG, borderRadius: 12, border: `1px solid ${HAIR_2}`, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FM, fontSize: 8, color: FAINT, letterSpacing: '.14em', marginBottom: 2 }}>JOB URL</div>
          <div style={{ fontFamily: FB, fontSize: 11, color: INK_2 }}>linkedin.com/jobs/google-swe-iii</div>
        </div>
        <div style={{ background: ACCENT, borderRadius: 8, padding: '6px 12px', fontFamily: FD, fontWeight: 600, fontSize: 11, color: '#fff', flexShrink: 0 }}>Match</div>
      </div>
      {/* Section label */}
      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, marginBottom: 8 }}>3 matches at Google</div>
      {/* Cards */}
      {[
        { initials: 'PS', name: 'Priya Sharma', role: 'Senior SWE · Payments', score: 94, bg: '#6366f1', tag: 'Best match' },
        { initials: 'RM', name: 'Rohan Mehta',  role: 'SDE II · Search',       score: 87, bg: '#0ea5e9', tag: '' },
        { initials: 'AK', name: 'Ananya Kumar', role: 'Tech Lead · Maps',       score: 71, bg: '#10b981', tag: '' },
      ].map((e, i) => (
        <div key={e.name} style={{ background: BG, borderRadius: 12, border: `1px solid ${i === 0 ? ACCENT + '44' : HAIR_2}`, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7, flexShrink: 0 }}>
          <Avatar initials={e.initials} bg={e.bg} size={36} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em' }}>{e.name}</span>
              {e.tag && <Chip label={e.tag} accent />}
            </div>
            <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.1em', marginTop: 2 }}>{e.role}</div>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 17, color: i === 0 ? ACCENT : INK_2, letterSpacing: '-0.03em' }}>{e.score}%</div>
            <div style={{ fontFamily: FM, fontSize: 8, color: FAINT }}>fit score</div>
          </div>
        </div>
      ))}
    </div>
  )

  /* ── 02 Employee Score ── */
  if (variant === 'score') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 0' }}>
      <StatusBar />
      {/* Back + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <div style={{ fontFamily: FM, fontSize: 10, color: ACCENT, letterSpacing: '-.01em' }}>‹ Results</div>
        <div style={{ flex: 1, fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.02em', textAlign: 'center' }}>Employee Profile</div>
      </div>
      {/* Profile card */}
      <div style={{ background: BG, borderRadius: 14, padding: '14px', border: `1px solid ${HAIR_2}`, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
        <Avatar initials="PS" bg="#6366f1" size={46} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.02em' }}>Priya Sharma</div>
          <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.1em', marginTop: 2 }}>SENIOR SWE · GOOGLE · 5 YRS</div>
          <div style={{ display: 'flex', gap: 5, marginTop: 7 }}>
            <Chip label="React" accent /> <Chip label="Go" accent />
          </div>
        </div>
        <div style={{ textAlign: 'center', background: ACCENT_SOFT, borderRadius: 12, padding: '8px 12px', flexShrink: 0 }}>
          <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 26, color: ACCENT, letterSpacing: '-0.04em', lineHeight: 1 }}>94</div>
          <div style={{ fontFamily: FM, fontSize: 8, color: ACCENT, letterSpacing: '.14em', marginTop: 2 }}>SCORE</div>
        </div>
      </div>
      {/* Breakdown */}
      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, marginBottom: 10 }}>Match breakdown</div>
      {[
        { label: 'Team relevance',    val: 98 },
        { label: 'Tenure match',      val: 91 },
        { label: 'Response rate',     val: 86 },
        { label: 'Skills overlap',    val: 78 },
        { label: 'Alumni network',    val: 62 },
      ].map(({ label, val }) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 9 }}>
          <div style={{ width: 100, fontFamily: FB, fontSize: 11, color: BODY, flexShrink: 0 }}>{label}</div>
          <div style={{ flex: 1, height: 5, background: HAIR_2, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${val}%`, height: '100%', background: val > 80 ? ACCENT : val > 65 ? '#10b981' : MUTE, borderRadius: 3 }} />
          </div>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 11, color: INK, width: 24, textAlign: 'right' }}>{val}</div>
        </div>
      ))}
    </div>
  )

  /* ── 03 AI Message Generator ── */
  if (variant === 'message') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 0' }}>
      <StatusBar />
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <div style={{ fontFamily: FM, fontSize: 10, color: ACCENT }}>‹</div>
        <Avatar initials="PS" bg="#6366f1" size={28} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em' }}>Priya Sharma</div>
          <div style={{ fontFamily: FM, fontSize: 9, color: MUTE }}>Senior SWE · Google</div>
        </div>
        <Chip label="AI draft" accent />
      </div>
      {/* Generic bubble */}
      <div style={{ fontFamily: FM, fontSize: 8, letterSpacing: '.16em', textTransform: 'uppercase', color: MUTE, marginBottom: 6 }}>Without Refero</div>
      <div style={{ background: SURFACE_2, borderRadius: '12px 12px 12px 4px', padding: '10px 12px', border: `1px solid ${HAIR_2}`, marginBottom: 10, flexShrink: 0 }}>
        <div style={{ fontFamily: FB, fontSize: 11, color: BODY, lineHeight: 1.55, fontWeight: 300 }}>
          Hi, I'm applying for a role at Google and would love a referral. Please let me know if you can help. Thanks.
        </div>
      </div>
      {/* Divider */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <div style={{ flex: 1, height: 1, background: HAIR_2 }} />
        <span style={{ fontFamily: FM, fontSize: 8, color: ACCENT, letterSpacing: '.18em', textTransform: 'uppercase', background: ACCENT_SOFT, padding: '2px 8px', borderRadius: 100, border: `1px solid ${ACCENT}33` }}>AI rewrote ✦</span>
        <div style={{ flex: 1, height: 1, background: HAIR_2 }} />
      </div>
      {/* AI bubble */}
      <div style={{ fontFamily: FM, fontSize: 8, letterSpacing: '.16em', textTransform: 'uppercase', color: ACCENT, marginBottom: 6 }}>With Refero</div>
      <div style={{ background: ACCENT, borderRadius: '12px 12px 4px 12px', padding: '10px 12px', flex: 1, flexShrink: 0 }}>
        <div style={{ fontFamily: FB, fontSize: 11, color: '#fff', lineHeight: 1.65 }}>
          Hi <strong>Priya</strong>, I've been following your work on Google's <strong>Payments team</strong>. My React + Go background maps directly to the SWE-III role — would you be open to a referral?
        </div>
      </div>
      {/* Input bar */}
      <div style={{ display: 'flex', gap: 8, padding: '10px 0', flexShrink: 0, alignItems: 'center' }}>
        <div style={{ flex: 1, background: BG, borderRadius: 100, border: `1px solid ${HAIR_2}`, padding: '7px 12px', fontFamily: FB, fontSize: 11, color: FAINT }}>Edit message…</div>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '8px solid #fff', marginLeft: 2 }} />
        </div>
      </div>
    </div>
  )

  /* ── 04 Resume Match ── */
  if (variant === 'resume') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 10px' }}>
      <StatusBar />
      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 17, color: INK, letterSpacing: '-0.03em', marginBottom: 12 }}>Resume Analysis</div>
      {/* Score row */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexShrink: 0 }}>
        {[
          { label: 'ATS Score', val: '82%', color: ACCENT, bg: ACCENT_SOFT },
          { label: 'Skills',    val: '6/8',  color: '#10b981', bg: '#ecfdf5' },
          { label: 'Keywords',  val: '11/14', color: INK,      bg: BG },
        ].map(s => (
          <div key={s.label} style={{ flex: 1, background: s.bg, borderRadius: 12, border: `1px solid ${HAIR_2}`, padding: '10px 10px 9px' }}>
            <div style={{ fontFamily: FM, fontSize: 8, color: s.color, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 4, opacity: 0.8 }}>{s.label}</div>
            <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 20, color: s.color, letterSpacing: '-0.03em' }}>{s.val}</div>
          </div>
        ))}
      </div>
      {/* Skills */}
      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, marginBottom: 10 }}>Skills match</div>
      {[
        { skill: 'React / TypeScript', pct: 96, status: 'match'   },
        { skill: 'System Design',      pct: 88, status: 'match'   },
        { skill: 'Go / gRPC',          pct: 74, status: 'partial' },
        { skill: 'Kubernetes',          pct: 31, status: 'gap'    },
      ].map(({ skill, pct, status }) => {
        const col = status === 'match' ? ACCENT : status === 'partial' ? '#f59e0b' : '#ef4444'
        return (
          <div key={skill} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: col, flexShrink: 0 }} />
            <div style={{ flex: 1, fontFamily: FB, fontSize: 11, color: status === 'gap' ? FAINT : BODY }}>{skill}</div>
            <div style={{ width: 70, height: 5, background: HAIR_2, borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: col, borderRadius: 3 }} />
            </div>
            <div style={{ fontFamily: FM, fontSize: 9, color: col, fontWeight: 700, width: 30, textAlign: 'right' }}>{pct}%</div>
          </div>
        )
      })}
      {/* Missing */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
        <span style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.14em', textTransform: 'uppercase' }}>Add to CV:</span>
        {['gRPC', 'kubectl', 'BigQuery'].map(k => (
          <span key={k} style={{ fontFamily: FM, fontSize: 9, color: '#ef4444', background: '#fff1f2', padding: '3px 8px', borderRadius: 100, border: '1px solid #fecaca' }}>{k}</span>
        ))}
      </div>
    </div>
  )

  /* ── 05 Referral Tracking ── */
  if (variant === 'tracking') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 10px' }}>
      <StatusBar />
      {/* Job header */}
      <div style={{ background: BG, borderRadius: 14, border: `1px solid ${HAIR_2}`, padding: '12px 14px', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 14, color: INK, letterSpacing: '-0.02em' }}>Google · SWE-III</div>
          <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.1em', marginTop: 3 }}>via Priya Sharma · Jun 28</div>
        </div>
        <Chip label="In progress" accent />
      </div>
      {/* Timeline */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {[
          { label: 'Request sent',      time: 'Jun 28 · 10:14 AM', state: 'done'   },
          { label: 'Employee viewed',   time: 'Jun 28 · 2:31 PM',  state: 'done'   },
          { label: 'Referral accepted', time: 'Jun 29 · 9:05 AM',  state: 'done'   },
          { label: 'Submitted to ATS',  time: 'Active now',         state: 'active' },
          { label: 'Interview round',   time: 'Pending',            state: 'pending'},
          { label: 'Offer decision',    time: 'Pending',            state: 'pending'},
        ].map((s, i) => {
          const isDone   = s.state === 'done'
          const isActive = s.state === 'active'
          return (
            <div key={s.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: isDone ? ACCENT : isActive ? ACCENT_SOFT : SURFACE_2, border: `2px solid ${isDone ? ACCENT : isActive ? ACCENT : HAIR_2}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {isDone   && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />}
                  {isActive && <div style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT }} />}
                </div>
                {i < 5 && <div style={{ width: 2, height: 18, background: isDone ? ACCENT : HAIR_2, opacity: isDone ? 0.45 : 0.25 }} />}
              </div>
              <div style={{ paddingTop: 1 }}>
                <div style={{ fontFamily: FD, fontWeight: isDone || isActive ? 600 : 400, fontSize: 12, color: isDone ? INK : isActive ? ACCENT : FAINT, letterSpacing: '-0.01em' }}>{s.label}</div>
                <div style={{ fontFamily: FM, fontSize: 9, color: isActive ? ACCENT : FAINT, marginTop: 1 }}>{s.time}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  /* ── 06 Employee Dashboard ── */
  if (variant === 'dashboard') return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: SURFACE, borderRadius: 10, padding: '12px 12px 0', overflow: 'hidden' }}>
      <StatusBar />
      {/* Greeting */}
      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.03em', marginBottom: 2 }}>Good morning, Sneha</div>
      <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.12em', marginBottom: 12 }}>12 new referral requests today</div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14, flexShrink: 0 }}>
        {[
          { val: '12', label: 'Pending',  color: INK,       bg: BG        },
          { val: '4',  label: 'Referred', color: ACCENT,    bg: ACCENT_SOFT },
          { val: '₹62k', label: 'Earned', color: '#10b981', bg: '#ecfdf5'  },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, borderRadius: 12, border: `1px solid ${HAIR_2}`, padding: '9px 10px 8px' }}>
            <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 18, color: s.color, letterSpacing: '-0.03em', lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontFamily: FM, fontSize: 8, color: s.color, letterSpacing: '.12em', textTransform: 'uppercase', marginTop: 4, opacity: 0.7 }}>{s.label}</div>
          </div>
        ))}
      </div>
      {/* Request list */}
      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, marginBottom: 8 }}>Incoming</div>
      {[
        { initials: 'AM', name: 'Arjun Mehta',  sub: 'SWE · 3 yrs · 91% fit', bg: '#6366f1', cta: 'Refer',  ctaA: true  },
        { initials: 'RD', name: 'Rahul Desai',  sub: 'SDE-II · 5 yrs · 84% fit', bg: '#0ea5e9', cta: 'Review', ctaA: false },
        { initials: 'MK', name: 'Meera Kapoor', sub: 'Fullstack · 2 yrs · 67%',  bg: '#f59e0b', cta: 'Skip',   ctaA: false },
      ].map(c => (
        <div key={c.name} style={{ background: BG, borderRadius: 12, border: `1px solid ${HAIR_2}`, padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 7, flexShrink: 0 }}>
          <Avatar initials={c.initials} bg={c.bg} size={32} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 12, color: INK, letterSpacing: '-0.01em' }}>{c.name}</div>
            <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, marginTop: 1 }}>{c.sub}</div>
          </div>
          <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 11, color: c.ctaA ? ACCENT : MUTE, background: c.ctaA ? ACCENT_SOFT : SURFACE_2, padding: '5px 11px', borderRadius: 100, border: `1px solid ${c.ctaA ? ACCENT + '44' : HAIR_2}`, flexShrink: 0 }}>{c.cta}</div>
        </div>
      ))}
      {/* Bottom nav */}
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '10px 0 6px', borderTop: `1px solid ${HAIR_2}`, marginTop: 'auto', flexShrink: 0 }}>
        {[['Home', true], ['Requests', false], ['Track', false], ['Profile', false]].map(([label, active]) => (
          <div key={label as string} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            <div style={{ width: 20, height: 20, borderRadius: 6, background: active ? ACCENT_SOFT : SURFACE_2 }} />
            <div style={{ fontFamily: FM, fontSize: 8, color: active ? ACCENT : FAINT, letterSpacing: '.1em' }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  )

  return null
}

/* ───── MARQUEE ─────────────────────────────────────────────── */
function MarqueeStrip() {
  const words = [
    'AI Matching', 'Candidate Flow', 'Employee Dashboard',
    'Referral Tracking', 'Resume Match', 'Multi-sided Platform',
    'Trust Score', 'AI Message', 'Referral Pipeline', '3 User Types',
  ]
  const loop = [...words, ...words]
  return (
    <section style={{
      padding: '32px 0', background: BG,
      borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`,
      overflow: 'hidden', position: 'relative',
    }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', gap: 56, whiteSpace: 'nowrap', width: 'max-content' }}
      >
        {loop.map((w, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 56,
            fontFamily: FD, fontWeight: 700,
            fontSize: 'clamp(24px,3vw,40px)',
            color: INK, letterSpacing: '-0.03em',
          }}>
            {w}
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: ACCENT, flexShrink: 0 }} />
          </div>
        ))}
      </motion.div>
    </section>
  )
}

/* ───── COUNTER ─────────────────────────────────────────────── */
function Counter({ to, suffix = '', duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const ref    = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const mv     = useMotionValue(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration, ease: [0.22, 1, 0.36, 1] })
    const u = mv.on('change', v => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}` })
    return () => { c.stop(); u() }
  }, [inView])
  return <span ref={ref}>0{suffix}</span>
}

/* ───── SCROLL PROGRESS BAR ─────────────────────────────────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const sx = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.2 })
  return (
    <motion.div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 2,
      background: ACCENT, transformOrigin: '0 0', scaleX: sx, zIndex: 100,
    }} />
  )
}

/* ───── SECTION RAIL ────────────────────────────────────────── */
const SECTION_LABELS = [
  '01 / Hero', '02 / Snapshot', '03 / Problem', '04 / Research',
  '05 / Features', '06 / Opportunity', '07 / Personas', '08 / Impact',
  '09 / Outcome',
]
function SectionRail() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-rail]'))
    if (!sections.length) return

    const computeActive = () => {
      const triggerY = window.innerHeight * 0.35
      let currentIdx = 0
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= triggerY) {
          const num = Number(sec.dataset.rail) - 1
          if (!Number.isNaN(num) && num >= 0 && num < SECTION_LABELS.length) {
            currentIdx = num
          }
        }
      }
      setActive(currentIdx)
    }

    computeActive()
    window.addEventListener('scroll', computeActive, { passive: true })
    window.addEventListener('resize', computeActive)
    return () => {
      window.removeEventListener('scroll', computeActive)
      window.removeEventListener('resize', computeActive)
    }
  }, [])

  return (
    <div className="r-rail" style={{
      position: 'fixed', right: 28, top: '50%', transform: 'translateY(-50%)',
      zIndex: 40, display: 'flex', flexDirection: 'column', gap: 10, pointerEvents: 'none',
    }}>
      {SECTION_LABELS.map((label, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end' }}>
          <motion.span
            animate={{ opacity: i === active ? 1 : 0, x: i === active ? 0 : 8 }}
            transition={{ duration: 0.4, ease }}
            style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: INK, fontWeight: 600, whiteSpace: 'nowrap' }}
          >
            {label}
          </motion.span>
          <motion.span
            animate={{ width: i === active ? 22 : 6, background: i === active ? ACCENT : HAIR_2 }}
            transition={{ duration: 0.4, ease }}
            style={{ display: 'inline-block', height: 2, borderRadius: 2 }}
          />
        </div>
      ))}
    </div>
  )
}

/* ───── FEATURE SHOWCASE (sticky horizontal scroll) ─────────── */
const FEATURES = [
  { num: '01', title: 'AI Referral Match',       sub: 'Paste a job URL — AI finds the best employees to ask',        label: 'Matching',   surface: 'Mobile + Web',  variant: 'match'     },
  { num: '02', title: 'Employee Score',           sub: 'Multi-factor trust score: team, tenure, response rate',       label: 'Scoring',    surface: 'Web',           variant: 'score'     },
  { num: '03', title: 'AI Message Generator',     sub: 'Personalized outreach — written by AI, sent by you',         label: 'Outreach',   surface: 'Mobile',        variant: 'message'   },
  { num: '04', title: 'Resume Match',             sub: 'Skill gap analysis, ATS score, and missing keywords',        label: 'Resume',     surface: 'Web',           variant: 'resume'    },
  { num: '05', title: 'Referral Tracking',        sub: 'Six-stage pipeline from request to offer — live status',     label: 'Pipeline',   surface: 'Mobile + Web',  variant: 'tracking'  },
  { num: '06', title: 'Employee Dashboard',       sub: 'Incoming requests, candidate match, earnings — one view',    label: 'Dashboard',  surface: 'Web',           variant: 'dashboard' },
]

const FEAT_COLORS = ['#fbbf24', '#60a5fa', '#f472b6', '#34d399', '#a78bfa', '#fb923c']
const FEAT_W = 780, FEAT_H = 580, FEAT_GAP = 32

function FeatureCard({ index, active, f, color, featH = FEAT_H, split = false }: { index: number; active: number; f: typeof FEATURES[0]; color: string; featH?: number; split?: boolean }) {
  const isActive = index === active
  const distance = Math.abs(index - active)
  const opacity  = distance === 0 ? 1 : distance === 1 ? 0.78 : 0.5

  /* ── SPLIT layout: content LEFT (38%) · skeleton RIGHT (62%) ── */
  if (split) {
    return (
      <motion.div
        animate={{ y: isActive ? -16 : 0, opacity }}
        transition={{ duration: 0.7, ease }}
        whileHover={{ y: isActive ? -22 : -6 }}
        style={{
          flexShrink: 0, width: FEAT_W, height: featH,
          position: 'relative', borderRadius: 22,
          background: color,
          boxShadow: isActive
            ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
            : '0 12px 32px rgba(10,10,10,0.06)',
          display: 'flex', flexDirection: 'row',
          overflow: 'hidden',
        }}>

        {/* Full-card overlays — span both panels so no seam */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.45) 0%, transparent 55%)', zIndex: 0 }} />
        <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(10,10,10,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px', opacity: 0.55, zIndex: 0 }} />

        {/* LEFT content panel */}
        <div style={{ width: '38%', flexShrink: 0, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '28px 24px' }}>
          <div aria-hidden style={{ position: 'absolute', right: -20, bottom: -60, fontFamily: FD, fontWeight: 800, fontSize: 200, color: 'rgba(10,10,10,0.06)', letterSpacing: '-0.06em', lineHeight: 0.85, pointerEvents: 'none', zIndex: 0 }}>{f.num}</div>

          {/* Top: num + surface + title + sub */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: isActive ? 44 : 38, color: INK, letterSpacing: '-0.04em', lineHeight: 0.85, transition: 'font-size 0.4s ease' }}>{f.num}</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.65)', fontWeight: 600, lineHeight: 1.4 }}>{f.surface}</div>
              </div>
              <motion.div
                animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.1 : 1 }}
                transition={{ duration: 0.6, ease }}
                style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, background: isActive ? INK : 'rgba(255,255,255,0.65)', color: isActive ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', boxShadow: isActive ? '0 6px 16px rgba(10,10,10,0.15)' : 'none' }}>
                <ArrowRight size={15} />
              </motion.div>
            </div>
            <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 18, color: INK, letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: 10 }}>{f.title}</div>
            <div style={{ fontFamily: FB, fontSize: 12.5, color: 'rgba(10,10,10,0.72)', lineHeight: 1.6, fontWeight: 400 }}>{f.sub}</div>
          </div>
          {/* Bottom: label */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'rgba(255,255,255,0.70)', borderRadius: 100, fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: INK_2, fontWeight: 600, backdropFilter: 'blur(6px)' }}>
              {f.label}
            </div>
          </div>
        </div>

        {/* RIGHT skeleton panel — 24px top/bottom, flush right */}
        <div style={{ flex: 1, position: 'relative', zIndex: 1, padding: '24px 0', overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%', background: SURFACE, borderRadius: '10px 0 0 10px', padding: 16, overflow: 'hidden' }}>
            <SkeletonFrame variant={f.variant} />
          </div>
        </div>
      </motion.div>
    )
  }

  /* ── DEFAULT vertical layout ── */
  return (
    <motion.div
      animate={{ y: isActive ? -16 : 0, opacity }}
      transition={{ duration: 0.7, ease }}
      whileHover={{ y: isActive ? -22 : -6 }}
      style={{
        flexShrink: 0, width: FEAT_W, height: featH,
        position: 'relative', borderRadius: 22,
        background: color,
        boxShadow: isActive
          ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
          : '0 12px 32px rgba(10,10,10,0.06)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.45) 0%, transparent 55%)', zIndex: 0 }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(10,10,10,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px', opacity: 0.55, zIndex: 0 }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 92% 96%, rgba(10,10,10,0.10) 0%, transparent 50%)', zIndex: 0 }} />
      <div aria-hidden style={{ position: 'absolute', right: -40, bottom: -80, fontFamily: FD, fontWeight: 800, fontSize: 380, color: 'rgba(10,10,10,0.06)', letterSpacing: '-0.06em', lineHeight: 0.85, pointerEvents: 'none', zIndex: 0 }}>{f.num}</div>

      <div style={{ padding: '24px 28px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6 }}>
            <div style={{ fontFamily: FD, fontWeight: 800, fontSize: isActive ? 48 : 42, color: INK, letterSpacing: '-0.04em', lineHeight: 0.85, transition: 'font-size 0.4s ease' }}>{f.num}</div>
            <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.65)', fontWeight: 600 }}>{f.surface}</div>
          </div>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.025em', lineHeight: 1.15 }}>{f.title}</div>
        </div>
        <motion.div
          animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.15 : 1 }}
          transition={{ duration: 0.6, ease }}
          style={{ width: 44, height: 44, borderRadius: '50%', flexShrink: 0, background: isActive ? INK : 'rgba(255,255,255,0.65)', color: isActive ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', boxShadow: isActive ? '0 6px 16px rgba(10,10,10,0.15)' : 'none' }}
        >
          <ArrowRight size={18} />
        </motion.div>
      </div>

      <div style={{ flex: 1, padding: '16px 22px 20px', display: 'flex', alignItems: 'stretch', minHeight: 0, position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1, borderRadius: 14, background: BG, border: `1px solid ${HAIR}`, padding: 16, boxShadow: isActive ? '0 14px 36px rgba(10,10,10,0.10)' : '0 6px 18px rgba(10,10,10,0.04)', transition: 'box-shadow 0.5s', overflow: 'hidden' }}>
          <SkeletonFrame variant={f.variant} />
        </div>
      </div>

      <div style={{ padding: '14px 22px 22px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 11px', background: 'rgba(255,255,255,0.70)', borderRadius: 100, fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: INK_2, fontWeight: 600, backdropFilter: 'blur(6px)' }}>
          {f.label}
        </div>
      </div>
    </motion.div>
  )
}

function FeatureShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [isWide, setIsWide] = useState(true)
  const [featH, setFeatH] = useState(FEAT_H)
  const [isSplit, setIsSplit] = useState(false)

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth
      setIsWide(vw > 1024)
      setIsSplit(vw >= 1100 && vw < 1700)
      // nav(64) + header(~96) + bottom(~56) + breathing(~56) = 272px
      setFeatH(Math.min(FEAT_H, window.innerHeight - 272))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', v => {
    const idx = Math.min(Math.floor(v * FEATURES.length), FEATURES.length - 1)
    if (idx !== active) setActive(Math.max(0, idx))
  })

  const translateRange = (FEATURES.length - 1) * (FEAT_W + FEAT_GAP) - 120
  const x       = useTransform(scrollYProgress, [0, 1], [0, -Math.max(0, translateRange)])
  const xSpring = useSpring(x, { stiffness: 80, damping: 22, mass: 0.4 })
  const progressW = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const goTo = (idx: number) => {
    const sec = sectionRef.current
    if (!sec) return
    const rect         = sec.getBoundingClientRect()
    const scrollStart  = window.scrollY + rect.top
    const duration     = sec.offsetHeight - window.innerHeight
    window.scrollTo({ top: scrollStart + ((idx + 0.5) / FEATURES.length) * duration, behavior: 'smooth' })
  }

  if (!isWide) return (
    <section data-rail="05" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <Eyebrow>05 / Core Features</Eyebrow>
        <H2>Six features. <span style={{ color: ACCENT }}>Zero friction.</span></H2>
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
          {FEATURES.map((f, i) => (
            <motion.div key={f.num} {...fade(i * 0.04)} style={{ padding: 24, borderRadius: 18, background: FEAT_COLORS[i] }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 44, color: INK, letterSpacing: '-0.04em', lineHeight: 1 }}>{f.num}</div>
                <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowRight size={16} color={INK} />
                </div>
              </div>
              <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.6)', marginBottom: 6 }}>{f.surface}</div>
              <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 18, color: INK, letterSpacing: '-0.02em', marginBottom: 8 }}>{f.title}</div>
              <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300, margin: 0 }}>{f.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )

  return (
    <section ref={sectionRef} style={{ height: `${FEATURES.length * 90}vh`, position: 'relative', background: SURFACE }}>
      <div style={{ position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {/* Background grid */}
        <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none', backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`, backgroundSize: '60px 60px', maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 80%)' }} />

        {/* Header */}
        <div style={{ maxWidth: 1400, margin: '0 auto', width: '100%', padding: '24px clamp(32px,4vw,56px) 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'clamp(24px,4vw,60px)', position: 'relative', zIndex: 3, flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: ACCENT, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'inline-block', width: 24, height: 1, background: ACCENT }} />
              Six features · One seamless flow
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2 initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease }} style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(28px,3.4vw,42px)', color: INK, letterSpacing: '-0.035em', lineHeight: 1.0, margin: 0 }}>
                Built for candidates. <span style={{ color: ACCENT }}>Loved by employees.</span>
              </motion.h2>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: FM, fontSize: 10, letterSpacing: '.2em', color: MUTE, minWidth: 180 }}>
              <span style={{ color: INK, fontWeight: 700 }}>0{active + 1}</span>
              <div style={{ flex: 1, height: 1, background: HAIR_2, position: 'relative', overflow: 'hidden' }}>
                <motion.div style={{ position: 'absolute', inset: 0, background: ACCENT, width: progressW }} />
              </div>
              <span>/ 0{FEATURES.length}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} style={{ width: 32, height: 32, borderRadius: '50%', background: BG, border: `1px solid ${HAIR_2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: active === 0 ? 'not-allowed' : 'pointer', opacity: active === 0 ? 0.35 : 1, color: INK }}>
                <ArrowLeft size={12} />
              </button>
              <button onClick={() => goTo(Math.min(FEATURES.length - 1, active + 1))} disabled={active === FEATURES.length - 1} style={{ width: 32, height: 32, borderRadius: '50%', background: INK, border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: active === FEATURES.length - 1 ? 'not-allowed' : 'pointer', opacity: active === FEATURES.length - 1 ? 0.35 : 1 }}>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', zIndex: 2 }}>
          <motion.div style={{ x: xSpring, display: 'flex', gap: FEAT_GAP, paddingLeft: 40, paddingRight: 160, alignItems: 'center' }}>
            {FEATURES.map((f, i) => (
              <FeatureCard key={f.num} index={i} active={active} f={f} color={FEAT_COLORS[i]} featH={featH} split={isSplit} />
            ))}
          </motion.div>
        </div>

        {/* Footer */}
        <div style={{ maxWidth: 1400, margin: '0 auto', width: '100%', padding: '8px clamp(32px,4vw,56px) 16px', position: 'relative', zIndex: 3, flexShrink: 0, display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto', gap: 'clamp(20px,3vw,40px)', alignItems: 'center' }}>
          <h3 style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(18px,1.8vw,24px)', color: INK, letterSpacing: '-0.03em', lineHeight: 1.1, margin: 0, whiteSpace: 'nowrap' }}>
            Referral in <span style={{ color: ACCENT }}>minutes.</span>
          </h3>
          <div />
          <div />
        </div>
      </div>
    </section>
  )
}

/* ───── PROBLEM ACCORDION ────────────────────────────────────── */
const PROBLEM_ITEMS = [
  { k: '01', t: 'COLD MESSAGING NEVER WORKS',  b: 'Candidates spend hours writing to hundreds of employees on LinkedIn. Most messages are ignored. The rejection is not personal — it is structural.' },
  { k: '02', t: 'NO WAY TO JUDGE FIT',         b: 'Employees receive referral requests but have no way to quickly judge if a candidate is qualified. Reviewing a full resume per request is not realistic.' },
  { k: '03', t: 'REFERRAL REQUESTS PILE UP',   b: 'Good-natured employees who want to help become overwhelmed. Without a system, even willing referrers drop the ball due to volume and no prioritization.' },
  { k: '04', t: 'ZERO TRACKING OR VISIBILITY', b: 'Once a referral is submitted, both the candidate and the referrer lose all visibility. There is no update, no feedback, and no way to know what happened.' },
]

function ProblemAccordion() {
  const [open, setOpen] = useState(0)

  const visuals: Record<string, JSX.Element> = {
    '0': (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 12, padding: 20 }}>
        {['Hi, can you refer me?', 'Please refer me for this role', 'Hey! Refer me?', 'Sir please referral'].map((msg, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, opacity: 1 - i * 0.2 }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: SURFACE_2, flexShrink: 0 }} />
            <div style={{ flex: 1, background: SURFACE_2, borderRadius: '12px 12px 12px 2px', padding: '8px 12px' }}>
              <div style={{ fontFamily: FB, fontSize: 12, color: BODY }}>{msg}</div>
            </div>
            <div style={{ fontFamily: FM, fontSize: 9, color: FAINT, whiteSpace: 'nowrap' }}>Unread</div>
          </div>
        ))}
      </div>
    ),
    '1': (
      <div style={{ width: '100%', height: '100%', padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: SURFACE_2, borderRadius: 12, padding: 16, flex: 1 }}>
          <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.18em', textTransform: 'uppercase', marginBottom: 10 }}>Incoming Request</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: HAIR_2 }} />
            <div style={{ flex: 1 }}>
              <div style={{ height: 7, background: HAIR_2, borderRadius: 4, marginBottom: 5, width: '50%' }} />
              <div style={{ height: 5, background: HAIR, borderRadius: 4, width: '35%' }} />
            </div>
          </div>
          <div style={{ padding: 12, background: BG, borderRadius: 8, border: `1px solid ${HAIR}` }}>
            <div style={{ fontFamily: FB, fontSize: 12, color: BODY, lineHeight: 1.5 }}>Attached 8-page resume. Please review and refer if suitable.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1, height: 32, background: SURFACE_2, borderRadius: 8, border: `1px solid ${HAIR}` }} />
          <div style={{ flex: 1, height: 32, background: SURFACE_2, borderRadius: 8, border: `1px solid ${HAIR}` }} />
        </div>
      </div>
    ),
    '2': (
      <div style={{ width: '100%', height: '100%', padding: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[24, 18, 13, 9, 6].map((count, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontFamily: FM, fontSize: 10, color: MUTE, width: 60, flexShrink: 0 }}>Day {i + 1}</div>
            <div style={{ flex: 1, height: 20, background: ACCENT, borderRadius: 4, opacity: 0.15 + i * 0.12, maxWidth: `${100 - i * 14}%` }} />
            <div style={{ fontFamily: FM, fontSize: 10, color: INK, fontWeight: 600 }}>{count}</div>
          </div>
        ))}
        <div style={{ marginTop: 8, padding: 10, background: SURFACE_2, borderRadius: 8 }}>
          <div style={{ fontFamily: FM, fontSize: 9, color: MUTE, letterSpacing: '.14em', textTransform: 'uppercase' }}>Response Rate</div>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 20, color: INK, marginTop: 4 }}>3%</div>
        </div>
      </div>
    ),
    '3': (
      <div style={{ width: '100%', height: '100%', padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16 }}>
        {['Referral Submitted', 'Under Review', 'Interview Scheduled', 'Decision Pending'].map((step, i) => (
          <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: i === 0 ? ACCENT_SOFT : SURFACE_2, border: `2px solid ${i === 0 ? ACCENT : HAIR_2}`, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {i === 0 && <div style={{ width: 8, height: 8, borderRadius: '50%', background: ACCENT }} />}
            </div>
            <div style={{ fontFamily: FB, fontSize: 13, color: i === 0 ? INK : FAINT }}>{step}</div>
            {i > 0 && <div style={{ marginLeft: 'auto', fontFamily: FM, fontSize: 9, color: FAINT, letterSpacing: '.14em' }}>Unknown</div>}
          </div>
        ))}
      </div>
    ),
  }

  return (
    <section data-rail="03" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <Eyebrow>03 / The Problem</Eyebrow>
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h2 initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease }} style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(36px,5vw,68px)', color: INK, letterSpacing: '-0.04em', lineHeight: 1, margin: 0, textTransform: 'uppercase' }}>
            Hiring referrals are <span style={{ color: ACCENT }}>broken</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{ fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)', letterSpacing: '.22em', textTransform: 'uppercase', color: INK_2, marginBottom: 28, fontWeight: 500 }}>
          For candidates · For employees · For recruiters
        </motion.h3>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="r-split">
          {/* LEFT */}
          <div>
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)', color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 540 }}>
                We conducted 18 interviews across three user types. The same four friction
                points kept surfacing — regardless of whether we spoke to a job seeker,
                a senior engineer, or a hiring manager.
              </motion.p>
            </div>
            <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {['Job Seekers', 'Software Engineers', 'Recruiters'].map(p => (
                <span key={p} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600, padding: '6px 12px', borderRadius: 100, background: ACCENT_SOFT, border: `1px solid ${ACCENT_SOFT}` }}>{p}</span>
              ))}
            </motion.div>

            <div>
              {PROBLEM_ITEMS.map((item, i) => {
                const isOpen = open === i
                return (
                  <motion.div key={item.k} {...fade(0.04 * i)} style={{ borderTop: `1px solid ${HAIR_2}`, borderBottom: i === PROBLEM_ITEMS.length - 1 ? `1px solid ${HAIR_2}` : 'none' }}>
                    <button onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', padding: '20px 4px', textAlign: 'left', display: 'grid', gridTemplateColumns: '40px minmax(0,1fr) 28px', alignItems: 'center', gap: 14 }}>
                      <span style={{ fontFamily: FM, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: '.08em' }}>{item.k}.</span>
                      <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(14px,1.4vw,18px)', color: INK, letterSpacing: '-0.01em' }}>{item.t}</span>
                      <span style={{ width: 28, height: 28, borderRadius: '50%', background: isOpen ? ACCENT : 'transparent', border: `1px solid ${isOpen ? ACCENT : HAIR_2}`, color: isOpen ? '#fff' : INK, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'background 0.3s, border-color 0.3s' }}>
                        {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                      </span>
                    </button>
                    <motion.div initial={false} animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }} transition={{ duration: 0.4, ease }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '0 4px 22px 54px' }}>
                        <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 460 }}>{item.b}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ position: 'sticky', top: 100 }} className="r-ch-visual">
            <AnimatePresence mode="wait">
              <motion.div key={`prob-${open}`} initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, y: -12 }} transition={{ duration: 0.5, ease }}>
                <div style={{ width: '100%', borderRadius: 18, overflow: 'hidden', background: BG, border: `1px solid ${HAIR}`, aspectRatio: '4/5' }}>
                  {visuals[String(open >= 0 ? open : 0)]}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── MAIN EXPORT ──────────────────────────────────────────── */
export function ReferoCaseStudy({ onBack }: { onBack: () => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY       = useTransform(heroProg, [0, 1], [0, -60])
  const heroOpacity = useTransform(heroProg, [0, 0.9], [1, 0])

  return (
    <div style={{ background: BG, color: INK, fontFamily: FB, minHeight: '100vh' }}>
      <ScrollProgress />
      <SectionRail />

      {/* STICKY NAV */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(20px) saturate(180%)', borderBottom: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '18px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', border: 'none', color: INK, fontFamily: FB, fontSize: 13, fontWeight: 500, cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={15} /> Index
          </button>
          <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE }}>
            <span style={{ color: INK }}>REFERO</span> · Case · 2025
          </div>
        </div>
      </header>

      {/* 01 · HERO */}
      <motion.section ref={heroRef} style={{ padding: 'clamp(80px,11vw,140px) 32px clamp(60px,8vw,100px)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none', backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`, backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity, maxWidth: MAX_W, margin: '0 auto', position: 'relative' }}>
          <motion.div {...fade()} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, flexWrap: 'wrap' }}>
            <span style={{ color: ACCENT }}>● Case 04</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>AI Platform</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>iOS · Android · Web</span>
          </motion.div>

          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1 initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }} style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(44px,7.5vw,108px)', color: INK, letterSpacing: '-0.045em', lineHeight: 0.96, margin: 0, maxWidth: 1100 }}>
              Referrals that actually <span style={{ color: ACCENT }}>work.</span>
            </motion.h1>
          </div>
          <div style={{ overflow: 'hidden', marginBottom: 32 }}>
            <motion.h1 initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2, ease }} style={{ fontFamily: FD, fontWeight: 400, fontStyle: 'italic', fontSize: 'clamp(32px,5vw,72px)', color: BODY, letterSpacing: '-0.04em', lineHeight: 0.96, margin: 0 }}>
              <span style={{ fontWeight: 700, fontStyle: 'normal', color: ACCENT }}>AI-powered</span> referral platform.
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 680, margin: '0 0 56px' }}>
            Finding a referral is harder than applying. Refero connects qualified candidates
            with the right employees — through AI matching, personalized outreach, and
            transparent tracking from request to offer.
          </motion.p>

          <motion.div {...fade(0.24)} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 'clamp(20px,3vw,40px)', paddingTop: 32, borderTop: `1px solid ${HAIR_2}` }}>
            {[
              ['Role',        'Lead Product Designer'],
              ['Duration',    '6 Weeks · 2025'],
              ['Domain',      'HR Tech · AI'],
              ['Platform',    'iOS · Android · Web'],
              ['Users',       'Candidates · Employees · Recruiters'],
              ['Focus',       'End-to-end product thinking'],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, marginBottom: 8 }}>{k}</div>
                <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em', lineHeight: 1.35 }}>{v}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }} style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE }}>
          <span>Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </motion.section>

      <MarqueeStrip />

      {/* FEATURE SHOWCASE */}
      <FeatureShowcase />

      {/* 02 · SNAPSHOT */}
      <section data-rail="02" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>02 / Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'Referrals are unstructured. Candidates cold message. Employees ignore. No one tracks anything.',   tag: 'S1' },
              { k: 'Solution', v: 'One AI-powered platform connecting candidates to the right employees with smart tools for both.',  tag: 'S2' },
              { k: 'Approach', v: 'Interview all three user types. Map the referral journey. Design end-to-end, not screen by screen.', tag: 'S3' },
              { k: 'Outcome',  v: 'A trusted, trackable referral flow that improves experience for candidates, employees, and recruiters.', tag: 'S4' },
            ].map((c, i) => (
              <motion.div key={c.k} {...fade(i * 0.04)} whileHover={{ y: -6 }} transition={{ duration: 0.4, ease }} style={{ position: 'relative', padding: 'clamp(24px,2.6vw,32px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden', cursor: 'default' }}>
                <div aria-hidden style={{ position: 'absolute', right: 14, bottom: 14, width: 72, height: 56, backgroundImage: `radial-gradient(${HAIR_2} 1px, transparent 1px)`, backgroundSize: '10px 10px', opacity: 0.55, pointerEvents: 'none' }} />
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600 }}>{c.k}</div>
                  <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', color: ACCENT, fontWeight: 700, padding: '4px 8px', borderRadius: 6, background: ACCENT_SOFT }}>{c.tag}</div>
                </div>
                <p style={{ position: 'relative', fontFamily: FD, fontWeight: 600, fontSize: 'clamp(16px,1.5vw,20px)', color: INK, letterSpacing: '-0.02em', lineHeight: 1.35, margin: 0 }}>{c.v}</p>
                <div aria-hidden style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, background: ACCENT, opacity: 0.6 }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · PROBLEM ACCORDION */}
      <ProblemAccordion />

      {/* 04 · RESEARCH */}
      <section data-rail="04" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>04 / Research</Eyebrow>
          <H2><span style={{ color: ACCENT }}>18 interviews.</span> One clear signal.</H2>
          <Lede>10 job seekers, 5 software engineers, and 3 recruiters — all pointing at the same structural failure.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { n: 89, suf: '%', label: 'Candidates', body: "don't know which employee to contact at their target company" },
              { n: 76, suf: '%', label: 'Employees',  body: 'ignore referral requests because the messages are too generic' },
              { n: 71, suf: '%', label: 'Candidates', body: 'never receive any reply to their outreach — not even a rejection' },
              { n: 82, suf: '%', label: 'Employees',  body: 'said they want an easier way to manage and triage referral requests' },
            ].map((stat, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(24px,2.6vw,36px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(52px,7vw,80px)', color: ACCENT, letterSpacing: '-0.045em', lineHeight: 1 }}>
                  <Counter to={stat.n} suffix={stat.suf} duration={1.6} />
                </div>
                <div>
                  <span style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>{stat.label} </span>
                  <span style={{ fontFamily: FB, fontSize: 'clamp(14px,1.2vw,16px)', color: BODY, fontWeight: 300, lineHeight: 1.6 }}>{stat.body}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · FEATURE SHOWCASE already rendered above as section 05 */}

      {/* 06 · OPPORTUNITY FLOW */}
      <section data-rail="06" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / Opportunity</Eyebrow>
          <H2>One platform. <span style={{ color: ACCENT }}>End to end.</span></H2>
          <Lede>We mapped the complete referral journey — six steps from intent to interview — and designed Refero around every hand-off.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="r-flow">
            {[
              { n: '01', title: 'Paste Job URL',           sub: 'Zero-friction entry. AI extracts company, role, skills.' },
              { n: '02', title: 'AI Finds Employees',       sub: 'Scored by department, tenure, and response history.' },
              { n: '03', title: 'AI Crafts Message',        sub: 'Personalised to the role, candidate background, and employee context.' },
              { n: '04', title: 'Employee Reviews',         sub: 'Clean one-screen profile view. Decide in under 60 seconds.' },
              { n: '05', title: 'Referral Submitted',       sub: 'One tap. ATS-synced. Timestamped.' },
              { n: '06', title: 'Candidate Tracks Live',    sub: 'Six-stage status from request to offer, updated in real time.' },
            ].map((step, i) => (
              <motion.div key={step.n} {...fade(i * 0.06)} style={{ padding: '28px 28px 32px', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 16, position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 44, color: ACCENT, opacity: 0.10, letterSpacing: '-0.05em', lineHeight: 1, marginBottom: 20 }}>{step.n}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', lineHeight: 1.25, marginBottom: 8 }}>{step.title}</div>
                <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.65, fontWeight: 300, margin: 0 }}>{step.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · PERSONAS */}
      <section data-rail="07" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / Personas</Eyebrow>
          <H2>Two users. <span style={{ color: ACCENT }}>One broken system.</span></H2>
          <Lede>Both want the same outcome — a successful referral — but every current tool makes it harder for both of them.</Lede>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20 }} className="r-snapshot">
            {[
              {
                num: '01', name: 'Arjun M.', role: 'Job Seeker', age: 24, title: 'Software Engineer', Icon: GraduationCap,
                goal: 'Get a referral for a Google SWE role without a warm contact.',
                situation: 'Arjun has been applying through job boards for months with no callbacks. He knows referrals increase interview chances by 5× but has no direct connections at his target companies.',
                pains: ['Sends 50+ messages with no response', 'No way to know if message was seen', 'Writes every message from scratch', 'Cannot track referral after sending'],
              },
              {
                num: '02', name: 'Sneha R.', role: 'Senior Engineer', age: 29, title: 'SWE · Microsoft', Icon: Briefcase,
                goal: 'Refer strong candidates without drowning in DMs.',
                situation: 'Sneha receives 10–15 referral requests a week. She wants to help, but has no way to triage quickly, evaluate fit, or track what she has already submitted.',
                pains: ['Buried in generic referral DMs', 'No quick way to evaluate candidates', 'No dashboard to track submissions', 'Loses referral bonus due to disorganisation'],
              },
            ].map((p, i) => (
              <motion.div key={p.role} {...fade(i * 0.08)} style={{ borderRadius: 20, overflow: 'hidden', border: `1px solid ${HAIR_2}`, background: BG }}>

                {/* ── Dark header ── */}
                <div style={{ padding: '28px 32px', background: INK, position: 'relative', overflow: 'hidden' }}>
                  <div aria-hidden style={{ position: 'absolute', right: -8, top: -18, fontFamily: FD, fontWeight: 800, fontSize: 130, color: '#fff', opacity: 0.04, letterSpacing: '-0.05em', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>{p.num}</div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, position: 'relative' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <p.Icon size={21} color="rgba(255,255,255,0.80)" strokeWidth={1.5} />
                    </div>
                    <div>
                      <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginBottom: 5 }}>{p.role}</div>
                      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: '#fff', letterSpacing: '-0.03em', lineHeight: 1 }}>{p.name}</div>
                      <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.38)', marginTop: 7 }}>{p.age} · {p.title}</div>
                    </div>
                  </div>
                </div>

                {/* ── Body ── */}
                <div style={{ padding: '28px 32px' }}>
                  {/* Goal */}
                  <div style={{ paddingLeft: 14, borderLeft: `3px solid ${ACCENT}`, marginBottom: 22 }}>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, marginBottom: 6 }}>Goal</div>
                    <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 15, color: INK, lineHeight: 1.4 }}>{p.goal}</div>
                  </div>
                  {/* Situation */}
                  <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.7, fontWeight: 300, margin: '0 0 22px' }}>{p.situation}</p>
                  {/* Pain chips */}
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, marginBottom: 12 }}>Pain points</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                    {p.pains.map(pain => (
                      <div key={pain} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 12px', background: SURFACE, borderRadius: 10, border: `1px solid ${HAIR_2}` }}>
                        <div style={{ width: 16, height: 16, borderRadius: 5, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                          <X size={9} color={ACCENT} strokeWidth={2.5} />
                        </div>
                        <div style={{ fontFamily: FB, fontSize: 12, color: INK_2, lineHeight: 1.4, fontWeight: 400 }}>{pain}</div>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · IMPACT */}
      <section data-rail="08" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Impact</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>success</span> looks like.</H2>
          <Lede>These are the metrics that define whether Refero works — not just for the product, but for every person who uses it.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { metric: 'Referral Acceptance Rate',   target: 'vs 3% cold message avg',   Icon: TrendingUp      },
              { metric: 'Time to First Referral',      target: 'Under 10 minutes',          Icon: Zap             },
              { metric: 'Interview Conversion',        target: '5× vs job boards',          Icon: CheckCircle2    },
              { metric: 'Employee Response Rate',      target: '60%+ with AI message',      Icon: Mail            },
              { metric: 'Referral Bonus Earned',       target: 'Per employee per quarter',  Icon: BadgeDollarSign },
              { metric: 'Offer Conversion',            target: 'From referral to hire',     Icon: Target          },
            ].map((m, i) => (
              <motion.div key={m.metric} {...fade(i * 0.05)} style={{ padding: 28, background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <DuoIcon icon={m.Icon} bg={ACCENT_SOFT} fg={ACCENT} size={44} radius={12} />
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', lineHeight: 1.25 }}>{m.metric}</div>
                <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600 }}>{m.target}</div>
                <div style={{ height: 3, background: HAIR_2, borderRadius: 2, overflow: 'hidden', marginTop: 4 }}>
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${[72, 85, 68, 60, 55, 78][i]}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: i * 0.1, ease }} style={{ height: '100%', background: ACCENT, borderRadius: 2 }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · OUTCOME */}
      <section data-rail="09" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Outcome</Eyebrow>
          <H2>Referral, <span style={{ color: ACCENT }}>reimagined.</span></H2>
          <motion.p {...fade(0.1)} style={{ fontFamily: FB, fontSize: 'clamp(15px,1.3vw,18px)', color: BODY, lineHeight: 1.75, fontWeight: 300, maxWidth: READ_W, marginTop: 24, marginBottom: 56 }}>
            Refero transforms employee referrals from an unstructured networking activity
            into a trusted, AI-assisted hiring workflow. By connecting qualified candidates
            with the right employees and providing transparent tracking, the platform
            improves the experience for all three sides of hiring while increasing
            referral quality and efficiency.
          </motion.p>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 64 }}>
            {['AI-powered matching', 'Multi-sided marketplace', 'End-to-end tracking', 'Trust and reputation systems', 'Complex workflows and dashboards', 'Enterprise and consumer UX'].map((tag, i) => (
              <motion.span key={tag} {...fade(i * 0.04)} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600, padding: '8px 16px', borderRadius: 100, background: ACCENT_SOFT, border: `1px solid ${ACCENT_SOFT}` }}>
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.div {...fade(0.2)} style={{ padding: 'clamp(32px,4vw,56px)', background: ACCENT, borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 32, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)', marginBottom: 12 }}>What this project demonstrates</div>
              <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(22px,2.8vw,36px)', color: '#fff', letterSpacing: '-0.03em', lineHeight: 1.15, maxWidth: 560 }}>
                Senior product design skills across multiple user groups with interconnected experiences.
              </div>
            </div>
            <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', color: INK, border: 'none', padding: '16px 28px', borderRadius: 100, fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
              View all work <ArrowUpRight size={15} />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
