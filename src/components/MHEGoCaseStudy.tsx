import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, animate, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, Plus, Minus } from 'lucide-react'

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
const ACCENT    = '#d97706'
const ACCENT_SOFT = '#fffbeb'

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
    'Forklift Tracking', 'Reach Trucks', 'Pre-shift Checks',
    'Incident Reports', 'Live Fleet Status', 'Maintenance Log',
    'QR Scan', 'Offline Mode', 'Pallet Jacks',
    '120+ Screens', 'Mobile-first', 'Compliance Ready',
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
  '05 / Principles', '06 / Solution', '07 / Workflow', '08 / Impact',
  '09 / Before & After', '10 / Decisions', '11 / Reflection', '12 / Next',
]

function SectionRail() {
  const { scrollYProgress } = useScroll()
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', v => {
    setActive(Math.min(Math.floor(v * SECTION_LABELS.length), SECTION_LABELS.length - 1))
  })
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
            animate={{
              width: i === active ? 22 : 6,
              background: i === active ? ACCENT : HAIR_2,
            }}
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
  { num: '01', title: 'Equipment Registry',   b: 'QR scan to register any MHE in seconds. Assign operators, set service intervals, and track history from day one.',   label: 'Registry',   surface: 'Mobile',  img: '', fit: 'cover' as const, pos: 'left top' },
  { num: '02', title: 'Pre-shift Checklist',  b: 'Guided daily safety checks before every shift. Offline-ready, glove-friendly, and auto-timestamped for compliance.', label: 'Checklist',  surface: 'Mobile',  img: '', fit: 'cover' as const, pos: 'left top' },
  { num: '03', title: 'Live Fleet Status',    b: 'See every forklift, reach truck, and pallet jack at a glance. Status, location, operator, and open issues — live.',  label: 'Status',     surface: 'Mobile',  img: '', fit: 'cover' as const, pos: 'left top' },
  { num: '04', title: 'Incident Reports',     b: 'Log damage or near-misses in under 60 seconds. Photo capture, GPS tag, and instant supervisor notification.',        label: 'Incidents',  surface: 'Mobile',  img: '', fit: 'cover' as const, pos: 'left top' },
  { num: '05', title: 'Maintenance Tracker',  b: 'Full service history per asset. Preventive maintenance reminders, vendor assignments, and digital sign-off.',        label: 'Maintenance',surface: 'Mobile',  img: '', fit: 'cover' as const, pos: 'left top' },
]

