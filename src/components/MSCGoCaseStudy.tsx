import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, animate, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, Plus, Minus, Check, X } from 'lucide-react'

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
const ACCENT    = '#c41e3a'
const ACCENT_SOFT = '#fff1f2'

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
function Eyebrow({ children, color = ACCENT }: { children: any; color?: string }) {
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

function MarqueeStrip() {
  const words = [
    'OTP Login', 'Workshop Setup', 'Live Bookings',
    'Revenue Dashboard', 'Team Management', 'Multi-workshop',
    'Booking Lifecycle', '73 Screens', '5 Core Modules',
    'B2B Mobile', 'Service Ops', 'Go Live in Minutes',
  ]
  const loop = [...words, ...words]
  return (
    <section style={{
      padding: '32px 0', background: BG,
      borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`,
      overflow: 'hidden',
    }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', gap: 56, whiteSpace: 'nowrap', width: 'max-content' }}
      >
        {loop.map((w, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 56,
            fontFamily: FD, fontWeight: 700,
            fontSize: 'clamp(28px,3.4vw,44px)',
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

function H2({ children, max = 900 }: { children: any; max?: number }) {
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

function Lede({ children, max = READ_W }: { children: any; max?: number }) {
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

function Counter({ to, suffix = '', duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const mv = useMotionValue(0)
  const [display, setDisplay] = useState('0')
  useEffect(() => {
    if (!inView) return
    const controls = animate(mv, to, {
      duration,
      ease: 'easeOut',
      onUpdate: v => setDisplay(String(Math.round(v))),
    })
    return controls.stop
  }, [inView])
  return <span ref={ref}>{display}{suffix}</span>
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })
  return (
    <motion.div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 2,
      background: ACCENT, transformOrigin: '0%', scaleX, zIndex: 200,
    }} />
  )
}

const SECTION_LABELS = [
  '01 / Hero', '02 / Snapshot', '03 / Challenge', '04 / Research',
  '05 / Competitive Analysis', '06 / User Personas', '07 / Customer Journey',
  '08 / Card Sorting', '09 / Information Architecture',
  '10 / Principles', '11 / Solution', '12 / Workflow',
  '13 / Impact', '14 / Before & After', '15 / Decisions', '16 / Reflection',
  '17 / Next',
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
    <div style={{
      position: 'fixed', right: 24, top: '50%', transform: 'translateY(-50%)',
      display: 'flex', flexDirection: 'column', gap: 10, zIndex: 100,
    }} className="r-rail">
      {SECTION_LABELS.map((label, i) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
          <motion.span
            animate={{ opacity: i === active ? 1 : 0, x: i === active ? 0 : 8 }}
            transition={{ duration: 0.4, ease }}
            style={{
              fontFamily: FM, fontSize: 9, letterSpacing: '.22em',
              textTransform: 'uppercase', color: INK, fontWeight: 600,
              whiteSpace: 'nowrap',
            }}>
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

function MagneticButton({ children, onClick, variant = 'primary' }: { children: any; onClick?: () => void; variant?: 'primary' | 'ghost' }) {
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const isPrimary = variant === 'primary'
  return (
    <motion.button
      ref={ref} onClick={onClick}
      onMouseMove={e => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{
        x: sx, y: sy,
        display: 'inline-flex', alignItems: 'center', gap: 10,
        background: isPrimary ? INK : 'transparent',
        color: isPrimary ? '#fff' : INK,
        border: isPrimary ? 'none' : `1px solid ${HAIR_2}`,
        padding: '18px 28px', borderRadius: 100,
        fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer',
      }}>
      {children}
    </motion.button>
  )
}

/* ───── HORIZONTAL PRODUCT SHOWCASE ─────────────────────────── */

const MODULES = [
  { num: '01', title: 'Dashboard',    b: 'Real-time revenue, booking counts, and weekly performance charts — everything a workshop owner needs at a glance.',                 label: 'Dashboard',   surface: 'Mobile', img: '/MSCDashboard.webp', fit: 'cover' as const, pos: 'left top'    },
  { num: '02', title: 'Onboarding',   b: '5-step setup from registration to LIVE. Services, team, location, documents, and photos — done in one session.',                   label: 'Onboarding',  surface: 'Mobile', img: '/Onboarding.webp',   fit: 'cover' as const, pos: 'center top' },
  { num: '03', title: 'Bookings',     b: 'Full booking lifecycle per vehicle and service. Real-time alerts, job assignment, and status tracking in one flow.',                label: 'Bookings',    surface: 'Mobile', img: '/Booking.webp',      fit: 'cover' as const, pos: 'center top' },
  { num: '04', title: 'My Workshop',  b: 'Services, documents, location, and photos. Multi-workshop support with role-based access — manage everything from one profile.',   label: 'Workshop',    surface: 'Mobile', img: '/My Workshop.webp',  fit: 'cover' as const, pos: 'center top' },
  { num: '05', title: 'Profile',      b: 'Account settings, subscription management, and checkout. The operational back-office for the workshop owner.',                     label: 'Profile',     surface: 'Mobile', img: '/More.webp',         fit: 'cover' as const, pos: 'center top' },
]

const CARD_W = 780
const CARD_H = 580
const CARD_SPECS = [
  { w: CARD_W, h: CARD_H, bg: '#f43f5e', y: 0, extend: false }, // 01 rose
  { w: CARD_W, h: CARD_H, bg: '#f59e0b', y: 0, extend: false }, // 02 amber
  { w: CARD_W, h: CARD_H, bg: '#10b981', y: 0, extend: false }, // 03 emerald
  { w: CARD_W, h: CARD_H, bg: '#3b82f6', y: 0, extend: false }, // 04 blue
  { w: CARD_W, h: CARD_H, bg: '#8b5cf6', y: 0, extend: false }, // 05 violet
]
const GAP = 32

function ModuleCard({ index, active, m, spec, split = false }: {
  index: number; active: number; m: typeof MODULES[number]; spec: typeof CARD_SPECS[number]; split?: boolean
}) {
  const isActive = index === active
  const distance = Math.abs(index - active)
  const isColored = spec.bg !== BG
  const opacity = distance === 0 ? 1 : distance === 1 ? 0.78 : 0.5

  if (split) {
    return (
      <motion.div
        animate={{ y: spec.y + (isActive ? -16 : 0), opacity }}
        transition={{ duration: 0.7, ease }}
        whileHover={{ y: spec.y + (isActive ? -22 : -6) }}
        style={{
          flexShrink: 0, width: spec.w, height: spec.h,
          position: 'relative', borderRadius: 22,
          background: spec.bg,
          border: isColored ? 'none' : `1px solid ${HAIR}`,
          boxShadow: isActive
            ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
            : '0 12px 32px rgba(10,10,10,0.06)',
          display: 'flex', flexDirection: 'row',
          cursor: 'pointer', overflow: 'hidden',
        }}>

        {isColored && (
          <>
            <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.45) 0%, transparent 55%)', zIndex: 0 }} />
            <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(10,10,10,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px', opacity: 0.55, zIndex: 0 }} />
          </>
        )}

        {/* LEFT content panel */}
        <div style={{ width: '38%', flexShrink: 0, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '28px 24px' }}>
          {isColored && (
            <div aria-hidden style={{ position: 'absolute', right: -20, bottom: -60, fontFamily: FD, fontWeight: 800, fontSize: 200, color: 'rgba(10,10,10,0.06)', letterSpacing: '-0.06em', lineHeight: 0.85, pointerEvents: 'none', zIndex: 0 }}>{m.num}</div>
          )}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: isActive ? 44 : 38, color: INK, letterSpacing: '-0.04em', lineHeight: 0.85, transition: 'font-size 0.4s ease' }}>{m.num}</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: isColored ? 'rgba(10,10,10,0.65)' : MUTE, fontWeight: 600, lineHeight: 1.4 }}>{m.surface}</div>
              </div>
              <motion.div
                animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.1 : 1 }}
                transition={{ duration: 0.6, ease }}
                style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, background: isActive ? INK : 'rgba(255,255,255,0.65)', color: isActive ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', boxShadow: isActive ? '0 6px 16px rgba(10,10,10,0.15)' : 'none' }}>
                <ArrowRight size={15} />
              </motion.div>
            </div>
            <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 18, color: INK, letterSpacing: '-0.025em', lineHeight: 1.2, marginBottom: 10 }}>{m.title}</div>
            <div style={{ fontFamily: FB, fontSize: 12.5, color: isColored ? 'rgba(10,10,10,0.72)' : BODY, lineHeight: 1.6, fontWeight: 400 }}>{m.b}</div>
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: isColored ? 'rgba(255,255,255,0.7)' : SURFACE_2, borderRadius: 100, fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: INK_2, fontWeight: 600, backdropFilter: 'blur(6px)' }}>
              {m.label}
            </div>
          </div>
        </div>

        {/* RIGHT image panel — 24px top/bottom, flush right */}
        <div style={{ flex: 1, position: 'relative', zIndex: 1, padding: '24px 0', overflow: 'hidden' }}>
          {m.img ? (
            <img src={m.img} alt={m.title} loading="eager" decoding="sync" draggable={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center', display: 'block', borderRadius: '10px 0 0 10px' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: 10, padding: '0 20px 0 0' }}>
              <div style={{ flex: 1, background: 'rgba(255,255,255,0.25)', borderRadius: '10px 0 0 10px', display: 'flex', flexDirection: 'column', padding: 16, gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {[0,1,2].map(j => <div key={j} style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(10,10,10,0.15)' }} />)}
                  <div style={{ flex: 1, height: 4, background: 'rgba(10,10,10,0.10)', borderRadius: 100, marginLeft: 6 }} />
                </div>
                <div style={{ height: 7, background: 'rgba(10,10,10,0.12)', borderRadius: 4, width: '42%' }} />
                <div style={{ flex: 1, background: 'rgba(10,10,10,0.07)', borderRadius: 8 }} />
              </div>
            </div>
          )}
        </div>
      </motion.div>
    )
  }

  /* DEFAULT vertical layout */
  return (
    <motion.div
      animate={{ y: spec.y + (isActive ? -16 : 0), opacity }}
      transition={{ duration: 0.7, ease }}
      whileHover={{ y: spec.y + (isActive ? -22 : -6) }}
      style={{
        flexShrink: 0, width: spec.w, height: spec.h,
        position: 'relative', borderRadius: 22,
        background: spec.bg,
        border: isColored ? 'none' : `1px solid ${HAIR}`,
        boxShadow: isActive
          ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
          : '0 12px 32px rgba(10,10,10,0.06)',
        display: 'flex', flexDirection: 'column',
        cursor: 'pointer', overflow: 'hidden',
      }}>
      {isColored && (
        <>
          <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.45) 0%, transparent 55%)', zIndex: 0 }} />
          <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'radial-gradient(rgba(10,10,10,0.08) 1px, transparent 1px)', backgroundSize: '18px 18px', opacity: 0.55, zIndex: 0 }} />
          <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(circle at 92% 96%, rgba(10,10,10,0.10) 0%, transparent 50%)', zIndex: 0 }} />
          <div aria-hidden style={{ position: 'absolute', right: -40, bottom: -80, fontFamily: FD, fontWeight: 800, fontSize: 380, color: 'rgba(10,10,10,0.06)', letterSpacing: '-0.06em', lineHeight: 0.85, pointerEvents: 'none', zIndex: 0 }}>{m.num}</div>
        </>
      )}

      <div style={{ padding: '24px 28px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6 }}>
            <div style={{ fontFamily: FD, fontWeight: 800, fontSize: isActive ? 48 : 42, color: INK, letterSpacing: '-0.04em', lineHeight: 0.85, transition: 'font-size 0.4s ease' }}>{m.num}</div>
            <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: isColored ? 'rgba(10,10,10,0.65)' : MUTE, fontWeight: 600 }}>{m.surface}</div>
          </div>
          <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.025em', lineHeight: 1.15 }}>{m.title}</div>
        </div>
        <motion.div
          animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.15 : 1 }}
          transition={{ duration: 0.6, ease }}
          style={{ width: 44, height: 44, borderRadius: '50%', flexShrink: 0, background: isActive ? INK : (isColored ? 'rgba(255,255,255,0.65)' : SURFACE_2), color: isActive ? '#fff' : INK, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', boxShadow: isActive ? '0 6px 16px rgba(10,10,10,0.15)' : 'none' }}>
          <ArrowRight size={18} />
        </motion.div>
      </div>

      <div style={{ flex: 1, padding: '16px 22px 20px', display: 'flex', alignItems: 'stretch', minHeight: 0, position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1, borderRadius: 14, background: BG, border: `1px solid ${HAIR}`, padding: m.img ? 0 : 14, display: 'flex', flexDirection: 'column', gap: 10, boxShadow: isActive ? '0 14px 36px rgba(10,10,10,0.10)' : '0 6px 18px rgba(10,10,10,0.04)', transition: 'box-shadow 0.5s', overflow: 'hidden' }}>
          {m.img ? (
            <img src={m.img} alt={m.title} loading="eager" decoding="sync" draggable={false}
              style={{ width: '100%', height: '100%', objectFit: m.fit, objectPosition: m.pos, display: 'block' }} />
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {[0,1,2].map(j => <div key={j} style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />)}
                <div style={{ flex: 1, height: 4, background: HAIR, borderRadius: 100, marginLeft: 6 }} />
              </div>
              <div style={{ height: 7, background: HAIR_2, borderRadius: 4, width: '42%' }} />
              <div style={{ height: 4, background: HAIR, borderRadius: 4, width: '24%' }} />
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 8, minHeight: 0 }}>
                <div style={{ background: SURFACE_2, borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ height: 4, background: HAIR_2, borderRadius: 4, width: '30%' }} />
                  <div style={{ flex: 1, background: HAIR, borderRadius: 6, minHeight: 12 }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ flex: 1, background: SURFACE_2, borderRadius: 8 }} />
                  <div style={{ flex: 1, background: SURFACE_2, borderRadius: 8 }} />
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div style={{ padding: '14px 22px 22px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 11px', background: isColored ? 'rgba(255,255,255,0.7)' : SURFACE_2, borderRadius: 100, fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: INK_2, fontWeight: 600, backdropFilter: 'blur(6px)' }}>
          {m.label}
        </div>
      </div>
    </motion.div>
  )
}

function HorizontalShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [isWide, setIsWide] = useState(true)
  const [cardH, setCardH] = useState(CARD_H)
  const [isSplit, setIsSplit] = useState(false)

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth
      setIsWide(vw > 1024)
      setIsSplit(vw >= 1100 && vw < 1700)
      setCardH(Math.min(CARD_H, window.innerHeight - 280))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', v => {
    const idx = Math.min(Math.floor(v * MODULES.length), MODULES.length - 1)
    if (idx !== active) setActive(Math.max(0, idx))
  })

  const cumulativeWidth = (n: number) =>
    CARD_SPECS.slice(0, n).reduce((acc, s) => acc + s.w + GAP, 0)
  const translateRange = cumulativeWidth(MODULES.length - 1) - 120
  const x = useTransform(scrollYProgress, [0, 1], [0, -Math.max(0, translateRange)])
  const xSpring = useSpring(x, { stiffness: 80, damping: 22, mass: 0.4 })
  const progressW = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const goTo = (idx: number) => {
    const sec = sectionRef.current
    if (!sec) return
    const rect = sec.getBoundingClientRect()
    const scrollStart = window.scrollY + rect.top
    const stickyDuration = sec.offsetHeight - window.innerHeight
    const targetProgress = (idx + 0.5) / MODULES.length
    window.scrollTo({ top: scrollStart + targetProgress * stickyDuration, behavior: 'smooth' })
  }

  if (!isWide) {
    return (
      <section data-rail="01" style={{ padding: 'clamp(60px,8vw,100px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>01 / Product Modules</Eyebrow>
          <H2>One app.<br /><span style={{ color: ACCENT }}>Five modules.</span></H2>
          <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {MODULES.map((m, i) => (
              <motion.div key={m.num} {...fade(i * 0.04)} style={{
                padding: 24, borderRadius: 18,
                background: CARD_SPECS[i].bg,
                boxShadow: '0 12px 32px rgba(10,10,10,0.06)',
              }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                  <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 32, color: INK, letterSpacing: '-0.04em' }}>{m.num}</div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: 'rgba(10,10,10,0.6)', fontWeight: 600 }}>{m.surface}</div>
                </div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 18, color: INK, marginBottom: 8 }}>{m.title}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: 'rgba(10,10,10,0.7)', lineHeight: 1.6, marginBottom: m.img ? 16 : 0 }}>{m.b}</div>
                {m.img && (
                  <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9' }}>
                    <img src={m.img} alt={m.title} loading="lazy" draggable={false}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: m.pos, display: 'block' }} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} style={{
      height: `${MODULES.length * 90}vh`,
      position: 'relative', background: SURFACE,
    }}>
      <div style={{
        position: 'sticky', top: 64, height: 'calc(100vh - 64px)',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
      }}>

        {/* Background grid */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none',
          backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 80%)',
        }} />

        {/* TOP HEADER */}
        <div style={{
          maxWidth: 1400, margin: '0 auto', width: '100%',
          padding: '24px clamp(32px,4vw,56px) 12px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 'clamp(24px,4vw,60px)',
          position: 'relative', zIndex: 3, flexShrink: 0,
        }}>
          <div>
            <div style={{
              fontFamily: FM, fontSize: 10, letterSpacing: '.26em',
              textTransform: 'uppercase', color: ACCENT, marginBottom: 10,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{ display: 'inline-block', width: 24, height: 1, background: ACCENT }} />
              Five modules · One workshop platform
            </div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2
                initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, ease }}
                style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(28px,3.4vw,42px)', color: INK, letterSpacing: '-0.035em', lineHeight: 1.0, margin: 0 }}>
                One app. <span style={{ color: ACCENT }}>End-to-end for workshops.</span>
              </motion.h2>
            </div>
          </div>
          <motion.button style={{
            display: 'inline-flex', alignItems: 'center', gap: 10, flexShrink: 0,
            background: ACCENT, color: '#fff', border: 'none',
            padding: '12px 22px', borderRadius: 100,
            fontFamily: FD, fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Explore Full Case Study <ArrowUpRight size={14} />
          </motion.button>
        </div>

        {/* CARDS */}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', zIndex: 2 }}>
          <motion.div style={{ x: xSpring, display: 'flex', gap: GAP, paddingLeft: 40, paddingRight: 160, alignItems: 'center' }}>
            {MODULES.map((m, i) => (
              <ModuleCard key={m.num} index={i} active={active} m={m} spec={{ ...CARD_SPECS[i], h: cardH }} split={isSplit} />
            ))}
          </motion.div>
        </div>

        {/* BOTTOM STRIP */}
        <div style={{
          maxWidth: 1400, margin: '0 auto', width: '100%',
          padding: '8px clamp(32px,4vw,56px) 16px',
          position: 'relative', zIndex: 3, flexShrink: 0,
          display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto',
          gap: 'clamp(20px,3vw,40px)', alignItems: 'center',
        }}>
          <h3 style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(18px,1.8vw,24px)', color: INK, letterSpacing: '-0.03em', lineHeight: 1.1, margin: 0, whiteSpace: 'nowrap' }}>
            Built for owners who've <span style={{ color: ACCENT }}>never used software.</span>
          </h3>
          <div />
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: FM, fontSize: 10, letterSpacing: '.2em', color: MUTE, minWidth: 180 }}>
              <span style={{ color: INK, fontWeight: 700 }}>0{active + 1}</span>
              <div style={{ flex: 1, height: 1, background: HAIR_2, position: 'relative', overflow: 'hidden' }}>
                <motion.div style={{ position: 'absolute', inset: 0, background: ACCENT, width: progressW }} />
              </div>
              <span>/ 0{MODULES.length}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} style={{ width: 32, height: 32, borderRadius: '50%', background: BG, border: `1px solid ${HAIR_2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: active === 0 ? 'not-allowed' : 'pointer', opacity: active === 0 ? 0.35 : 1, color: INK }}>
                <ArrowLeft size={12} />
              </button>
              <button onClick={() => goTo(Math.min(MODULES.length - 1, active + 1))} disabled={active === MODULES.length - 1} style={{ width: 32, height: 32, borderRadius: '50%', background: INK, border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: active === MODULES.length - 1 ? 'not-allowed' : 'pointer', opacity: active === MODULES.length - 1 ? 0.35 : 1 }}>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── CHALLENGE ACCORDION ─────────────────────────────────── */

const CHALLENGE_ITEMS = [
  { k: '01', t: 'NO DIGITAL BOOKING',          b: 'Every booking came through phone calls and a paper register. No record, no confirmation, no reminder — and no way to see the day ahead.',   img: '/MSC-Challenge-01-Phone.jpg',    label: 'Phone & paper era',    caption: 'Pre-MSC Go reality' },
  { k: '02', t: 'ZERO REVENUE VISIBILITY',     b: 'Workshop owners had no idea which services were profitable. Revenue lived in physical notebooks — tallied at the end of the month, if at all.', img: '/MSC-Challenge-02-Notebook.jpg', label: 'Revenue black hole',   caption: 'Notebook tracking'  },
  { k: '03', t: 'NO TEAM MANAGEMENT',          b: 'Job assignment was verbal. Mechanics kept personal task lists. Owners had no way to track workload, speed, or who was free.',                img: '/MSC-Challenge-03-Team.jpg',     label: 'Verbal job ops',       caption: 'Cash + handshake'   },
  { k: '04', t: 'PAINFUL ONBOARDING',          b: 'Getting a new workshop on a digital platform meant days of back-and-forth, document collection, and manual configuration by the ops team.',  img: '/MSC-Challenge-04-Paperwork.jpg',label: 'Slow setup',           caption: 'Manual ops process' },
]

function ChallengeAccordion() {
  const [open, setOpen] = useState(0)
  return (
    <section data-rail="03" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <Eyebrow>03 / The Challenge</Eyebrow>
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(36px,5vw,68px)', color: INK, letterSpacing: '-0.04em', lineHeight: 1, margin: 0, textTransform: 'uppercase' }}>
            Local workshops were <span style={{ color: ACCENT }}>running on paper</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{ fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)', letterSpacing: '.22em', textTransform: 'uppercase', color: INK_2, marginBottom: 28, fontWeight: 500 }}>
          No digital presence · No performance data · No way to scale
        </motion.h3>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="r-split">
          <div>
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)', color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 540 }}>
                We visited 12 workshops across Pune and Mumbai — spending time with garage owners, service managers, and mechanics to understand how work actually got done before MSC Go.
              </motion.p>
            </div>

            <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {['Garage Owners', 'Service Managers', 'Mechanics'].map(p => (
                <span key={p} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600, padding: '6px 12px', borderRadius: 100, background: ACCENT_SOFT, border: `1px solid ${ACCENT_SOFT}` }}>
                  {p}
                </span>
              ))}
            </motion.div>

            <div>
              {CHALLENGE_ITEMS.map((item, i) => {
                const isOpen = open === i
                return (
                  <motion.div key={item.k} {...fade(0.04 * i)} style={{ borderTop: `1px solid ${HAIR_2}`, borderBottom: i === CHALLENGE_ITEMS.length - 1 ? `1px solid ${HAIR_2}` : 'none' }}>
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer', padding: '20px 4px', textAlign: 'left', display: 'grid', gridTemplateColumns: '40px minmax(0,1fr) 28px', alignItems: 'center', gap: 14 }}>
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

          <div style={{ position: 'sticky', top: 100 }} className="r-ch-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={`ch-${open}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                <div style={{ width: '100%', borderRadius: 18, overflow: 'hidden', background: SURFACE_2, border: `1px solid ${HAIR}`, aspectRatio: '4/5', display: 'flex', flexDirection: 'column' }}>
                  {open >= 0 && CHALLENGE_ITEMS[open].img ? (
                    <img
                      src={CHALLENGE_ITEMS[open].img}
                      alt={CHALLENGE_ITEMS[open].label}
                      loading="lazy"
                      style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                    />
                  ) : (
                    <div style={{ flex: 1, background: HAIR, margin: 24, borderRadius: 10 }} />
                  )}
                  <div style={{ padding: '12px 20px', borderTop: `1px solid ${HAIR}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE }}>{open >= 0 ? CHALLENGE_ITEMS[open].label : 'Field reality'}</div>
                    <div style={{ fontFamily: FB, fontSize: 12, color: FAINT }}>{open >= 0 ? CHALLENGE_ITEMS[open].caption : ''}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── PAGE ────────────────────────────────────────────────── */

export function MSCGoCaseStudy({ onBack }: { onBack: () => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(heroProg, [0, 1], [0, -60])
  const heroOpacity = useTransform(heroProg, [0, 0.9], [1, 0])

  return (
    <div style={{ background: BG, color: INK, fontFamily: FB, minHeight: '100vh' }}>
      <ScrollProgress />
      <SectionRail />

      {/* STICKY NAV */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255,255,255,0.78)', backdropFilter: 'blur(20px) saturate(180%)', borderBottom: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '18px clamp(16px,4vw,32px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', border: 'none', color: INK, fontFamily: FB, fontSize: 13, fontWeight: 500, cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={15} /> Index
          </button>
          <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE }}>
            <span style={{ color: INK }}>MSC GO</span> · Case · 2024
          </div>
        </div>
      </header>

      {/* 01 · HERO */}
      <motion.section ref={heroRef} style={{ padding: 'clamp(80px,11vw,140px) clamp(16px,5vw,32px) clamp(60px,8vw,100px)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none', backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`, backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity, maxWidth: MAX_W, margin: '0 auto', position: 'relative' }}>
          <motion.div {...fade()} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, flexWrap: 'wrap' }}>
            <span style={{ color: ACCENT }}>● Case 02</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>B2B Mobile App</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Workshop Operations</span>
          </motion.div>

          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(44px,7.5vw,108px)', color: INK, letterSpacing: '-0.045em', lineHeight: 0.96, margin: 0, maxWidth: 1100 }}>
              From phone calls<br />to a <span style={{ color: ACCENT }}>digital workshop.</span>
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 680, margin: '0 0 56px' }}>
            MSC Go — a mobile-first platform that transforms local vehicle workshops into digitally enabled service providers. Bookings, team management, and revenue tracking in one app built for owners who've never used software.
          </motion.p>

          <motion.div {...fade(0.24)} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 'clamp(20px,3vw,40px)', paddingTop: 32, borderTop: `1px solid ${HAIR_2}` }}>
            {[
              ['Role',         'Lead Product Designer'],
              ['Duration',     '12 months · 2024'],
              ['Industry',     'Automotive · B2B SaaS'],
              ['Platform',     'iOS · Android'],
              ['Team',         '1 PD · 1 PM · 5 Eng'],
              ['Deliverables', '73 Screens · 9 Modules'],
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
      <HorizontalShowcase />

      {/* 02 · SNAPSHOT */}
      <section data-rail="02" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>02 / Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'Thousands of local garages across India had no digital presence, no booking system, and no revenue visibility.',            tag: 'S1' },
              { k: 'Solution', v: 'A mobile-first B2B platform that lets any workshop go live with digital bookings in one 5-step onboarding session.',         tag: 'S2' },
              { k: 'Approach', v: 'Embed with owners. Design for non-tech users. OTP login, guided setup, and zero training required to get started.',          tag: 'S3' },
              { k: 'Outcome',  v: '2× improvement in booking conversion rate. 73 screens shipped across 9 operational modules.',                               tag: 'S4' },
            ].map((c, i) => (
              <motion.div key={c.k} {...fade(i * 0.04)} whileHover={{ y: -6 }} transition={{ duration: 0.4, ease }}
                style={{ position: 'relative', padding: 'clamp(24px,2.6vw,32px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, minHeight: 220, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden', cursor: 'default' }}>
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

      {/* 03 · CHALLENGE */}
      <ChallengeAccordion />

      {/* 04 · RESEARCH */}
      <section data-rail="04" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>04 / Research</Eyebrow>
          <H2>What we found in <span style={{ color: ACCENT }}>12 workshops.</span></H2>
          <Lede>We spent time embedded in garages across Pune and Mumbai — observing how owners take bookings, assign jobs, track revenue, and deal with customers who don't show up.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 64 }}>
            {[
              { n: 87, s: '%',   l: 'of workshop owners still manage bookings manually over the phone' },
              { n: 43, s: 'min', l: 'average time spent per week chasing mechanics for job status updates' },
              { n: 0,  s: '',    l: 'of the 12 workshops we visited had any form of digital revenue tracking' },
              { n: 2,  s: '×',   l: 'improvement in booking conversion after moving from phone to digital' },
            ].map((s, i) => (
              <motion.div key={i} {...fade(i * 0.05)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 160 }}>
                <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(36px,4vw,52px)', color: ACCENT, letterSpacing: '-0.05em', lineHeight: 0.9 }}>
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.55, fontWeight: 400, marginTop: 16 }}>{s.l}</div>
              </motion.div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { t: 'Non-tech users first',      b: 'The target user was a 40-year-old garage owner in a tier-2 city. Complex navigation, small touch targets, and jargon were immediate disqualifiers.' },
              { t: 'Mobile is the only screen', b: 'These owners don\'t have desktops or laptops. Their phone is their computer, their notebook, and their customer record — all in one.' },
              { t: 'Onboarding is the product', b: 'If the setup experience was confusing, owners called the operations team. Every friction point in onboarding was a direct cost to the business.' },
            ].map((c, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{c.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{c.b}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 05 · COMPETITIVE ANALYSIS */}
      <section data-rail="05" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>05 / Competitive Analysis</Eyebrow>
          <H2>How MSC Go stacks up against <span style={{ color: ACCENT }}>workshop-management platforms.</span></H2>
          <Lede>Benchmark of 4 products across 15 capabilities. MSC Go marks reflect documented case-study scope; competitor marks reflect publicly-stated capabilities. Directional, not an independent audit.</Lede>

          {/* Capability matrix */}
          <div style={{ marginTop: 56, borderRadius: 16, overflow: 'hidden', border: `1px solid ${HAIR_2}`, background: BG }}>
            {/* Header */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) repeat(4, minmax(0, 1fr))',
              background: SURFACE_2, borderBottom: `1px solid ${HAIR_2}`,
            }}>
              <div style={{
                padding: '14px 18px', fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                textTransform: 'uppercase', color: MUTE, fontWeight: 700,
              }}>Capability</div>
              {[
                { k: 'MSC Go',     accent: true },
                { k: 'GaragePlug', accent: false },
                { k: 'AutoLeap',   accent: false },
                { k: 'Tekmetric',  accent: false },
              ].map(c => (
                <div key={c.k} style={{
                  padding: '14px 10px', textAlign: 'center',
                  borderLeft: `1px solid ${HAIR}`,
                  fontFamily: FD, fontWeight: 700, fontSize: 13,
                  color: c.accent ? ACCENT : INK, letterSpacing: '-0.01em',
                }}>{c.k}</div>
              ))}
            </div>

            {/* Rows */}
            {[
              ['Mobile-first experience',                'Y', 'Y', 'Y', 'Y'],
              ['Digital onboarding',                     'Y', 'P', 'P', 'P'],
              ['OTP-based login',                        'Y', 'P', 'P', 'P'],
              ['Workshop setup',                         'Y', 'Y', 'Y', 'Y'],
              ['Online appointment booking',             'Y', 'Y', 'Y', 'Y'],
              ['Booking management',                     'Y', 'Y', 'Y', 'Y'],
              ['Job / service tracking',                 'Y', 'Y', 'Y', 'Y'],
              ['Technician management',                  'Y', 'Y', 'Y', 'Y'],
              ['Revenue dashboard',                      'Y', 'Y', 'Y', 'Y'],
              ['Real-time operational tracking',         'Y', 'Y', 'Y', 'Y'],
              ['Customer management',                    'P', 'Y', 'Y', 'Y'],
              ['Inventory management',                   'N', 'Y', 'Y', 'Y'],
              ['Digital inspections',                    'N', 'Y', 'Y', 'Y'],
              ['Multi-workshop management',              'N', 'Y', 'Y', 'Y'],
              ['Self-service setup for non-tech users',  'Y', 'P', 'P', 'P'],
            ].map((row, ri, arr) => (
              <div key={ri} style={{
                display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) repeat(4, minmax(0, 1fr))',
                borderBottom: ri === arr.length - 1 ? 'none' : `1px solid ${HAIR}`,
              }}>
                <div style={{
                  padding: '12px 18px', fontFamily: FD, fontWeight: 600, fontSize: 13,
                  color: INK, letterSpacing: '-0.01em',
                }}>{row[0]}</div>
                {(row.slice(1)).map((v, ci) => {
                  const bg = v === 'Y' ? '#dcfce7' : v === 'P' ? '#fef3c7' : '#fee2e2'
                  const fg = v === 'Y' ? '#15803d' : v === 'P' ? '#a16207' : '#b91c1c'
                  const Icon = v === 'Y' ? Check : v === 'P' ? Minus : X
                  return (
                    <div key={ci} style={{
                      padding: '12px 10px', borderLeft: `1px solid ${HAIR}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <div style={{
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        width: 28, height: 28, borderRadius: 8,
                        background: bg, color: fg,
                      }}>
                        <Icon size={16} strokeWidth={2.6} />
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div style={{
            marginTop: 16, display: 'flex', gap: 20, flexWrap: 'wrap',
            fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase',
            color: MUTE, fontWeight: 600,
          }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#dcfce7', color: '#15803d' }}><Check size={12} strokeWidth={2.8} /></span> Available</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fef3c7', color: '#a16207' }}><Minus size={12} strokeWidth={2.8} /></span> Partial / not clearly established</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fee2e2', color: '#b91c1c' }}><X size={12} strokeWidth={2.8} /></span> Not in MSC Go scope</span>
          </div>
        </div>
      </section>

      {/* 06 · USER PERSONAS */}
      <section data-rail="06" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / User Personas</Eyebrow>
          <H2>Two users. <span style={{ color: ACCENT }}>One platform.</span></H2>
          <Lede>Both archetypes were shadowed on-site — not imagined from a brief. Every design decision flows from their constraints.</Lede>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 20 }} className="r-msc-personas">
            {[
              {
                name: 'Suresh Kumar',
                role: 'Workshop Owner',
                avatarBg: ACCENT,
                avatarFg: '#fff',
                initials: 'SK',
                tagline: 'Runs a 4-bay garage in Pune. Phone in one hand, spanner in the other.',
                age: 42, exp: '15 yrs', site: 'Pune',
                goals: [
                  'See every booking without missing a call',
                  'Know how much revenue came in today',
                  'Get his workshop live quickly — no IT help',
                ],
                frustrations: [
                  'Misses bookings when working under a vehicle',
                  'No way to track which jobs are done vs pending',
                  'Revenue only counted at end of day — by hand',
                ],
                quote: 'I miss calls all the time. When I\'m under a car, that booking is gone.',
                stack: 'Android · Mobile-only · Hindi speaker',
              },
              {
                name: 'Raju Sharma',
                role: 'Workshop Mechanic',
                avatarBg: INK_2,
                avatarFg: '#fff',
                initials: 'RS',
                tagline: 'Takes verbal instructions. Knows the job, not the system.',
                age: 27, exp: '5 yrs', site: 'Mumbai',
                goals: [
                  'Know what job to work on next',
                  'Update job status without asking the owner',
                  'Finish shift without confusion on what\'s open',
                ],
                frustrations: [
                  'Gets different instructions from different sources',
                  'No visibility on the full booking context',
                  'Overtime because job list wasn\'t clear',
                ],
                quote: 'Sometimes I don\'t know what I\'m supposed to work on. I just wait.',
                stack: 'Android · Limited data · Feature-first',
              },
            ].map((p: any, i) => (
              <motion.div key={p.name} {...fade(i * 0.08)} style={{
                position: 'relative', padding: 32, borderRadius: 20,
                background: BG, border: `1px solid ${HAIR_2}`,
                boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
                display: 'flex', flexDirection: 'column', gap: 24,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: '50%',
                    background: p.avatarBg, color: p.avatarFg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: FD, fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em',
                    flexShrink: 0,
                  }}>
                    {p.initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.025em', lineHeight: 1.1 }}>{p.name}</div>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginTop: 4 }}>{p.role}</div>
                  </div>
                </div>

                <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.55, fontWeight: 300, margin: 0 }}>{p.tagline}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, padding: '12px 0', borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}` }}>
                  {[['Age', p.age], ['Exp', p.exp], ['Site', p.site]].map(([k, v]) => (
                    <div key={String(k)}>
                      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>{k}</div>
                      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK, marginTop: 2 }}>{v}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 10 }}>Goals</div>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {p.goals.map((g: string) => (
                        <li key={g} style={{ fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.5, fontWeight: 300, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: 8, width: 6, height: 6, borderRadius: '50%', background: ACCENT }} />
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700, marginBottom: 10 }}>Frustrations</div>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {p.frustrations.map((f: string) => (
                        <li key={f} style={{ fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.5, fontWeight: 300, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: 8, width: 6, height: 1.5, background: MUTE }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: `1px dashed ${HAIR_2}` }}>
                  <p style={{ margin: 0, fontFamily: FD, fontWeight: 500, fontSize: 15, lineHeight: 1.45, color: INK, letterSpacing: '-0.015em' }}>
                    "{p.quote}"
                  </p>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 600, marginTop: 10 }}>
                    {p.stack}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <style>{`
            @media (max-width: 900px) {
              .r-msc-personas { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 07 · CUSTOMER JOURNEY */}
      <section data-rail="07" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / Customer Journey</Eyebrow>
          <H2>The <span style={{ color: ACCENT }}>workshop owner's</span> path to MSC Go.</H2>
          <Lede>From discovering the platform to running daily operations — mapped across 5 stages from field conversations with mechanics and garage owners across Pune and Mumbai.</Lede>

          <motion.div {...fade(0.1)} style={{
            marginTop: 48, borderRadius: 20, overflow: 'hidden',
            background: BG, border: `1px solid ${HAIR_2}`,
            boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
          }}>
            <img
              src="/MSC-Customer-Journey-Map.png"
              alt="MSC Go Customer Journey Map — workshop owner's end-to-end journey from discovery to daily operations"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 08 · CARD SORTING */}
      <section data-rail="08" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Card Sorting</Eyebrow>
          <H2>Every feature on <span style={{ color: ACCENT }}>one wall.</span></H2>
          <Lede>Open card sorting with 8 workshop owners and mechanics to understand how they naturally group tasks and features — the foundation for the app's information architecture.</Lede>

          <div style={{
            marginTop: 48, display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)', gap: 20,
          }} className="r-msc-card-boards">
            {[
              { src: '/MSC-Card-Sorting-End-User.png',  alt: 'MSC Go Card Sorting — End User · 8 workshop owners, 32 feature cards' },
              { src: '/MSC-Card-Sorting-Mechanics.png', alt: 'MSC Go Card Sorting — Mechanics · open card sort workshop board' },
            ].map((b, i) => (
              <motion.div key={b.src} {...fade(i * 0.08)} style={{
                borderRadius: 16, overflow: 'hidden',
                background: BG, border: `1px solid ${HAIR_2}`,
                boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
              }}>
                <img
                  src={b.src}
                  alt={b.alt}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </motion.div>
            ))}
          </div>

          <style>{`
            @media (max-width: 900px) {
              .r-msc-card-boards { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 09 · INFORMATION ARCHITECTURE */}
      <section data-rail="09" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Information Architecture</Eyebrow>
          <H2>6 modules. <span style={{ color: ACCENT }}>400+ screens.</span></H2>
          <Lede>The full feature inventory mapped and grouped by app — 6 core modules, 25+ sub-modules, and 20+ feature groups. Built from card-sorting results and field observations across 12 workshops.</Lede>

          <motion.div {...fade(0.1)} style={{
            marginTop: 48, borderRadius: 20, overflow: 'hidden',
            background: BG, border: `1px solid ${HAIR_2}`,
            boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
          }}>
            <img
              src="/MSC-Information-Architecture.png"
              alt="MSC Go Information Architecture — 6 modules, 25+ sub-modules, 400+ screens across End User and Mechanic roles"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 08 · DESIGN PRINCIPLES */}
      <section data-rail="10" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>10 / Principles</Eyebrow>
          <H2>Six rules that <span style={{ color: ACCENT }}>shaped every screen.</span></H2>
          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['P01', 'OTP-first login',          'No usernames, no passwords. Phone number + OTP is the only entry point. Non-tech users already know this flow from WhatsApp.'],
              ['P02', '5-step onboarding max',    'A new workshop must be able to go live in one session. Every additional step is a measurable drop-off in a real business funnel.'],
              ['P03', 'Mobile-first, always',     'Desktop was never considered. Workshop owners check revenue while walking to their next job — the phone is the only meaningful screen.'],
              ['P04', 'Role-aware dashboard',     'Owner sees revenue. Manager sees bookings. Mechanic sees jobs. Same app, different view — complexity hidden behind the right defaults.'],
              ['P05', 'WhatsApp-level simplicity', 'If a 50-year-old mechanic can use WhatsApp, they should be able to use MSC Go. If they can\'t, the screen needs to be redesigned.'],
              ['P06', 'Data answers a question',  'Every screen that surfaces data must answer a question the user already has — not just display numbers for their own sake.'],
            ].map(([code, title, desc], i) => (
              <motion.div key={code} {...fade(i * 0.04)} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 2fr', gap: 'clamp(16px,3vw,40px)', alignItems: 'start', padding: 'clamp(16px,2vw,24px) 0', borderBottom: `1px solid ${HAIR}` }} className="r-principles-row">
                <div style={{ fontFamily: FM, fontSize: 11, color: ACCENT, fontWeight: 700, letterSpacing: '.12em', paddingTop: 2 }}>{code}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(14px,1.3vw,16px)', color: INK, letterSpacing: '-0.01em' }}>{title}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · SOLUTION OVERVIEW */}
      <section data-rail="11" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>11 / Solution Overview</Eyebrow>
          <H2>One app. <span style={{ color: ACCENT }}>End-to-end.</span></H2>
          <Lede>MSC Go solves the full workshop lifecycle — from getting a workshop online to managing daily operations and tracking growth over time.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { tag: 'Core',     t: 'OTP Login + 5-step setup', d: 'Owners register, configure their workshop, and go live without calling support. Designed for first-time app users.' },
              { tag: 'Platform', t: 'Live bookings + revenue',   d: 'Real-time booking alerts, daily earnings charts, and weekly performance summaries — surfaced where owners look first.' },
              { tag: 'Team',     t: 'Role-based management',     d: 'Assign jobs to mechanics, track workload by employee, and manage multiple workshops from one account.' },
              { tag: 'Scale',    t: '73 screens · 9 modules',    d: 'From login to profile to multi-workshop — a complete operational platform built for growth beyond the first garage.' },
            ].map((n, i) => (
              <motion.div key={n.tag} {...fade(i * 0.06)} style={{ position: 'relative', padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>{n.tag}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 17, color: INK, letterSpacing: '-0.02em' }}>{n.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300 }}>{n.d}</div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 08 · WORKFLOW */}
      <section data-rail="12" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / End-to-end Workflow</Eyebrow>
          <H2>From registration to <span style={{ color: ACCENT }}>first booking in five steps.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }} className="r-flow-steps">
            {[
              { n: '01', t: 'OTP Login',       d: 'Owner enters their phone number. OTP sent. Verified. Account created — no password, no form to fill.' },
              { n: '02', t: 'Workshop Setup',  d: 'Five guided steps: services, team, location, documents, photos. Everything the platform needs to go live.' },
              { n: '03', t: 'Go Live',         d: 'Workshop appears on the customer-facing platform. Booking is enabled. Revenue tracking starts immediately.' },
              { n: '04', t: 'Receive Bookings',d: 'Real-time push notification for every booking. Vehicle details, service type, and time slot shown instantly.' },
              { n: '05', t: 'Track Growth',    d: 'Daily revenue, booking counts, and team performance — all visible without opening a spreadsheet.' },
            ].map((s, i) => (
              <motion.div key={s.n} {...fade(i * 0.06)} style={{ position: 'relative', padding: 'clamp(16px,2vw,24px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: FM, fontSize: 10, fontWeight: 700, color: '#fff', letterSpacing: '.06em' }}>{s.n}</span>
                </div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.02em' }}>{s.t}</div>
                <div style={{ fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.6, fontWeight: 300 }}>{s.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · IMPACT */}
      <section data-rail="13" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>13 / Impact</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>changed.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {[
              {
                label: 'Business',
                stats: [
                  { n: 2,  s: '×',  l: 'improvement in workshop booking conversion rate' },
                  { n: 73, s: '',   l: 'screens shipped across all 9 operational modules' },
                  { n: 5,  s: '',   l: 'onboarding steps to go from zero to live' },
                ],
              },
              {
                label: 'Product',
                stats: [
                  { n: 9,  s: '',   l: 'modules in production: login, setup, bookings, team, and more' },
                  { n: 1,  s: '',   l: 'session to complete full onboarding and go live' },
                  { n: 0,  s: '',   l: 'support calls needed when onboarding was designed right' },
                ],
              },
              {
                label: 'Design',
                stats: [
                  { n: 73, s: '+',  l: 'screens across owner, manager, and mechanic roles' },
                  { n: 3,  s: '',   l: 'user roles served from a single mobile codebase' },
                  { n: 1,  s: '',   l: 'design system established for all mobile products' },
                ],
              },
            ].map((g, i) => (
              <motion.div key={g.label} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 24 }}>{g.label}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  {g.stats.map((st, j) => (
                    <div key={j} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                      <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(28px,3vw,36px)', color: ACCENT, letterSpacing: '-0.05em', lineHeight: 0.9, flexShrink: 0, minWidth: 80 }}>
                        <Counter to={st.n} suffix={st.s} />
                      </div>
                      <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.55, fontWeight: 300, paddingTop: 4 }}>{st.l}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · BEFORE & AFTER */}
      <section data-rail="14" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>14 / Before & After</Eyebrow>
          <H2>Paper is over.<span style={{ color: ACCENT }}> MSC Go fixed it.</span></H2>

          <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['Phone calls', 'Digital booking alerts'],
              ['Paper notebooks', 'Live revenue dashboard'],
              ['No visibility', 'Real-time job tracking'],
              ['Verbal job assignment', 'Role-based team management'],
              ['Manual onboarding', '5-step self-serve setup'],
            ].map(([before, after], i) => (
              <motion.div key={i} {...fade(i * 0.04)} style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', alignItems: 'center', gap: 24, padding: 'clamp(14px,1.8vw,20px) 0', borderBottom: `1px solid ${HAIR}` }}>
                <div style={{ fontFamily: FD, fontWeight: 500, fontSize: 'clamp(13px,1.2vw,16px)', color: MUTE, letterSpacing: '-0.01em', textDecoration: 'line-through' }}>{before}</div>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ArrowRight size={13} color={ACCENT} />
                </div>
                <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 'clamp(13px,1.2vw,16px)', color: INK, letterSpacing: '-0.01em' }}>{after}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 · KEY DECISIONS */}
      <section data-rail="15" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>15 / Key Decisions</Eyebrow>
          <H2>Four calls that <span style={{ color: ACCENT }}>defined the product.</span></H2>
          <Lede>Not every decision was obvious at the time. These four shaped the product more than anything else.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { n: '01', t: 'OTP over username/password', d: 'Phone-number login removed the single biggest barrier for non-tech users. Password recovery flows were dropped entirely — there was nothing to recover.' },
              { n: '02', t: 'Step-based onboarding',      d: 'A single long form had a 60% drop-off in early testing. Breaking setup into 5 labelled steps with progress indicators changed completion rates immediately.' },
              { n: '03', t: 'Mobile-first, not responsive', d: 'Building for mobile first and removing desktop complexity led to tighter information hierarchies and a far more usable experience on the actual target device.' },
              { n: '04', t: 'Data-first dashboard',        d: 'The dashboard opens with revenue, not a notification feed. We tested both — owners cared about money first. The order of information on screen is a product decision.' },
            ].map((d, i) => (
              <motion.div key={d.n} {...fade(i * 0.06)} style={{ position: 'relative', padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, overflow: 'hidden' }}>
                <div aria-hidden style={{ position: 'absolute', top: 14, right: 14, fontFamily: FD, fontWeight: 800, fontSize: 64, color: HAIR_2, letterSpacing: '-0.04em', lineHeight: 1, pointerEvents: 'none' }}>{d.n}</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 14 }}>Decision {d.n}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{d.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{d.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 · REFLECTION */}
      <section data-rail="16" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>16 / Reflection</Eyebrow>
          <H2>What this project <span style={{ color: ACCENT }}>taught me.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { t: 'Extreme simplicity is hard',   b: 'Designing for users who have never used software before forces you to question every element. Nothing survives that wasn\'t absolutely necessary.' },
              { t: 'Mobile context matters',        b: 'A garage is loud, physically demanding, and full of distractions. Designing "for mobile" means designing for split-second attention.' },
              { t: 'Onboarding is a product',       b: 'The setup flow deserved as much design attention as any core module. Drop-offs during onboarding were measurable revenue losses for the business.' },
              { t: 'Data visibility = daily use',   b: 'Owners who could see their revenue in the app opened it every single day. The dashboard wasn\'t a feature — it was the reason to return.' },
            ].map((l, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{l.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{l.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 · FUTURE SCOPE */}
      <section data-rail="17" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>17 / Future Scope</Eyebrow>
          <H2>What comes <span style={{ color: ACCENT }}>next.</span></H2>
          <Lede>The platform was designed to grow. These are the next logical capabilities based on usage patterns observed after launch.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { t: '3-step onboarding',     d: 'Reduce setup from 5 to 3 steps by using location data and phone verification to pre-fill fields automatically.' },
              { t: 'Customer ratings',       d: 'Closed-loop feedback after every booking. Owners see their average rating and can respond to reviews in-app.' },
              { t: 'Offline mode',           d: 'Bookings and job assignments should work without internet. Sync when back online — critical for tier-2 city connectivity.' },
              { t: 'AI booking prediction', d: 'Surface likely peak hours, upcoming slow periods, and service demand patterns based on historical workshop data.' },
            ].map((f, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ArrowUpRight size={16} color={ACCENT} />
                </div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em' }}>{f.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300 }}>{f.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / FOOTER */}
      <section style={{ padding: 'clamp(100px,12vw,180px) 32px clamp(60px,8vw,100px)', borderTop: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <motion.div {...fade()} style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: ACCENT, marginBottom: 32 }}>
            Next
          </motion.div>
          <div style={{ overflow: 'hidden', marginBottom: 28 }}>
            <motion.h2
              initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(38px,6vw,80px)', color: INK, letterSpacing: '-0.045em', lineHeight: 1, margin: 0 }}>
              Let's build the<br />
              <span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>next great mobile product.</span>
            </motion.h2>
          </div>
          <motion.p {...fade(0.14)} style={{ fontFamily: FB, fontSize: 'clamp(15px,1.3vw,18px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 540, margin: '0 auto 40px' }}>
            Open to working with teams building products for real people in the real world.
          </motion.p>
          <motion.div {...fade(0.2)} style={{ display: 'inline-flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <MagneticButton variant="primary" onClick={() => { onBack(); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 300) }}>
              Get in touch <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton variant="ghost" onClick={onBack}>
              See more projects <ArrowRight size={16} />
            </MagneticButton>
          </motion.div>
        </div>

        <div style={{ maxWidth: MAX_W, margin: '120px auto 0', paddingTop: 32, borderTop: `1px solid ${HAIR}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE }}>
            MSC Go · 2024 · B2B Mobile Platform · Case 02 of 04
          </div>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', color: INK, fontFamily: FB, fontSize: 13, cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={15} /> Back to index
          </button>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) { .r-split { grid-template-columns: 1fr !important; } .r-ch-visual { display: none !important; } }
        @media (max-width: 700px) { .r-snapshot { grid-template-columns: 1fr !important; } }
        @media (max-width: 600px) { .r-flow-steps { grid-template-columns: 1fr 1fr !important; } .r-principles-row { grid-template-columns: 40px 1fr !important; } .r-principles-row > *:last-child { grid-column: 1 / -1; padding-left: 40px; } }
        @media (max-width: 1100px) { .r-rail { display: none !important; } }
      `}</style>
    </div>
  )
}