const CARD_W = 780
const CARD_H = 580
const CARD_SPECS = [
  { w: CARD_W, h: CARD_H, bg: '#f97316', y: 0, extend: false }, // 01 orange
  { w: CARD_W, h: CARD_H, bg: '#8b5cf6', y: 0, extend: false }, // 02 violet
  { w: CARD_W, h: CARD_H, bg: '#06b6d4', y: 0, extend: false }, // 03 cyan
  { w: CARD_W, h: CARD_H, bg: '#ec4899', y: 0, extend: false }, // 04 pink
  { w: CARD_W, h: CARD_H, bg: '#10b981', y: 0, extend: false }, // 05 emerald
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

  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -translateRange])
  const xSpring = useSpring(xRaw, { stiffness: 80, damping: 20 })

  if (!isWide) {
    return (
      <section style={{ padding: 'clamp(60px,8vw,100px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>01 / Product Modules</Eyebrow>
          <H2>Built for the floor.<br /><span style={{ color: ACCENT }}>Five modules.</span></H2>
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
                <div style={{ fontFamily: FB, fontSize: 13, color: 'rgba(10,10,10,0.7)', lineHeight: 1.6 }}>{m.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'sticky', top: 64,
        height: 'calc(100vh - 64px)',
        overflow: 'hidden',
        background: SURFACE,
        display: 'flex', flexDirection: 'column',
      }}>

      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`,
        backgroundSize: '64px 64px', zIndex: 0,
      }} />

      {/* Top header */}
      <div style={{
        padding: 'clamp(20px,2.8vw,32px) clamp(24px,4vw,48px)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        gap: 16, flexWrap: 'wrap', position: 'relative', zIndex: 2,
        borderBottom: `1px solid ${HAIR}`,
      }}>
        <div>
          <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: ACCENT, marginBottom: 8 }}>
            01 / Product Modules
          </div>
          <div style={{ overflow: 'hidden' }}>
            <motion.h2
              initial={{ y: '105%' }} whileInView={{ y: 0 }}
              viewport={{ once: true }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(22px,2.8vw,36px)', color: INK, letterSpacing: '-0.03em', lineHeight: 1, margin: 0 }}>
              Five modules. <span style={{ color: ACCENT }}>One mobile system.</span>
            </motion.h2>
          </div>
        </div>
        <MagneticButton variant="ghost">
          View prototype <ArrowUpRight size={14} />
        </MagneticButton>
      </div>

      {/* Cards */}
      <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', zIndex: 2 }}>
        <motion.div style={{ x: xSpring, display: 'flex', gap: GAP, paddingLeft: 40, paddingRight: 160, alignItems: 'center' }}>
          {MODULES.map((m, i) => (
            <ModuleCard key={m.num} index={i} active={active} m={m} spec={{ ...CARD_SPECS[i], h: cardH }} split={isSplit} />
          ))}
        </motion.div>
      </div>

      {/* Bottom footer */}
      <div style={{
        padding: 'clamp(14px,2vw,20px) clamp(24px,4vw,48px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 16, position: 'relative', zIndex: 2,
        borderTop: `1px solid ${HAIR}`,
      }}>
        <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(15px,1.8vw,22px)', color: INK, letterSpacing: '-0.02em' }}>
          Built for one-handed<br />use on the warehouse floor.
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE }}>
            {String(active + 1).padStart(2, '0')} / {String(MODULES.length).padStart(2, '0')}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
              onClick={() => setActive(Math.max(0, active - 1))}
              style={{ width: 40, height: 40, borderRadius: '50%', background: active === 0 ? SURFACE_2 : INK, color: active === 0 ? MUTE : '#fff', border: 'none', cursor: active === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}>
              <ArrowLeft size={15} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
              onClick={() => setActive(Math.min(MODULES.length - 1, active + 1))}
              style={{ width: 40, height: 40, borderRadius: '50%', background: active === MODULES.length - 1 ? SURFACE_2 : INK, color: active === MODULES.length - 1 ? MUTE : '#fff', border: 'none', cursor: active === MODULES.length - 1 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}>
              <ArrowRight size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── CHALLENGE ACCORDION ─────────────────────────────────── */

const CHALLENGE_ITEMS = [
  { k: '01', t: 'NO PRE-SHIFT CHECKS',       b: 'Operators skipped daily checks or did them on paper that no one filed. Equipment with known defects stayed in service.',        img: '', label: 'Missing checks',     caption: 'Pre-MHE Go era'     },
  { k: '02', t: 'INCIDENTS WENT UNREPORTED', b: 'Reporting an incident meant filling a 3-page form in the office. Most operators skipped it — the data simply disappeared.',     img: '', label: 'Incident black hole', caption: 'Paper form era'      },
  { k: '03', t: 'MAINTENANCE WAS GUESSWORK', b: 'Service dates lived in personal notebooks and WhatsApp groups. Overdue PMs and surprise breakdowns were the norm.',             img: '', label: 'Maintenance gap',     caption: 'Excel + WhatsApp'   },
  { k: '04', t: 'ZERO FLEET VISIBILITY',     b: 'Supervisors had no way to see which MHE was in use, where it was, or whether it had open issues — until something broke.',      img: '', label: 'Blind operations',    caption: 'No live dashboard'  },
]

function ChallengeAccordion() {
  const [open, setOpen] = useState(0)
  return (
    <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <Eyebrow>03 / The Challenge</Eyebrow>
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(36px,5vw,68px)', color: INK, letterSpacing: '-0.04em', lineHeight: 1, margin: 0, textTransform: 'uppercase' }}>
            The fleet was <span style={{ color: ACCENT }}>flying blind</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{ fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)', letterSpacing: '.22em', textTransform: 'uppercase', color: INK_2, marginBottom: 28, fontWeight: 500 }}>
          Run on paper · Managed by guesswork
        </motion.h3>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="r-split">
          <div>
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)', color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 540 }}>
                We spent two weeks embedded in warehouse operations — riding with forklift operators, shadowing supervisors, and sitting in on shift handovers. Four problems came up in every conversation.
              </motion.p>
            </div>

            <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {['Forklift Operators', 'Shift Supervisors', 'Fleet Managers'].map(p => (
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

          {/* RIGHT visual */}
          <div style={{ position: 'sticky', top: 100 }} className="r-ch-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={`ch-${open}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                <div style={{ width: '100%', borderRadius: 18, overflow: 'hidden', background: SURFACE_2, border: `1px solid ${HAIR}`, aspectRatio: '4/5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 32 }}>
                  <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE }}>{open >= 0 ? CHALLENGE_ITEMS[open].label : 'Field reality'}</div>
                  <div style={{ width: '100%', flex: 1, background: HAIR, borderRadius: 10 }} />
                  <div style={{ fontFamily: FB, fontSize: 12, color: FAINT }}>{open >= 0 ? CHALLENGE_ITEMS[open].caption : ''}</div>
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

export function MHEGoCaseStudy({ onBack }: { onBack: () => void }) {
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
            <span style={{ color: INK }}>MHE GO</span> · Case · 2024
          </div>
        </div>
      </header>

      {/* 01 · HERO */}
      <motion.section ref={heroRef} style={{ padding: 'clamp(80px,11vw,140px) clamp(16px,5vw,32px) clamp(60px,8vw,100px)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none', backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`, backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity, maxWidth: MAX_W, margin: '0 auto', position: 'relative' }}>
          <motion.div {...fade()} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, flexWrap: 'wrap' }}>
            <span style={{ color: ACCENT }}>● Case 03</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Mobile App</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Warehouse Operations</span>
          </motion.div>

          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(44px,7.5vw,108px)', color: INK, letterSpacing: '-0.045em', lineHeight: 0.96, margin: 0, maxWidth: 1100 }}>
              Every forklift. <span style={{ color: ACCENT }}>Every check.</span> <span style={{ color: BODY, fontWeight: 400, fontStyle: 'italic' }}>In your pocket.</span>
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 680, margin: '0 0 56px' }}>
            MHE Go — a mobile-first app that brings pre-shift checks, live fleet status, incident reporting, and maintenance scheduling to the palm of every warehouse operator's hand.
          </motion.p>

          <motion.div {...fade(0.24)} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 'clamp(20px,3vw,40px)', paddingTop: 32, borderTop: `1px solid ${HAIR_2}` }}>
            {[
              ['Role',         'Lead Product Designer'],
              ['Duration',     '8 months · 2024'],
              ['Industry',     'Warehousing · Logistics'],
              ['Platform',     'iOS · Android'],
              ['Team',         '1 PD · 1 PM · 4 Eng'],
              ['Deliverables', '120+ Screens · DS'],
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
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>02 / Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'MHE operated without checks. Incidents went unreported. Maintenance was guesswork.',    tag: 'S1' },
              { k: 'Solution', v: 'One mobile app for operators, supervisors, and fleet managers — connected in real time.', tag: 'S2' },
              { k: 'Approach', v: 'Embed with operators. Design offline-first. Build for gloves, not keyboards.',            tag: 'S3' },
              { k: 'Outcome',  v: '48% drop in unplanned downtime. Pre-shift checks in under 6 minutes.',                   tag: 'S4' },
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
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>04 / Research</Eyebrow>
          <H2>What two weeks on the floor <span style={{ color: ACCENT }}>taught us.</span></H2>
          <Lede>We shadowed operators across three warehouses, ran contextual interviews, and mapped the full shift lifecycle — from clocking in to end-of-day handover.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 64 }}>
            {[
              { n: 68, s: '%', l: 'of unplanned downtime traced to missed pre-shift checks' },
              { n: 22, s: 'min', l: 'operators spend per shift searching for available equipment' },
              { n: 4,  s: '×',  l: 'as long to file a paper incident report vs. digital' },
              { n: 0,  s: '',   l: 'warehouses had real-time MHE visibility before MHE Go' },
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
              { t: 'Glove-first design',    b: 'Operators wear gloves on the floor. Small tap targets, complex gestures, and text entry were all non-starters.' },
              { t: 'Offline is non-negotiable', b: 'Warehouse interiors have patchy signal. The app had to work completely offline and sync when connection returned.' },
              { t: 'Speed over completeness', b: 'Operators rejected tools that asked for too much. Every screen needed a clear "done" state in under 30 seconds.' },
            ].map((c, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{c.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{c.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 · DESIGN PRINCIPLES */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>05 / Principles</Eyebrow>
          <H2>Six rules that <span style={{ color: ACCENT }}>shaped every screen.</span></H2>
          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['P01', 'One-handed always',         'Every interaction must work with one thumb. No two-handed gestures, no precision tapping required.'],
              ['P02', 'Glove-friendly targets',    'Minimum 48px touch targets across the entire app. Spacing matters as much as size.'],
              ['P03', 'Offline-first, sync-later', 'All core flows work without network. Data queues locally and syncs automatically when signal returns.'],
              ['P04', 'Scan, never type',          'QR codes for equipment identification. Voice input for notes. Typing is the enemy of field adoption.'],
              ['P05', 'Status at a glance',        'Every status screen must communicate the key signal in under 2 seconds without reading a single word.'],
              ['P06', 'Zero training required',    'A new operator should complete their first checklist without any onboarding. If it needs a tutorial, redesign it.'],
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

      {/* 06 · SOLUTION OVERVIEW */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / Solution Overview</Eyebrow>
          <H2>One app. <span style={{ color: ACCENT }}>Three roles.</span> Five modules.</H2>
          <Lede>MHE Go serves operators, supervisors, and fleet managers from a single codebase — each role sees exactly what they need and nothing they don't.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }} className="r-flow">
            {[
              { tag: 'Core',     t: 'QR Registry',         d: 'Every asset registered with a QR code. Scan to access full history, checklists, and incident log.' },
              { tag: 'Modules',  t: '5 core flows',         d: 'Registry · Checklists · Status · Incidents · Maintenance. Each flow is role-aware.' },
              { tag: 'Roles',    t: '3 user types',         d: 'Operator sees their equipment. Supervisor sees their shift. Manager sees the fleet.' },
              { tag: 'Output',   t: 'Compliance reports',   d: 'PDF audit trails, daily summaries, and maintenance certificates generated automatically.' },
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

      {/* 07 · WORKFLOW */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / End-to-end Workflow</Eyebrow>
          <H2>From the dock to the <span style={{ color: ACCENT }}>dashboard in five steps.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }} className="r-flow-steps">
            {[
              { n: '01', t: 'Scan QR',          d: 'Operator scans the QR code on the forklift to open their daily checklist.' },
              { n: '02', t: 'Complete Check',   d: 'Pass or fail each item. Flag any defect with a photo and short note.' },
              { n: '03', t: 'Defect Routed',    d: 'Flagged defect instantly notifies the supervisor and auto-creates a ticket.' },
              { n: '04', t: 'Maintenance Logs', d: 'Technician logs the fix in-app. Supervisor approves. Asset cleared for use.' },
              { n: '05', t: 'Manager Reviews',  d: 'Fleet manager sees live compliance rates, open tickets, and PM schedule.' },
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

      {/* 08 · IMPACT */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Impact</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>changed.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {[
              {
                label: 'Business',
                stats: [
                  { n: 48, s: '%',   l: 'reduction in unplanned downtime' },
                  { n: 94, s: '%',   l: 'operator adoption within 3 weeks' },
                  { n: 3,  s: '×',   l: 'ROI in first quarter of deployment' },
                ],
              },
              {
                label: 'Product',
                stats: [
                  { n: 6,  s: 'min', l: 'average pre-shift check time (down from 28 min)' },
                  { n: 12, s: 's',   l: 'average incident report submission time' },
                  { n: 100, s: '%',  l: 'compliance audit trail — fully digital' },
                ],
              },
              {
                label: 'Design',
                stats: [
                  { n: 120, s: '+',  l: 'screens across 3 user roles' },
                  { n: 1,   s: '',   l: 'design system established for mobile products' },
                  { n: 0,   s: '',   l: 'training sessions required for operator onboarding' },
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

      {/* 09 · BEFORE & AFTER */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Before & After</Eyebrow>
          <H2>What actually <span style={{ color: ACCENT }}>changed on the floor.</span></H2>

          <div style={{ marginTop: 56, borderRadius: 18, overflow: 'hidden', border: `1px solid ${HAIR_2}` }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', background: INK, padding: 'clamp(14px,2vw,20px) clamp(16px,2.4vw,24px)' }}>
              <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: '#ffffff88', fontWeight: 600 }}>Before MHE Go</div>
              <div />
              <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600 }}>After MHE Go</div>
            </div>
            {[
              ['Paper clipboards, never filed',           'Pre-shift checks',       'Digital checklist, auto-timestamped and stored'],
              ['WhatsApp photo + forgotten',              'Incident reports',        'Structured report with GPS, photo, and routing'],
              ['Excel sheet + phone calls',               'Maintenance scheduling',  'In-app PM calendar with automated reminders'],
              ['No visibility until breakdown',           'Fleet status',            'Real-time status board for every asset'],
            ].map(([before, label, after], i) => (
              <motion.div key={i} {...fade(i * 0.04)} style={{ display: 'grid', gridTemplateColumns: '1fr 40px 1fr', alignItems: 'center', padding: 'clamp(16px,2vw,24px)', borderTop: `1px solid ${HAIR}`, background: i % 2 === 0 ? BG : SURFACE }}>
                <div style={{ fontFamily: FB, fontSize: 'clamp(13px,1.1vw,15px)', color: MUTE, lineHeight: 1.5, fontWeight: 300, fontStyle: 'italic' }}>{before}</div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: ACCENT_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowRight size={12} color={ACCENT} />
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontFamily: FB, fontSize: 'clamp(13px,1.1vw,15px)', color: INK, lineHeight: 1.5, fontWeight: 500 }}>{after}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10 · KEY DECISIONS */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>10 / Key Decisions</Eyebrow>
          <H2>How I made <span style={{ color: ACCENT }}>the hard calls.</span></H2>

          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              {
                id: 'D01', context: 'Equipment identification',
                decision: 'QR code over NFC',
                why: 'NFC requires exact tap positioning — impossible with gloves. QR codes work from 30cm away and cost nothing to print and replace.',
                tradeoff: 'QR codes can be damaged or peeled. NFC is more robust in harsh environments.',
                result: '< 3 seconds average scan time. Zero operator complaints about identification.',
              },
              {
                id: 'D02', context: 'Network architecture',
                decision: 'Offline-first with background sync',
                why: 'Warehouses have dead zones. An app that fails without signal would be abandoned in week one.',
                tradeoff: 'Adds complexity to the sync layer. Conflict resolution needed for concurrent edits.',
                result: 'Operators adopted the app even in areas with no coverage. Zero sync failures in production.',
              },
              {
                id: 'D03', context: 'Incident reporting flow',
                decision: 'Operator-initiated, supervisor-approved',
                why: 'Operators know what happened first-hand. Giving them ownership of the report increased reporting rates by 3×.',
                tradeoff: 'Supervisor approval adds a step. Some managers wanted to control the entry point.',
                result: 'Near-miss reporting increased from near-zero to 40+ reports/month per site.',
              },
              {
                id: 'D04', context: 'App platform',
                decision: 'Native mobile over Progressive Web App',
                why: 'Camera access, offline storage, and QR scanning are unreliable in mobile browsers. Native gave us full hardware control.',
                tradeoff: 'Two codebases (iOS + Android) vs one. Higher initial build cost.',
                result: 'Smooth camera and offline performance from day one. No browser compatibility issues.',
              },
            ].map((d, i) => (
              <details key={d.id} style={{ borderTop: i === 0 ? `1px solid ${HAIR_2}` : 'none', borderBottom: `1px solid ${HAIR_2}` }}>
                <summary style={{ listStyle: 'none', cursor: 'pointer', padding: 'clamp(16px,2vw,22px) 4px', display: 'grid', gridTemplateColumns: '48px 1fr auto 32px', alignItems: 'center', gap: 'clamp(12px,2vw,24px)' }} className="r-decision-summary">
                  <span style={{ fontFamily: FM, fontSize: 11, color: ACCENT, fontWeight: 700, letterSpacing: '.08em' }}>{d.id}</span>
                  <div>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, marginBottom: 4 }}>{d.context}</div>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(14px,1.4vw,18px)', color: INK, letterSpacing: '-0.01em' }}>{d.decision}</div>
                  </div>
                  <span style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.16em', textTransform: 'uppercase', color: MUTE, display: 'flex', alignItems: 'center', gap: 6 }} className="r-decision-why">Why? <ArrowRight size={11} /></span>
                  <span className="r-detail-arrow" style={{ width: 28, height: 28, borderRadius: '50%', border: `1px solid ${HAIR_2}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: INK, flexShrink: 0, transition: 'transform 0.3s' }}>
                    <ArrowRight size={13} />
                  </span>
                </summary>
                <div style={{ padding: 'clamp(12px,2vw,20px) 4px clamp(20px,3vw,32px) 72px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="r-decision-cols">
                    {[
                      { label: 'Why',        text: d.why },
                      { label: 'Trade-off',  text: d.tradeoff },
                      { label: 'Result',     text: d.result },
                    ].map(col => (
                      <div key={col.label}>
                        <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 8 }}>{col.label}</div>
                        <p style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300, margin: 0 }}>{col.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 11 · REFLECTION */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>11 / Reflection</Eyebrow>
          <H2>What this project <span style={{ color: ACCENT }}>changed for me.</span></H2>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { t: 'What worked',           b: 'Spending real time on the warehouse floor before opening Figma. The constraints we discovered — gloves, noise, no signal — shaped every design decision.' },
              { t: 'Biggest challenge',     b: 'Convincing operators to trust a digital tool. The first design wasn\'t trusted because it felt like surveillance. We reframed around operator benefit to flip adoption.' },
              { t: 'Lessons learned',       b: 'In field tools, speed of interaction is more important than depth of features. One well-designed flow beats five mediocre ones.' },
              { t: 'What I\'d improve',     b: 'Involving maintenance technicians earlier. Their workflow was the most complex and we designed for them last — it showed in the initial release.' },
            ].map((r, i) => (
              <motion.div key={r.t} {...fade(i * 0.05)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.02em', marginBottom: 12 }}>{r.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{r.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 · FUTURE SCOPE */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / What's next</Eyebrow>
          <H2>Where <span style={{ color: ACCENT }}>MHE Go</span> goes next.</H2>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { tag: 'AI',      t: 'Visual damage detection',    d: 'Camera-based AI that flags rack or MHE damage during the pre-shift scan — before the operator sees it.' },
              { tag: 'IoT',     t: 'Sensor telemetry',           d: 'BLE sensors on high-value MHE feeding real-time utilisation, battery level, and impact events into the app.' },
              { tag: 'Predict', t: 'Predictive maintenance',     d: 'ML model trained on usage and defect history to predict failures before they happen and pre-schedule PMs.' },
              { tag: 'Fleet',   t: 'Multi-site dashboard',       d: 'Manager view across all warehouses — fleet health, compliance rates, and open incidents in one view.' },
            ].map((n, i) => (
              <motion.div key={n.tag} {...fade(i * 0.05)} whileHover={{ y: -6 }} transition={{ duration: 0.4, ease }}
                style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>{n.tag}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em' }}>{n.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300 }}>{n.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + FOOTER */}
      <section style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: INK }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.26em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
            <motion.span initial={{ width: 0 }} whileInView={{ width: 24 }} viewport={{ once: true }} transition={{ duration: 0.7, ease }} style={{ display: 'inline-block', height: 1, background: ACCENT }} />
            Next
          </div>
          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h2 initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(36px,5.5vw,76px)', color: '#fff', letterSpacing: '-0.04em', lineHeight: 1, margin: 0, maxWidth: 900 }}>
              Let's design the next<br /><span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>field operations</span> product.
            </motion.h2>
          </div>
          <motion.p {...fade(0.12)} style={{ fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)', color: 'rgba(255,255,255,0.55)', lineHeight: 1.65, fontWeight: 300, maxWidth: 520, marginBottom: 48 }}>
            Open to full-time roles and senior IC positions. Based in Pune — happy to work with distributed teams.
          </motion.p>
          <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 80 }}>
            <motion.a href="mailto:parkarharshad11@gmail.com" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: ACCENT, color: '#fff', border: 'none', padding: '16px 26px', borderRadius: 100, fontFamily: FD, fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
              Get in touch <ArrowRight size={15} />
            </motion.a>
            <motion.button onClick={onBack} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)', padding: '16px 26px', borderRadius: 100, fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
              See more projects <ArrowLeft size={15} />
            </motion.button>
          </motion.div>

          <div style={{ paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', fontWeight: 500 }}>
              © 2025 Harshad Parkar · Product Designer
            </div>
            <button onClick={onBack} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ArrowLeft size={12} /> Back to Index
            </button>
          </div>
        </div>
      </section>

      <style>{`
        details summary::-webkit-details-marker { display: none; }
        details[open] .r-detail-arrow { transform: rotate(90deg); }
        @media (max-width: 1280px) { .r-rail { display: none !important; } }
        @media (max-width: 1024px) { .r-ch-visual { display: none !important; } .r-split { grid-template-columns: 1fr !important; } }
        @media (max-width: 900px)  { .r-snapshot { grid-template-columns: 1fr !important; } .r-flow-steps { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 768px)  {
          .r-principles-row { grid-template-columns: 48px 1fr !important; }
          .r-principles-row > *:last-child { grid-column: 2 / -1; }
          .r-decision-summary { grid-template-columns: 40px 1fr 32px !important; }
          .r-decision-why { display: none !important; }
          .r-decision-cols { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px)  { .r-flow-steps { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  )
}
