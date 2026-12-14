import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, animate, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, Image as ImageIcon, Plus, Minus, Zap, Tablet, Hand, WifiOff, AlertTriangle, Languages, Sun, Footprints, Signal, Moon, Check, X } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LineChart, Line, PieChart, Pie, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, ZAxis, CartesianGrid, Legend, LabelList } from 'recharts'

/* ───── TOKENS ──────────────────────────────────────────────── */
const BG = '#ffffff'
const SURFACE = '#fafafa'
const SURFACE_2 = '#f5f5f7'
const INK = '#0a0a0a'
const INK_2 = '#27272a'
const BODY = '#404040'
const MUTE = '#737373'
const FAINT = '#a3a3a3'
const HAIR = 'rgba(10,10,10,0.06)'
const HAIR_2 = 'rgba(10,10,10,0.10)'
const ACCENT = '#6366f1'
const ACCENT_SOFT = '#eef2ff'

const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FB = "'Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

const MAX_W = 1200
const READ_W = 660
const ease = [0.22, 1, 0.36, 1]
const fade = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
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
        initial={{ width: 0 }}
        whileInView={{ width: 24 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1, ease }}
        style={{ display: 'inline-block', height: 1, background: color }}
      />
      {children}
    </motion.div>
  )
}

/* Marquee strip — capability words scroll between sections */
function MarqueeStrip() {
  const words = [
    'Inspection Engine', 'Manager Dashboard', 'Audit Trail',
    'Tablet UI', 'Offline-first', 'Real-time Sync',
    'Rack Module', 'Pallet Intelligence', 'MHE · Load',
    'Compliance Reports', 'Design System', '400+ Screens',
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
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: ACCENT, flexShrink: 0,
            }} />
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

function Frame({ ratio = '16/9', label, caption, dense = false }: {
  ratio?: string; label?: string; caption?: string; dense?: boolean
}) {
  return (
    <div>
      <motion.div {...fade(0.05)} style={{
        position: 'relative', width: '100%', aspectRatio: ratio,
        background: SURFACE_2, border: `1px solid ${HAIR}`,
        borderRadius: 14, overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', inset: 0, padding: dense ? 14 : 'clamp(14px,2vw,22px)', display: 'flex', flexDirection: 'column', gap: 'clamp(8px,1.2vw,14px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: HAIR_2 }} />
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: HAIR_2 }} />
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: HAIR_2 }} />
            <div style={{ flex: 1, height: 6, background: HAIR, borderRadius: 100, maxWidth: 120, marginLeft: 6 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ height: 7, background: HAIR_2, borderRadius: 4, width: '36%' }} />
            <div style={{ height: 4, background: HAIR, borderRadius: 4, width: '22%' }} />
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 8, minHeight: 0 }}>
            <div style={{ background: BG, borderRadius: 8, border: `1px solid ${HAIR}`, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ height: 4, background: HAIR_2, borderRadius: 4, width: '30%' }} />
              <div style={{ flex: 1, background: HAIR, borderRadius: 6, minHeight: 8 }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ flex: 1, background: BG, borderRadius: 8, border: `1px solid ${HAIR}` }} />
              <div style={{ flex: 1, background: BG, borderRadius: 8, border: `1px solid ${HAIR}` }} />
            </div>
          </div>
          {label && (
            <div style={{
              display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 8,
              padding: '5px 10px', background: BG, border: `1px solid ${HAIR}`, borderRadius: 100,
              fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE,
            }}>
              <ImageIcon size={11} color={FAINT} />
              {label}
            </div>
          )}
        </div>
      </motion.div>
      {caption && (
        <p style={{
          fontFamily: FM, fontSize: 11, letterSpacing: '.18em',
          textTransform: 'uppercase', color: MUTE, marginTop: 10,
        }}>
          {caption}
        </p>
      )}
    </div>
  )
}

function Counter({ to, suffix = '', duration = 1.4 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const mv = useMotionValue(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration, ease })
    const u = mv.on('change', v => { if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}` })
    return () => { c.stop(); u() }
  }, [inView])
  return <span ref={ref}>0{suffix}</span>
}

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

/* Sticky right-rail section indicator — premium editorial nav */
const SECTION_LABELS = [
  '01 / Project Introduction', '02 / The Problem', '03 / Research & Discovery',
  '04 / Competitive Analysis', '05 / Key Research Insights', '06 / User Personas',
  '07 / Customer Journey', '08 / Feature Card Sorting', '09 / Information Architecture',
  '10 / User Flows & Workflow', '11 / Wireframing', '12 / Final Product',
  '13 / Impact & Outcomes', '14 / Decisions & Learnings',
]
function SectionRail() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-rail]')) as HTMLElement[]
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
      zIndex: 40, display: 'flex', flexDirection: 'column', gap: 10,
      pointerEvents: 'none',
    }}>
      {SECTION_LABELS.map((label, i) => {
        const isActive = i === active
        return (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end',
          }}>
            <motion.span
              animate={{
                opacity: isActive ? 1 : 0,
                x: isActive ? 0 : 8,
              }}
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
                width: isActive ? 22 : 6,
                background: isActive ? ACCENT : HAIR_2,
              }}
              transition={{ duration: 0.4, ease }}
              style={{
                display: 'inline-block', height: 2, borderRadius: 2,
              }}
            />
          </div>
        )
      })}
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
      ref={ref}
      onClick={onClick}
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

const MODULES: Array<{
  num: string; title: string; b: string; label: string; surface: string
  img: string; fit: 'cover' | 'contain'; pos: string; href?: string
}> = [
  { num: '01', title: 'Inspection Engine',     b: 'Tablet-first checklists. Easy to use with gloves. Works offline. Urgency is the first thing you pick.',          label: 'Inspection',     surface: 'Tablet UI',  img: '/Inspection2.webp',      fit: 'cover', pos: 'center top', href: 'https://rams-irds-git-ui-ux-rams-digital-s-projects.vercel.app/digital-twin/overview' },
  { num: '02', title: 'Manager Dashboard',     b: 'Safety status for every site. Open issues by urgency. Weekly trends. Built for desktops.',                       label: 'Dashboard',      surface: 'Desktop UI', img: '/Dashboard2.webp',       fit: 'cover', pos: 'center top', href: 'https://rams-irds-git-ui-ux-rams-digital-s-projects.vercel.app/rack/irds/dashboard' },
  { num: '03', title: 'Rack Asset Module',     b: 'Rack-specific checks — bent beams, vertical damage, load weight checks.',                                        label: 'Rack Module',    surface: 'Desktop UI', img: '/Rack health 736.webp',  fit: 'cover', pos: 'center top', href: 'https://rams-irds-git-ui-ux-rams-digital-s-projects.vercel.app/rack/irds/rack-health-analytics' },
  { num: '04', title: 'Analytics & Reports',   b: 'Reports in one click. Charts, team progress, problem areas. Export as PDF or CSV.',                              label: 'Reports',        surface: 'Desktop UI', img: '/image 2.webp',          fit: 'cover', pos: 'center top', href: 'https://rams-irds-git-ui-ux-rams-digital-s-projects.vercel.app/rack/irds/report' },
  { num: '05', title: 'Pallet Intelligence',   b: 'Pallet-level inventory reconciliation. Spot shrinkage, mis-moves, and count drift before they cost money.',       label: 'Intelligence',   surface: 'Desktop UI', img: '/Pallet-Intelligence.png', fit: 'cover', pos: 'center top', href: 'https://rams-irds-git-ui-ux-rams-digital-s-projects.vercel.app/pallet/inventory-intelligence/reconciliation-analytics' },
]

// Uniform card sizes — 8 distinct vibrant editorial colors
const CARD_W = 780
const CARD_H = 580
const CARD_SPECS = [
  { w: CARD_W, h: CARD_H, bg: '#fbbf24', y: 0, extend: false }, // 01 amber
  { w: CARD_W, h: CARD_H, bg: '#60a5fa', y: 0, extend: false }, // 02 sky blue
  { w: CARD_W, h: CARD_H, bg: '#34d399', y: 0, extend: false }, // 03 emerald
  { w: CARD_W, h: CARD_H, bg: '#f472b6', y: 0, extend: false }, // 04 pink
  { w: CARD_W, h: CARD_H, bg: '#fb923c', y: 0, extend: false }, // 05 orange
]
const GAP = 32

function ModuleCard({ index, active, m, spec, split = false }: {
  index: number; active: number; m: typeof MODULES[number]; spec: typeof CARD_SPECS[number]; split?: boolean
}) {
  const isActive = index === active
  const distance = Math.abs(index - active)
  const isColored = spec.bg !== BG

  const opacity = distance === 0 ? 1 : distance === 1 ? 0.78 : 0.5

  /* ── SPLIT layout: content LEFT (38%) · image RIGHT (62%) ── */
  if (split) {
    return (
      <motion.div
        animate={{ y: spec.y + (isActive ? -16 : 0), opacity }}
        transition={{ duration: 0.7, ease }}
        whileHover={{ y: spec.y + (isActive ? -22 : -6) }}
        onClick={() => m.href && window.open(m.href, '_blank', 'noopener,noreferrer')}
        role={m.href ? 'link' : undefined}
        tabIndex={m.href ? 0 : undefined}
        onKeyDown={e => { if (m.href && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.open(m.href, '_blank', 'noopener,noreferrer') } }}
        style={{
          flexShrink: 0, width: spec.w, height: spec.h,
          position: 'relative', borderRadius: 22,
          background: spec.bg,
          border: isColored ? 'none' : `1px solid ${HAIR}`,
          boxShadow: isActive
            ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
            : '0 12px 32px rgba(10,10,10,0.06)',
          display: 'flex', flexDirection: 'row',
          cursor: m.href ? 'pointer' : 'default', overflow: 'hidden',
        }}>

        {/* Full-card overlays — span both panels so no seam */}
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
          {/* Top: num + surface + title */}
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
          {/* Bottom: label + hover CTA */}
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: isColored ? 'rgba(255,255,255,0.7)' : SURFACE_2, borderRadius: 100, fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: INK_2, fontWeight: 600, backdropFilter: 'blur(6px)' }}>
              <ImageIcon size={9} color={FAINT} /> {m.label}
            </div>
            {m.href && (
              <div className="r-cta-live" style={{
                height: 28, borderRadius: 100, padding: '0 11px',
                background: '#ffffff', color: INK,
                display: 'inline-flex', alignItems: 'center', gap: 5,
                fontFamily: FD, fontSize: 11, fontWeight: 600,
                boxShadow: '0 4px 12px rgba(10,10,10,0.12)',
                opacity: 0, transform: 'translateY(6px)',
                transition: 'opacity 0.3s ease, transform 0.3s ease',
                pointerEvents: 'none',
              }}>
                View live <ArrowUpRight size={10} strokeWidth={2.2} />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT image panel — 24px top/bottom, flush right */}
        <div style={{ flex: 1, position: 'relative', zIndex: 1, padding: '24px 0', overflow: 'hidden' }}>
          {m.img ? (
            <img src={m.img} alt={m.title} loading="eager" decoding="sync" draggable={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center', display: 'block', borderRadius: '10px 0 0 10px' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', padding: '0 20px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ flex: 1, height: 4, background: HAIR, borderRadius: 100, marginLeft: 6 }} />
              </div>
              <div style={{ height: 7, background: HAIR_2, borderRadius: 4, width: '42%' }} />
              <div style={{ flex: 1, background: HAIR, borderRadius: 8 }} />
            </div>
          )}
        </div>
      </motion.div>
    )
  }

  /* ── DEFAULT vertical layout ── */
  return (
    <motion.div
      animate={{
        y: spec.y + (isActive ? -16 : 0),
        opacity,
      }}
      transition={{ duration: 0.7, ease }}
      whileHover={{ y: spec.y + (isActive ? -22 : -6) }}
      onClick={() => m.href && window.open(m.href, '_blank', 'noopener,noreferrer')}
      role={m.href ? 'link' : undefined}
      tabIndex={m.href ? 0 : undefined}
      onKeyDown={e => { if (m.href && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.open(m.href, '_blank', 'noopener,noreferrer') } }}
      className="r-module-card"
      style={{
        flexShrink: 0,
        width: spec.w,
        height: spec.h,
        position: 'relative',
        borderRadius: 22,
        background: spec.bg,
        border: isColored ? 'none' : `1px solid ${HAIR}`,
        boxShadow: isActive
          ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
          : '0 12px 32px rgba(10,10,10,0.06)',
        display: 'flex', flexDirection: 'column',
        cursor: m.href ? 'pointer' : 'default',
        overflow: 'hidden',
      }}>
      {/* Pattern overlay — radial highlight + dot grid + faint ghost number */}
      {isColored && (
        <>
          {/* Soft radial highlight from top-left */}
          <div aria-hidden style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.45) 0%, transparent 55%)',
            zIndex: 0,
          }} />
          {/* Dot grid pattern */}
          <div aria-hidden style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: 'radial-gradient(rgba(10,10,10,0.08) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            opacity: 0.55,
            zIndex: 0,
          }} />
          {/* Bottom-right vignette for depth */}
          <div aria-hidden style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(circle at 92% 96%, rgba(10,10,10,0.10) 0%, transparent 50%)',
            zIndex: 0,
          }} />
          {/* Oversized ghost number watermark */}
          <div aria-hidden style={{
            position: 'absolute', right: -40, bottom: -80,
            fontFamily: FD, fontWeight: 800,
            fontSize: 380, color: 'rgba(10,10,10,0.06)',
            letterSpacing: '-0.06em', lineHeight: 0.85,
            pointerEvents: 'none', zIndex: 0,
          }}>
            {m.num}
          </div>
        </>
      )}

      {/* TOP — number + surface label + title + arrow, compact */}
      <div style={{ padding: '24px 28px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, position: 'relative', zIndex: 1 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 6 }}>
            <div style={{
              fontFamily: FD, fontWeight: 800,
              fontSize: isActive ? 48 : 42,
              color: INK, letterSpacing: '-0.04em', lineHeight: 0.85,
              transition: 'font-size 0.4s ease',
            }}>
              {m.num}
            </div>
            <div style={{
              fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
              textTransform: 'uppercase',
              color: isColored ? 'rgba(10,10,10,0.65)' : MUTE,
              fontWeight: 600,
            }}>
              {m.surface}
            </div>
          </div>
          <div style={{
            fontFamily: FD, fontWeight: 700,
            fontSize: 22, color: INK,
            letterSpacing: '-0.025em', lineHeight: 1.15,
          }}>
            {m.title}
          </div>
        </div>
        <motion.div
          animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.15 : 1 }}
          transition={{ duration: 0.6, ease }}
          style={{
            width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
            background: isActive ? INK : (isColored ? 'rgba(255,255,255,0.65)' : SURFACE_2),
            color: isActive ? '#fff' : INK,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(8px)',
            boxShadow: isActive ? '0 6px 16px rgba(10,10,10,0.15)' : 'none',
          }}>
          <ArrowRight size={18} />
        </motion.div>
      </div>

      {/* UI mockup — real image if available, scaffold placeholder otherwise */}
      <div style={{
        flex: 1, padding: '16px 22px 20px',
        display: 'flex', alignItems: 'stretch', minHeight: 0,
        position: 'relative', zIndex: 1,
      }}>
        <div
          style={{
            flex: 1, borderRadius: 14, background: BG,
            border: `1px solid ${HAIR}`,
            padding: m.img ? 0 : 14,
            display: 'flex', flexDirection: 'column', gap: 10,
            boxShadow: isActive ? '0 14px 36px rgba(10,10,10,0.10)' : '0 6px 18px rgba(10,10,10,0.04)',
            transition: 'box-shadow 0.5s',
            overflow: 'hidden',
          }}>
          {m.img ? (
            <div style={{
              width: '100%', height: '100%',
              overflow: 'hidden', borderRadius: 14,
              background: m.fit === 'contain' ? SURFACE_2 : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: m.fit === 'contain' ? 8 : 0,
              transform: 'translate3d(0,0,0)',
              backfaceVisibility: 'hidden',
              WebkitFontSmoothing: 'antialiased',
            }}>
              <img
                src={m.img}
                alt={m.title}
                loading="eager"
                decoding="sync"
                draggable={false}
                style={{
                  width: '100%', height: '100%',
                  objectFit: m.fit,
                  objectPosition: m.pos,
                  display: 'block',
                  borderRadius: m.fit === 'contain' ? 8 : 0,
                  imageRendering: 'high-quality' as any,
                }}
              />
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: HAIR_2 }} />
                <div style={{ flex: 1, height: 4, background: HAIR, borderRadius: 100, marginLeft: 6 }} />
              </div>
              <div style={{ height: 7, background: HAIR_2, borderRadius: 4, width: '42%' }} />
              <div style={{ height: 4, background: HAIR, borderRadius: 4, width: '24%' }} />
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 8, minHeight: 0 }}>
                <div style={{ background: SURFACE_2, borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ height: 4, background: HAIR_2, borderRadius: 4, width: '30%' }} />
                  <div style={{ flex: 1, background: HAIR, borderRadius: 6, minHeight: 12 }} />
                  <div style={{ display: 'flex', gap: 4 }}>
                    <div style={{ flex: 1, height: 12, background: HAIR, borderRadius: 4 }} />
                    <div style={{ flex: 1, height: 12, background: HAIR_2, borderRadius: 4 }} />
                  </div>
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

      {/* Bottom row — label + hover-reveal CTA */}
      <div style={{ padding: '14px 22px 22px', position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 11px',
          background: isColored ? 'rgba(255,255,255,0.7)' : SURFACE_2,
          borderRadius: 100,
          fontFamily: FM, fontSize: 9, letterSpacing: '.2em',
          textTransform: 'uppercase', color: INK_2, fontWeight: 600,
          backdropFilter: 'blur(6px)',
        }}>
          <ImageIcon size={10} color={FAINT} /> {m.label}
        </div>
        {m.href && (
          <div className="r-cta-live" style={{
            height: 32, borderRadius: 100, padding: '0 14px',
            background: '#ffffff', color: INK,
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontFamily: FD, fontSize: 12, fontWeight: 600,
            boxShadow: '0 4px 12px rgba(10,10,10,0.12)',
            opacity: 0, transform: 'translateY(6px)',
            transition: 'opacity 0.3s ease, transform 0.3s ease',
            pointerEvents: 'none',
          }}>
            View live <ArrowUpRight size={12} strokeWidth={2.2} />
          </div>
        )}
      </div>
    </motion.div>
  )
}

/* ───── BEFORE / AFTER SLIDER ─────────────────────────────── */
function BeforeAfterSlider({ beforeSrc, afterSrc, beforeLabel, afterLabel }: {
  beforeSrc: string; afterSrc: string; beforeLabel: string; afterLabel: string
}) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const update = (clientX: number) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = clientX - rect.left
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setPos(pct)
  }

  return (
    <div
      ref={ref}
      onPointerDown={e => {
        (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
        setDragging(true)
        update(e.clientX)
      }}
      onPointerMove={e => { if (dragging) update(e.clientX) }}
      onPointerUp={e => {
        (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId)
        setDragging(false)
      }}
      onPointerCancel={() => setDragging(false)}
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(300px, 38vw, 520px)',
        borderRadius: 18,
        overflow: 'hidden',
        background: '#ffffff',
        boxShadow: '0 20px 48px rgba(10,10,10,0.08)',
        cursor: 'ew-resize',
        userSelect: 'none',
        touchAction: 'none',
      }}
    >
      {/* BEFORE layer (bottom, always full) */}
      <img
        src={beforeSrc}
        alt={beforeLabel}
        draggable={false}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', objectPosition: 'center',
          display: 'block', pointerEvents: 'none',
        }}
      />

      {/* AFTER layer (top, clipped from left based on pos) */}
      <div style={{
        position: 'absolute', inset: 0,
        clipPath: `inset(0 0 0 ${pos}%)`,
        transition: dragging ? 'none' : 'clip-path 0.25s ease',
      }}>
        <img
          src={afterSrc}
          alt={afterLabel}
          draggable={false}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: '50% -6px',
            display: 'block', pointerEvents: 'none',
          }}
        />
      </div>

      {/* BEFORE label (top-left) */}
      <div style={{
        position: 'absolute', top: 16, left: 16,
        padding: '6px 12px', borderRadius: 100,
        background: 'rgba(0,0,0,0.65)', color: '#fff',
        fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
        textTransform: 'uppercase', fontWeight: 700,
        backdropFilter: 'blur(8px)',
        pointerEvents: 'none', zIndex: 3,
      }}>
        {beforeLabel}
      </div>

      {/* AFTER label (top-right) */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        padding: '6px 12px', borderRadius: 100,
        background: 'rgba(0,0,0,0.65)', color: '#fff',
        fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
        textTransform: 'uppercase', fontWeight: 700,
        backdropFilter: 'blur(8px)',
        pointerEvents: 'none', zIndex: 3,
      }}>
        {afterLabel}
      </div>

      {/* Vertical divider line */}
      <div aria-hidden style={{
        position: 'absolute', top: 0, bottom: 0,
        left: `${pos}%`,
        width: 2, background: '#fff',
        transform: 'translateX(-50%)',
        pointerEvents: 'none',
        boxShadow: '0 0 12px rgba(0,0,0,0.3)',
        transition: dragging ? 'none' : 'left 0.25s ease',
        zIndex: 2,
      }} />

      {/* Handle circle */}
      <div aria-hidden style={{
        position: 'absolute', top: '50%',
        left: `${pos}%`,
        width: 48, height: 48, borderRadius: '50%',
        background: ACCENT, color: '#fff',
        transform: 'translate(-50%, -50%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 10px 28px rgba(0,0,0,0.3)',
        pointerEvents: 'none',
        transition: dragging ? 'none' : 'left 0.25s ease',
        zIndex: 2,
      }}>
        <ArrowLeft size={14} strokeWidth={2.4} />
        <ArrowRight size={14} strokeWidth={2.4} />
      </div>
    </div>
  )
}

/* ───── BEFORE / AFTER CAROUSEL (Apple-style dots) ──────────── */
function BeforeAfterCarousel({ pairs, interval = 5000 }: {
  pairs: Array<{ beforeSrc: string; afterSrc: string; beforeLabel?: string; afterLabel?: string; caption?: string }>
  interval?: number
}) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = pairs.length
  const go = (next: number) => setI(((next % n) + n) % n)
  const cur = pairs[i]

  useEffect(() => {
    if (paused || n <= 1) return
    const t = setTimeout(() => setI(prev => (prev + 1) % n), interval)
    return () => clearTimeout(t)
  }, [i, paused, n, interval])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}
    >
      {/* Slider — centered */}
      <div style={{ width: '100%' }}>
        <BeforeAfterSlider
          key={i}
          beforeSrc={cur.beforeSrc}
          afterSrc={cur.afterSrc}
          beforeLabel={cur.beforeLabel || 'Hand sketch'}
          afterLabel={cur.afterLabel || 'Shipped UI'}
        />
      </div>

      {/* Caption — centered */}
      {cur.caption && (
        <div style={{
          fontFamily: FB, fontSize: 14, color: BODY, fontWeight: 300,
          lineHeight: 1.5, textAlign: 'center', maxWidth: 680,
        }}>
          {cur.caption}
        </div>
      )}

      {/* Dots — centered */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {pairs.map((_, idx) => (
          <button
            key={idx}
            onClick={() => go(idx)}
            aria-label={`Go to pair ${idx + 1}`}
            style={{
              width: idx === i ? 28 : 8, height: 8,
              borderRadius: 100,
              background: idx === i ? INK : HAIR_2,
              border: 'none', padding: 0, cursor: 'pointer',
              transition: 'width 0.3s ease, background 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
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
      // nav(64) + top header(~96) + bottom strip(~64) + breathing(~56) = 280px
      setCardH(Math.min(CARD_H, window.innerHeight - 280))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', v => {
    const idx = Math.min(Math.floor(v * MODULES.length), MODULES.length - 1)
    if (idx !== active) setActive(Math.max(0, idx))
  })

  // Sum varying card widths for accurate horizontal translation
  const cumulativeWidth = (n: number) =>
    CARD_SPECS.slice(0, n).reduce((acc, s) => acc + s.w + GAP, 0)
  // Translate so first card is visible at start, last card visible near end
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

  // Mobile / tablet fallback
  if (!isWide) {
    return (
      <section data-rail="12" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / Final Product Experience</Eyebrow>
          <H2>Made for the floor. Built for the business.</H2>
          <Lede>Eight modules. One simple system.</Lede>
          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {MODULES.map((m, i) => (
              <motion.div
                key={m.num}
                {...fade(i * 0.04)}
                onClick={() => m.href && window.open(m.href, '_blank', 'noopener,noreferrer')}
                role={m.href ? 'link' : undefined}
                tabIndex={m.href ? 0 : undefined}
                onKeyDown={e => { if (m.href && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); window.open(m.href, '_blank', 'noopener,noreferrer') } }}
                className="r-module-card"
                style={{
                  padding: 24, borderRadius: 18,
                  background: CARD_SPECS[i].bg,
                  border: CARD_SPECS[i].bg === BG ? `1px solid ${HAIR}` : 'none',
                  boxShadow: '0 12px 32px rgba(10,10,10,0.06)',
                  cursor: m.href ? 'pointer' : 'default',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 56, color: INK, letterSpacing: '-0.04em', lineHeight: 1 }}>{m.num}</div>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ArrowRight size={16} color={INK} />
                  </div>
                </div>
                <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, marginBottom: 6 }}>{m.surface}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 20, color: INK, letterSpacing: '-0.02em', marginBottom: 8 }}>{m.title}</div>
                <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300, margin: '0 0 16px' }}>{m.b}</p>
                {m.img && (
                  <div style={{ borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9' }}>
                    <img src={m.img} alt={m.title} loading="lazy" draggable={false}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: m.pos, display: 'block' }} />
                  </div>
                )}
                {m.href && (
                  <div className="r-cta-live" style={{
                    marginTop: 14, height: 32, borderRadius: 100, padding: '0 14px',
                    background: '#ffffff', color: INK,
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    fontFamily: FD, fontSize: 12, fontWeight: 600,
                    boxShadow: '0 4px 12px rgba(10,10,10,0.12)',
                    opacity: 0, transform: 'translateY(6px)',
                    transition: 'opacity 0.3s ease, transform 0.3s ease',
                    pointerEvents: 'none',
                  }}>
                    View live <ArrowUpRight size={12} strokeWidth={2.2} />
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
        {/* Background — faint grid */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0, opacity: 0.35, pointerEvents: 'none',
          backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 80%)',
        }} />

        {/* ── TOP HEADER STRIP — compact ── */}
        <div style={{
          maxWidth: 1400, margin: '0 auto', width: '100%',
          padding: '24px clamp(32px,4vw,56px) 12px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 'clamp(24px,4vw,60px)',
          position: 'relative', zIndex: 3, flexShrink: 0,
        }} className="r-hs-head">
          <div>
            <div style={{ overflow: 'hidden' }}>
              <motion.h2
                initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 1, ease }}
                style={{
                  fontFamily: FD, fontWeight: 700,
                  fontSize: 'clamp(28px,3.4vw,42px)', color: INK,
                  letterSpacing: '-0.035em', lineHeight: 1.0, margin: 0,
                }}>
                Made for the floor. <span style={{ color: ACCENT }}>Built for the business.</span>
              </motion.h2>
            </div>
          </div>

          <motion.button {...fade(0.15)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10, flexShrink: 0,
            background: '#fbbf24', color: INK, border: 'none',
            padding: '12px 22px', borderRadius: 100,
            fontFamily: FD, fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            Explore Full Case Study <ArrowUpRight size={14} />
          </motion.button>
        </div>

        {/* ── MIDDLE — HORIZONTAL CARDS ── */}
        <div style={{ flex: 1, minHeight: 0, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', zIndex: 2 }}>
          <motion.div style={{
            x: xSpring,
            display: 'flex', gap: GAP,
            paddingLeft: 40, paddingRight: 160,
            alignItems: 'center',
          }}>
            {MODULES.map((m, i) => (
              <ModuleCard key={m.num} index={i} active={active} m={m} spec={{ ...CARD_SPECS[i], h: cardH }} split={isSplit} />
            ))}
          </motion.div>
        </div>

        {/* ── BOTTOM — compact: progress + Built for real world + features in one row ── */}
        <div style={{
          maxWidth: 1400, margin: '0 auto', width: '100%',
          padding: '8px clamp(32px,4vw,56px) 16px',
          position: 'relative', zIndex: 3, flexShrink: 0,
          display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto',
          gap: 'clamp(20px,3vw,40px)', alignItems: 'center',
        }} className="r-hs-foot">

          {/* "Built for the real world." — always visible (no fade trigger issues) */}
          <h3 style={{
            fontFamily: FD, fontWeight: 800, fontSize: 'clamp(18px,1.8vw,24px)',
            color: INK, letterSpacing: '-0.03em', lineHeight: 1.1, margin: 0,
            whiteSpace: 'nowrap',
          }}>
            Built for the <span style={{ color: ACCENT }}>real world.</span>
          </h3>

          <div />

          {/* progress + nav */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10,
              fontFamily: FM, fontSize: 10, letterSpacing: '.2em', color: MUTE,
              minWidth: 180,
            }}>
              <span style={{ color: INK, fontWeight: 700 }}>0{active + 1}</span>
              <div style={{ flex: 1, height: 1, background: HAIR_2, position: 'relative', overflow: 'hidden' }}>
                <motion.div style={{ position: 'absolute', inset: 0, background: ACCENT, width: progressW }} />
              </div>
              <span>/ 0{MODULES.length}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} style={{
                width: 32, height: 32, borderRadius: '50%',
                background: BG, border: `1px solid ${HAIR_2}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: active === 0 ? 'not-allowed' : 'pointer',
                opacity: active === 0 ? 0.35 : 1, color: INK,
              }}>
                <ArrowLeft size={12} />
              </button>
              <button onClick={() => goTo(Math.min(MODULES.length - 1, active + 1))} disabled={active === MODULES.length - 1} style={{
                width: 32, height: 32, borderRadius: '50%',
                background: INK, border: 'none', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: active === MODULES.length - 1 ? 'not-allowed' : 'pointer',
                opacity: active === MODULES.length - 1 ? 0.35 : 1,
              }}>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── CHALLENGE ACCORDION (Yellow Slice "Design for ROI" layout) ── */

const CHALLENGE_ITEMS = [
  { k: '01', t: 'EVERYTHING ON PAPER',      b: 'Inspectors used clipboards. The data never made it back to managers in time. It existed — it just sat on the floor.',                          img: '/Challenge-01-Paper.webp', label: 'Paper inspection',     caption: 'Clipboard era · pre-RAMS' },
  { k: '02', t: 'ISSUES NEVER CLOSED',      b: 'Issues got reported but rarely closed properly. Even fixed problems still looked open in the system.',                                          img: '/Challenge-02-Lifecycle.webp', label: 'Issue tracking gap',   caption: 'No proper closure'        },
  { k: '03', t: "MANAGERS COULDN'T SEE",    b: "Managers only saw weekly summaries — never what was happening right now. They couldn't tell which sites needed help.",                          img: '/Challenge-03-Blind.webp', label: 'Manager desk view',    caption: 'Stale summaries'          },
  { k: '04', t: 'WRONG TOOL FOR THE FLOOR', b: "The old tool was built for desktops. On a tablet, the buttons were tiny and it didn't work offline. The team stopped using it.",                img: '/Challenge-04-Wrong-Tool.webp', label: 'Field tool mismatch',  caption: 'Tablet abandoned'         },
]

function ChallengeAccordion() {
  const [open, setOpen] = useState(0)
  return (
    <section data-rail="02" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        {/* TOP HEADER */}
        <Eyebrow>02 / The Problem</Eyebrow>
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{
              fontFamily: FD, fontWeight: 800,
              fontSize: 'clamp(36px,5vw,68px)', color: INK,
              letterSpacing: '-0.04em', lineHeight: 1, margin: 0,
              textTransform: 'uppercase',
            }}>
            Warehouses were <span style={{ color: ACCENT }}>flying blind</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{
          fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)',
          letterSpacing: '.22em', textTransform: 'uppercase',
          color: INK_2, marginBottom: 28, fontWeight: 500,
        }}>
          Run on paper · Decided by guesses
        </motion.h3>

        {/* Two-column body */}
        <div style={{
          marginTop: 40, display: 'grid',
          gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)',
          gap: 'clamp(32px,5vw,72px)', alignItems: 'start',
        }} className="r-split">
          {/* LEFT — CTA + accordion */}
          <div>
            {/* description + CTA row */}
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{
                fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)',
                color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0,
                maxWidth: 540,
              }}>
                We visited four warehouses and talked to inspectors, safety managers,
                and operations teams. The same four problems kept coming up — until safety
                was impossible to measure or track.
              </motion.p>
            </div>

            {/* Personas */}
            <motion.div {...fade(0.2)} style={{
              display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32,
            }}>
              {['Warehouse Inspectors', 'Safety Managers', 'Operations Teams'].map(p => (
                <span key={p} style={{
                  fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                  textTransform: 'uppercase', color: ACCENT, fontWeight: 600,
                  padding: '6px 12px', borderRadius: 100,
                  background: ACCENT_SOFT, border: `1px solid ${ACCENT_SOFT}`,
                }}>
                  {p}
                </span>
              ))}
            </motion.div>

            {/* Accordion list */}
            <div>
              {CHALLENGE_ITEMS.map((item, i) => {
                const isOpen = open === i
                return (
                  <motion.div
                    key={item.k}
                    {...fade(0.04 * i)}
                    style={{
                      borderTop: `1px solid ${HAIR_2}`,
                      borderBottom: i === CHALLENGE_ITEMS.length - 1 ? `1px solid ${HAIR_2}` : 'none',
                    }}
                  >
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      style={{
                        width: '100%', background: 'transparent', border: 'none', cursor: 'pointer',
                        padding: '20px 4px', textAlign: 'left',
                        display: 'grid', gridTemplateColumns: '40px minmax(0,1fr) 28px',
                        alignItems: 'center', gap: 14,
                      }}
                    >
                      <span style={{ fontFamily: FM, fontSize: 12, color: ACCENT, fontWeight: 700, letterSpacing: '.08em' }}>
                        {item.k}.
                      </span>
                      <span style={{
                        fontFamily: FD, fontWeight: 700, fontSize: 'clamp(14px,1.4vw,18px)',
                        color: INK, letterSpacing: '-0.01em',
                      }}>
                        {item.t}
                      </span>
                      <span
                        style={{
                          width: 28, height: 28, borderRadius: '50%',
                          background: isOpen ? ACCENT : 'transparent',
                          border: `1px solid ${isOpen ? ACCENT : HAIR_2}`,
                          color: isOpen ? '#fff' : INK,
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'background 0.3s, border-color 0.3s',
                        }}>
                        {isOpen ? <Minus size={14} strokeWidth={2.5} /> : <Plus size={14} strokeWidth={2.5} />}
                      </span>
                    </button>

                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.4, ease }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 4px 22px 54px' }}>
                        <p style={{
                          fontFamily: FB, fontSize: 14, color: BODY,
                          lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 460,
                        }}>
                          {item.b}
                        </p>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* RIGHT — visual changes with active accordion */}
          <div style={{ position: 'sticky', top: 100 }} className="r-ch-visual">
            <AnimatePresence mode="wait">
              <motion.div
                key={`ch-${open}`}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -12 }}
                transition={{ duration: 0.5, ease }}
              >
                {open >= 0 && CHALLENGE_ITEMS[open].img ? (
                  <div style={{
                    width: '100%', borderRadius: 18, overflow: 'hidden',
                    background: SURFACE_2, border: `1px solid ${HAIR}`,
                    aspectRatio: '4/5',
                  }}>
                    <img
                      src={CHALLENGE_ITEMS[open].img}
                      alt={CHALLENGE_ITEMS[open].label}
                      style={{
                        width: '100%', height: '100%',
                        objectFit: 'cover', objectPosition: 'center center',
                        display: 'block',
                        transform: 'translate3d(0,0,0)',
                        backfaceVisibility: 'hidden',
                      }}
                    />
                  </div>
                ) : (
                  <Frame
                    ratio="4/5"
                    label={open >= 0 ? CHALLENGE_ITEMS[open].label : 'Field reality'}
                    caption={open >= 0 ? CHALLENGE_ITEMS[open].caption : 'Inspector on warehouse floor'}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── PAGE ────────────────────────────────────────────────── */

export function RamsCaseStudy({ onBack }: { onBack: () => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProg } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(heroProg, [0, 1], [0, -60])
  const heroOpacity = useTransform(heroProg, [0, 0.9], [1, 0])

  return (
    <div style={{ background: BG, color: INK, fontFamily: FB, minHeight: '100vh' }}>
      <ScrollProgress />
      <SectionRail />

      {/* STICKY NAV */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(255,255,255,0.78)',
        backdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: `1px solid ${HAIR}`,
      }}>
        <div style={{
          maxWidth: MAX_W, margin: '0 auto', padding: '18px 32px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <button onClick={onBack} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: 'transparent', border: 'none', color: INK,
            fontFamily: FB, fontSize: 13, fontWeight: 500, cursor: 'pointer', padding: 0,
          }}>
            <ArrowLeft size={15} /> Index
          </button>
          <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE }}>
            <span style={{ color: INK }}>RAMS</span> · Case · 2024
          </div>
        </div>
      </header>

      {/* 01 · HERO */}
      <motion.section ref={heroRef} style={{
        padding: 'clamp(80px,11vw,140px) 32px clamp(60px,8vw,100px)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden style={{
          position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none',
          backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity, maxWidth: MAX_W, margin: '0 auto', position: 'relative' }}>
          <motion.div {...fade()} style={{
            display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32,
            fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, flexWrap: 'wrap',
          }}>
            <span style={{ color: ACCENT }}>● Case 01</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Enterprise SaaS</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Warehouse Safety</span>
          </motion.div>

          {/* Mask-reveal title */}
          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease }}
              style={{
                fontFamily: FD, fontWeight: 700,
                fontSize: 'clamp(44px,7.5vw,108px)',
                color: INK, letterSpacing: '-0.045em',
                lineHeight: 0.96, margin: 0, maxWidth: 1100,
              }}>
              One simple <span style={{ color: ACCENT }}>safety</span> <span style={{ color: BODY, fontWeight: 400, fontStyle: 'italic' }}>system</span> for the <span style={{ color: ACCENT }}>warehouse floor</span>.
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{
            fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)',
            color: BODY, lineHeight: 1.6, fontWeight: 300,
            maxWidth: 680, margin: '0 0 56px',
          }}>
            RAMS — Rack Asset Management System. We replaced paper checklists and
            spreadsheets with one connected app that updates in real time.
          </motion.p>

          <motion.div {...fade(0.24)} style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
            gap: 'clamp(20px,3vw,40px)',
            paddingTop: 32, borderTop: `1px solid ${HAIR_2}`,
          }}>
            {[
              ['Role', 'Lead Product Designer'],
              ['Duration', '14 months · 2023–24'],
              ['Industry', 'Warehousing'],
              ['Platform', 'Tablet · Desktop'],
              ['Team', '1 PD · 2 PMs · 6 Eng'],
              ['Deliverables', '400+ Screens · DS'],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, marginBottom: 8 }}>{k}</div>
                <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em', lineHeight: 1.35 }}>{v}</div>
              </div>
            ))}
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}
          style={{
            position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE,
          }}>
          <span>Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Marquee between hero and showcase */}
      <MarqueeStrip />

      {/* ── HORIZONTAL PRODUCT SHOWCASE (hero of the case study) ── */}
      <HorizontalShowcase />

      {/* 02 · SNAPSHOT */}
      <section data-rail="03" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>Project Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>

          <div style={{
            marginTop: 64,
            display: 'grid', gridTemplateColumns: 'repeat(2,1fr)',
            gap: 16,
          }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'Safety lived on paper. Managers had to guess what was happening.',  tag: 'S1' },
              { k: 'Solution', v: 'One inspection system that powers every screen and module.',         tag: 'S2' },
              { k: 'Approach', v: 'Watch the team work. Design one system. Ship to the floor first.',   tag: 'S3' },
              { k: 'Outcome',  v: '100% of the field uses it. Audit prep is 60% faster.',               tag: 'S4' },
            ].map((c, i) => (
              <motion.div
                key={c.k}
                {...fade(i * 0.04)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease }}
                style={{
                  position: 'relative',
                  padding: 'clamp(24px,2.6vw,32px)',
                  background: BG,
                  border: `1px solid ${HAIR_2}`,
                  borderRadius: 18,
                  minHeight: 220,
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  overflow: 'hidden',
                  cursor: 'default',
                }}>
                {/* subtle dot grid bottom-right */}
                <div aria-hidden style={{
                  position: 'absolute', right: 14, bottom: 14,
                  width: 72, height: 56,
                  backgroundImage: `radial-gradient(${HAIR_2} 1px, transparent 1px)`,
                  backgroundSize: '10px 10px',
                  opacity: 0.55, pointerEvents: 'none',
                }} />

                <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600 }}>
                    {c.k}
                  </div>
                  <div style={{
                    fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                    color: ACCENT, fontWeight: 700,
                    padding: '4px 8px', borderRadius: 6,
                    background: ACCENT_SOFT,
                  }}>
                    {c.tag}
                  </div>
                </div>

                <p style={{
                  position: 'relative',
                  fontFamily: FD, fontWeight: 600,
                  fontSize: 'clamp(16px,1.5vw,20px)',
                  color: INK, letterSpacing: '-0.02em', lineHeight: 1.35,
                  margin: 0,
                }}>
                  {c.v}
                </p>

                {/* bottom accent bar */}
                <div aria-hidden style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0, height: 2,
                  background: ACCENT, opacity: 0.6,
                }} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 · CHALLENGE (Yellow Slice DESIGN FOR ROI layout) */}
      <ChallengeAccordion />


      {/* 04 · RESEARCH INSIGHTS */}
      <section data-rail="03" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>03 / Research & Discovery</Eyebrow>
          <H2><span style={{ color: ACCENT }}>Three things</span> we learned that shaped everything.</H2>
          <Lede>From visits to 4 sites, talks with 11 inspectors, and 3 failed past tools.</Lede>

          {/* Process evidence panel */}
          <div style={{
            marginTop: 56, display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
            gap: 'clamp(24px,3vw,48px)', alignItems: 'stretch',
          }} className="r-research-evidence">
            {/* Left — anchoring research quote (artifact card) */}
            <motion.div {...fade()} style={{
              position: 'relative', aspectRatio: '4/3',
              background: BG, border: `1px solid ${HAIR_2}`,
              borderRadius: 18, overflow: 'hidden',
              padding: 'clamp(28px,3vw,40px)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}>
              {/* Decorative oversized quote mark */}
              <div aria-hidden style={{
                position: 'absolute', top: -20, left: 'clamp(16px,2vw,24px)',
                fontFamily: FD, fontWeight: 800,
                fontSize: 'clamp(140px,16vw,220px)',
                color: ACCENT, opacity: 0.08, lineHeight: 1,
                pointerEvents: 'none', userSelect: 'none',
              }}>
                “
              </div>

              {/* Top label */}
              <div style={{
                fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                textTransform: 'uppercase', color: MUTE, fontWeight: 600,
                position: 'relative',
              }}>
                Voice from the floor
              </div>

              {/* The quote */}
              <blockquote style={{
                margin: 0, padding: 0, position: 'relative',
                fontFamily: FD, fontWeight: 600,
                fontSize: 'clamp(18px,2vw,26px)',
                lineHeight: 1.35, letterSpacing: '-0.02em',
                color: INK,
              }}>
                We had a system. It just lived on paper in a drawer. By the time a manager saw an issue, the rack was already fixed — or worse, forgotten.
              </blockquote>

              {/* Attribution */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: ACCENT, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: FD, fontWeight: 700, fontSize: 14,
                }}>
                  RP
                </div>
                <div>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK }}>
                    Ravi P.
                  </div>
                  <div style={{
                    fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                    textTransform: 'uppercase', color: MUTE, fontWeight: 600,
                  }}>
                    Safety Inspector · Pune site
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right — quantitative findings (charts) */}
            <motion.div {...fade(0.08)} style={{
              padding: 'clamp(20px,2.2vw,28px)',
              background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18,
              display: 'flex', flexDirection: 'column', gap: 20,
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{
                  fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                  textTransform: 'uppercase', color: MUTE, fontWeight: 600,
                }}>
                  Quantitative findings
                </div>
                <div style={{
                  fontFamily: FM, fontSize: 9, letterSpacing: '.18em',
                  textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
                  padding: '3px 10px', background: ACCENT_SOFT, borderRadius: 100,
                }}>
                  n = 112 surveys · 240 records
                </div>
              </div>

              {/* CHART 1 — Form abandonment by field position */}
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK, letterSpacing: '-0.01em' }}>
                    Form drop-off by field position
                  </div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: '#ef4444', fontWeight: 700 }}>
                    Urgency 68%
                  </div>
                </div>
                <div style={{ height: 110 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { f: 'F1', pct: 2  },
                      { f: 'F2', pct: 8  },
                      { f: 'F3', pct: 15 },
                      { f: 'F4', pct: 28 },
                      { f: 'F5', pct: 45 },
                      { f: 'F6', pct: 68 },
                    ]} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
                      <XAxis dataKey="f" tickLine={false} axisLine={false} tick={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, fill: MUTE }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, fill: MUTE }} tickFormatter={v => `${v}%`} />
                      <Tooltip cursor={{ fill: 'rgba(0,0,0,0.04)' }} contentStyle={{ fontFamily: 'Inter', fontSize: 11, border: `1px solid ${HAIR_2}`, borderRadius: 6 }} />
                      <Bar dataKey="pct" radius={[4,4,0,0]}>
                        {[2,8,15,28,45,68].map((v, i) => (
                          <Cell key={i} fill={v >= 60 ? '#ef4444' : v >= 30 ? '#f59e0b' : ACCENT} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ fontFamily: FB, fontSize: 11, color: MUTE, lineHeight: 1.5, fontWeight: 300, marginTop: 6 }}>
                  Users abandoned the form at Field 6 — <span style={{ color: INK, fontWeight: 500 }}>urgency never got set</span>.
                </div>
              </div>

              {/* CHART 2 — Report lag distribution */}
              <div>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK, letterSpacing: '-0.01em' }}>
                    How late issues reached managers
                  </div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>
                    Avg 3.2 days
                  </div>
                </div>
                <div style={{ height: 90 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { r: 'Same day', pct: 8  },
                      { r: '1-2 d',    pct: 24 },
                      { r: '3-4 d',    pct: 42 },
                      { r: '5-7 d',    pct: 18 },
                      { r: '7+ d',     pct: 8  },
                    ]} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
                      <XAxis dataKey="r" tickLine={false} axisLine={false} tick={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, fill: MUTE }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontFamily: 'Geist Mono, monospace', fontSize: 9, fill: MUTE }} tickFormatter={v => `${v}%`} />
                      <Tooltip cursor={{ fill: 'rgba(0,0,0,0.04)' }} contentStyle={{ fontFamily: 'Inter', fontSize: 11, border: `1px solid ${HAIR_2}`, borderRadius: 6 }} />
                      <Bar dataKey="pct" fill={ACCENT} radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Mini stats strip */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8,
                paddingTop: 12, borderTop: `1px solid ${HAIR}`,
              }}>
                {[
                  { n: '112', l: 'Survey responses' },
                  { n: '240', l: 'Records audited'  },
                  { n: '41%', l: 'Urgency not set' },
                ].map(s => (
                  <div key={s.l}>
                    <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 20, color: INK, letterSpacing: '-0.03em', lineHeight: 1 }}>{s.n}</div>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, fontWeight: 600, marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 20 }}>
            {[
              { tag: 'Adoption', t: 'Inspectors don\'t trust new tools.', b: 'Three past tools failed because they were built for offices, not warehouses. We had to earn the team\'s trust.' },
              { tag: 'Schema',   t: 'Inspection is the heart of everything.', b: 'Every safety task starts with an inspection. Build it once and the rest follows — same form, same urgency, same status.' },
              { tag: 'Surfaces', t: 'Two places, two designs.', b: 'Tablet for the floor — big buttons, easy to read. Desktop for the office — more detail, charts, exports.' },
            ].map((insight, i) => (
              <motion.div key={insight.tag} {...fade(i * 0.06)} style={{
                padding: 28, background: BG, border: `1px solid ${HAIR}`, borderRadius: 18, height: '100%',
              }}>
                <div style={{ display: 'inline-block', padding: '4px 10px', background: ACCENT_SOFT, borderRadius: 100, fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: ACCENT, marginBottom: 18 }}>
                  {insight.tag}
                </div>
                <h3 style={{ fontFamily: FD, fontWeight: 700, fontSize: 19, color: INK, letterSpacing: '-0.02em', lineHeight: 1.25, marginBottom: 10 }}>
                  {insight.t}
                </h3>
                <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0 }}>
                  {insight.b}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 04 · COMPETITIVE ANALYSIS */}
      <section data-rail="04" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>04 / Competitive Analysis</Eyebrow>
          <H2>How RAMS compares to the <span style={{ color: ACCENT }}>market.</span></H2>
          <Lede>Benchmark of 4 products across 14 capabilities. Competitor marks reflect publicly-available marketing claims; RAMS marks reflect stated product scope. Illustrative — not an independently audited score.</Lede>

          {/* ── 4.1 CAPABILITY MATRIX ───────────────────────── */}
          <div style={{ marginTop: 56 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 12,
              fontFamily: FM, fontSize: 10, letterSpacing: '.26em',
              textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 20,
            }}>
              <span style={{ display: 'inline-block', width: 24, height: 1, background: ACCENT }} />
              01 · Capability matrix
            </div>

            <div style={{
              borderRadius: 16, overflow: 'hidden',
              border: `1px solid ${HAIR_2}`, background: BG,
            }}>
              {/* Header row */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'minmax(220px, 2fr) repeat(4, minmax(0, 1fr))',
                background: SURFACE_2, borderBottom: `1px solid ${HAIR_2}`,
              }}>
                <div style={{
                  padding: '14px 18px', fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                  textTransform: 'uppercase', color: MUTE, fontWeight: 700,
                }}>Capability</div>
                {[
                  { k: 'RAMS',     logo: '',                      accent: true },
                  { k: 'Dexory',   logo: '/logo-dexory.png',      accent: false },
                  { k: 'Verity',   logo: '/logo-verity.png',      accent: false },
                  { k: 'Damotech', logo: '/logo-damotech.png',    accent: false },
                ].map(c => (
                  <div key={c.k} style={{
                    padding: '14px 10px',
                    textAlign: 'center',
                    borderLeft: `1px solid ${HAIR}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    minHeight: 56,
                  }}>
                    {c.logo ? (
                      <div style={{
                        width: 120, height: 28,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <img
                          src={c.logo}
                          alt={c.k}
                          title={c.k}
                          style={{
                            maxWidth: '100%', maxHeight: '100%',
                            width: 'auto', height: 'auto',
                            objectFit: 'contain', display: 'block',
                            mixBlendMode: 'multiply',
                          }}
                        />
                      </div>
                    ) : (
                      <span style={{
                        fontFamily: FD, fontWeight: 700, fontSize: 13,
                        color: c.accent ? ACCENT : INK, letterSpacing: '-0.01em',
                      }}>{c.k}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Data rows */}
              {[
                ['Warehouse Intelligence',        'Y', 'Y', 'Y', 'Y'],
                ['Digital Twin',                  'Y', 'Y', 'N', 'P'],
                ['Rack Asset Management',         'Y', 'P', 'P', 'Y'],
                ['Inspection Management',         'Y', 'P', 'N', 'Y'],
                ['Structural Integrity Testing',  'Y', 'N', 'N', 'P'],
                ['Damage & Defect Tracking',      'Y', 'Y', 'P', 'Y'],
                ['Issue & Risk Management',       'Y', 'Y', 'P', 'Y'],
                ['Compliance Management',         'Y', 'Y', 'N', 'Y'],
                ['Maintenance Management',        'Y', 'P', 'N', 'Y'],
                ['BOQ & Inventory',               'Y', 'P', 'Y', 'P'],
                ['Reporting & Analytics',         'Y', 'Y', 'Y', 'Y'],
                ['AI & Automation',               'Y', 'Y', 'Y', 'P'],
                ['Multi-site Management',         'Y', 'Y', 'Y', 'Y'],
                ['ERP / WMS Integration',         'Y', 'Y', 'Y', 'P'],
              ].map((row, ri) => (
                <div key={ri} style={{
                  display: 'grid', gridTemplateColumns: 'minmax(220px, 2fr) repeat(4, minmax(0, 1fr))',
                  borderBottom: ri === 13 ? 'none' : `1px solid ${HAIR}`,
                }}>
                  <div style={{
                    padding: '12px 18px', fontFamily: FD, fontWeight: 600, fontSize: 13,
                    color: INK, letterSpacing: '-0.01em',
                  }}>{row[0]}</div>
                  {(row.slice(1) as string[]).map((v, ci) => {
                    const bg = v === 'Y' ? '#dcfce7' : v === 'P' ? '#fef3c7' : v === 'N' ? '#fee2e2' : BG
                    const fg = v === 'Y' ? '#15803d' : v === 'P' ? '#a16207' : v === 'N' ? '#b91c1c' : MUTE
                    const Icon = v === 'Y' ? Check : v === 'P' ? Minus : v === 'N' ? X : null
                    return (
                      <div key={ci} style={{
                        padding: '12px 10px',
                        borderLeft: `1px solid ${HAIR}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <div style={{
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          width: 28, height: 28, borderRadius: 8,
                          background: bg, color: fg,
                        }}>
                          {Icon ? <Icon size={16} strokeWidth={2.6} /> : <span style={{ fontFamily: FM, fontSize: 12, fontWeight: 700 }}>—</span>}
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
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fef3c7', color: '#a16207' }}><Minus size={12} strokeWidth={2.8} /></span> Partial</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fee2e2', color: '#b91c1c' }}><X size={12} strokeWidth={2.8} /></span> Not publicly verified</span>
            </div>
          </div>

        </div>
      </section>

      {/* 05 · PERSONAS */}
      <section data-rail="06" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / User Personas</Eyebrow>
          <H2>Two users. <span style={{ color: ACCENT }}>One system.</span></H2>
          <Lede>Everything downstream was decided by who had to use it. Both archetypes were shadowed on-site, not imagined from a brief.</Lede>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 20 }} className="r-personas">
            {[
              {
                name: 'Ravi',
                role: 'Safety Inspector',
                avatarBg: ACCENT,
                avatarFg: '#fff',
                initials: 'RP',
                tagline: 'On the floor, 8 hrs/day. Gloves, dust, intermittent WiFi.',
                age: 34, exp: '9 yrs', site: 'Pune',
                goals: [
                  'Log an issue in under 20 seconds',
                  'Not forget urgency in the heat of the moment',
                  'Leave on time — close the shift before 6 PM',
                ],
                frustrations: [
                  'Carrying a clipboard that nobody else reads',
                  'Retyping notes on a desktop after shift',
                  'Pages that reload and lose his inputs',
                ],
                quote: 'If I have to open a laptop to close an issue, it just doesn\'t happen.',
                stack: 'Android · Tablet · Offline-heavy',
              },
              {
                name: 'Priya',
                role: 'Safety Manager',
                avatarBg: INK,
                avatarFg: '#fff',
                initials: 'PS',
                tagline: 'Desk-bound. Watches 4 sites. Signs the compliance report.',
                age: 41, exp: '14 yrs', site: 'Head Office · Mumbai',
                goals: [
                  'Spot an unsafe site before the auditor does',
                  'Prove compliance with one export',
                  'Stop chasing inspectors over WhatsApp',
                ],
                frustrations: [
                  'Weekly summaries that arrive 4 days late',
                  'No cross-site view of urgency',
                  'Spreadsheets that lie about what\'s closed',
                ],
                quote: 'I used to find out about an urgent issue three days late. I can\'t make decisions that way.',
                stack: 'Desktop · Chrome · Always online',
              },
            ].map((p: any, i) => (
              <motion.div key={p.name} {...fade(i * 0.08)} style={{
                position: 'relative', padding: 32, borderRadius: 20,
                background: BG, border: `1px solid ${HAIR_2}`,
                boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
                display: 'flex', flexDirection: 'column', gap: 24,
              }}>
                {/* Header: avatar + name + role */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  {p.photoSrc ? (
                    <div style={{
                      width: 64, height: 64, borderRadius: '50%',
                      overflow: 'hidden', flexShrink: 0,
                      border: `2px solid ${HAIR_2}`,
                    }}>
                      <img
                        src={p.photoSrc}
                        alt={`${p.name} · ${p.role}`}
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                      />
                    </div>
                  ) : (
                    <div style={{
                      width: 64, height: 64, borderRadius: '50%',
                      background: p.avatarBg, color: p.avatarFg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: FD, fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em',
                      flexShrink: 0,
                    }}>
                      {p.initials}
                    </div>
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.025em', lineHeight: 1.1 }}>{p.name}</div>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginTop: 4 }}>{p.role}</div>
                  </div>
                </div>

                {/* Tagline */}
                <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.55, fontWeight: 300, margin: 0 }}>{p.tagline}</p>

                {/* Micro-stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, padding: '12px 0', borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}` }}>
                  {[['Age', p.age], ['Exp', p.exp], ['Site', p.site]].map(([k, v]) => (
                    <div key={String(k)}>
                      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>{k}</div>
                      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK, marginTop: 2 }}>{v}</div>
                    </div>
                  ))}
                </div>

                {/* Goals + Frustrations two-col */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div>
                    <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 10 }}>Goals</div>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {p.goals.map(g => (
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
                      {p.frustrations.map(f => (
                        <li key={f} style={{ fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.5, fontWeight: 300, paddingLeft: 14, position: 'relative' }}>
                          <span style={{ position: 'absolute', left: 0, top: 8, width: 6, height: 1.5, background: MUTE }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Pull quote */}
                <div style={{ marginTop: 'auto', paddingTop: 20, borderTop: `1px dashed ${HAIR_2}` }}>
                  <p style={{ margin: 0, fontFamily: FD, fontWeight: 500, fontSize: 15, lineHeight: 1.45, color: INK, letterSpacing: '-0.015em' }}>
                    “{p.quote}”
                  </p>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 600, marginTop: 10 }}>
                    {p.stack}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · CUSTOMER JOURNEY MAP — AIDAL template */}
      <section data-rail="07" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / Customer Journey Mapping</Eyebrow>
          <H2>The <span style={{ color: ACCENT }}>safety manager's</span> path to RAMS.</H2>
          <Lede>Zooming out from a single shift — how a warehouse-operations lead moves from first hearing about us to recommending us. Mapped from pilot-customer conversations across 4 sites.</Lede>

          <motion.div {...fade(0.1)} style={{
            marginTop: 48, borderRadius: 20, overflow: 'hidden',
            background: BG, border: `1px solid ${HAIR_2}`,
            boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
          }}>
            <img
              src="/customer-journey.png"
              alt="RAMS Customer Journey Map — Safety Manager's path across Awareness, Consideration, Decision, Service and Loyalty stages"
              loading="lazy"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </motion.div>
        </div>
      </section>

      {/* 10b · FEATURE BOARD — visual bridge between Solution and IA */}
      <section data-rail="08" style={{ padding: 'clamp(60px,8vw,120px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Feature Card Sorting</Eyebrow>
          <H2>Every capability on <span style={{ color: ACCENT }}>one wall.</span></H2>
          <Lede>The full feature inventory — grouped by app, prioritised by shift value. This is the map behind the IA that follows.</Lede>

          <div style={{
            marginTop: 48, display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)', gap: 20,
          }} className="r-feature-boards">
            {[
              { src: '/feature-board.png',   alt: 'RAMS Safety Inspection Feature Board — inspection flow' },
              { src: '/feature-board-2.png', alt: 'RAMS Safety Features Board — manager + admin features' },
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
              .r-feature-boards { grid-template-columns: 1fr !important; }
            }
          `}</style>
        </div>
      </section>

      {/* 11 · INFORMATION ARCHITECTURE */}
      <section data-rail="09" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Information Architecture</Eyebrow>
          <H2>400+ screens, <span style={{ color: ACCENT }}>one spine.</span></H2>
          <Lede>How the information architecture nests. Every screen belongs to one app, one module, one task.</Lede>

          {/* IA mapping wall — full-width, cropped to height */}
          <motion.div {...fade(0.08)} style={{
            marginTop: 48, width: '100%',
            height: 'clamp(320px, 38vw, 540px)',
            borderRadius: 16, overflow: 'hidden',
            background: BG, border: `1px solid ${HAIR_2}`,
            boxShadow: '0 12px 32px rgba(10,10,10,0.05)',
          }}>
            <img
              src="/ia-mapping-wall.png"
              alt="RAMS IA Mapping Wall — whiteboard view of the information architecture across all 3 apps"
              loading="lazy"
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center',
                display: 'block',
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* 12 · WORKFLOW */}
      <section data-rail="10" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>10 / User Flows & Workflow</Eyebrow>
          <H2>From the floor to the report in <span style={{ color: ACCENT }}>five steps.</span></H2>

          <div style={{ marginTop: 72, position: 'relative' }}>
            {/* SVG connector line */}
            <svg
              aria-hidden
              style={{ position: 'absolute', top: 36, left: 0, right: 0, width: '100%', height: 2 }}
              preserveAspectRatio="none" viewBox="0 0 100 1">
              <motion.line
                x1={4} y1={0.5} x2={96} y2={0.5}
                stroke={ACCENT} strokeWidth={0.4} strokeDasharray="2 1"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.6, ease }}
              />
            </svg>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16 }} className="r-flow">
              {[
                ['Inspection',        'Scan the asset. Run the checklist on the tablet.'],
                ['Observation',       'Log findings with urgency, photo, and location.'],
                ['Testing',           'Trigger integrity tests. Record results and media.'],
                ['Action Assignment', 'Create a Call-to-Action, assign to a team, set due date.'],
                ['Reporting',         'Close with proof. Export compliance report in one click.'],
              ].map(([t, b], i) => (
                <motion.div key={t} {...fade(i * 0.08)} style={{ position: 'relative', paddingTop: 56 }}>
                  <div style={{
                    position: 'absolute', top: 24, left: 0,
                    width: 24, height: 24, borderRadius: '50%',
                    background: BG, border: `2px solid ${ACCENT}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: FM, fontSize: 10, color: ACCENT, fontWeight: 600,
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 17, color: INK, letterSpacing: '-0.015em', marginBottom: 6 }}>{t}</div>
                  <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300, margin: 0 }}>{b}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 08 · WIREFRAMES & PROCESS */}
      <section data-rail="11" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>11 / Wireframing & Low-fidelity</Eyebrow>
          <H2>From whiteboard sketch to <span style={{ color: ACCENT }}>shipping screen.</span></H2>
          <Lede>Sketches came first; pixels came second. The information hierarchy was locked on paper with 2 inspectors — nothing moved from the first sketch to the shipping screen, 19 days later.</Lede>

          <div style={{ marginTop: 56 }}>
            <BeforeAfterCarousel
              pairs={[
                {
                  beforeSrc: '/wireframe-sketch.png',
                  afterSrc:  '/wireframe-after.png',
                  caption: '01 · Manager Dashboard — sketch locked the hierarchy; pixels followed 19 days later.',
                },
                {
                  beforeSrc: '/wf-01-sketch.png',
                  afterSrc:  '/wf-02-shipped.png',
                  caption: '02 · Rack Health Analytics — pencil draft to the shipped 3D warehouse view.',
                },
                {
                  beforeSrc: '/wf-03-sketch.png',
                  afterSrc:  '/wf-03-shipped.png',
                  caption: '03 · Observation Detail — notebook sketch to the shipped Call-to-Action record view.',
                },
                {
                  beforeSrc: '/wf-04-sketch.png',
                  afterSrc:  '/wf-04-shipped.png',
                  caption: '04 · Action Board — kanban sketch to the shipped Pallet Action Board.',
                },
                {
                  beforeSrc: '/wf-05-sketch.png',
                  afterSrc:  '/wf-05-shipped.png',
                  caption: '05 · MHE Safety Analytics — hand-drawn chart layout to the shipped speed-vs-time dashboards.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* 14 · DESIGN SYSTEM — HIDDEN */}
      {false && <section data-rail="12" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / Visual Design System</Eyebrow>
          <H2>The system <span style={{ color: ACCENT }}>behind the screens.</span></H2>
          <Lede>Six rules governed every pixel. One token set, one type scale, one component library — all built on those rules.</Lede>

          {/* ── PRINCIPLES (folded in) ───────────────────────── */}
          <div style={{
            marginTop: 48, display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: FM, fontSize: 10, letterSpacing: '.26em',
            textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
          }}>
            <span style={{ display: 'inline-block', width: 24, height: 1, background: ACCENT }} />
            Principles · the rules we followed
          </div>

          <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }} className="r-principles-grid">
            {[
              { Icon: Zap,            t: 'Fast over fancy',          b: 'Two taps to log an issue. Never three.',       stat: '≤ 2 taps' },
              { Icon: Tablet,         t: 'Tablet first, desk second', b: 'Build for the floor. Adapt for the desk.',    stat: '70 / 30' },
              { Icon: Hand,           t: 'Big buttons for gloves',    b: 'Tap targets always at least 56px.',           stat: '≥ 56 px' },
              { Icon: WifiOff,        t: 'Works offline',             b: 'Nothing breaks when the signal drops.',       stat: '100 %' },
              { Icon: AlertTriangle,  t: 'Pick urgency first',        b: 'Flag urgency the moment you log it.',         stat: 'Step 01' },
              { Icon: Languages,      t: 'One language everywhere',   b: 'Same words, same buttons, same look.',        stat: '1 DS' },
            ].map((p, i) => (
              <motion.div key={p.t} {...fade(i * 0.04)} style={{
                padding: 20, borderRadius: 14,
                background: BG, border: `1px solid ${HAIR_2}`,
                display: 'flex', flexDirection: 'column', gap: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: ACCENT_SOFT,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <p.Icon size={16} color={ACCENT} strokeWidth={2} />
                  </div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>
                    P0{i + 1}
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.015em', marginBottom: 4 }}>{p.t}</div>
                  <p style={{ margin: 0, fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.5, fontWeight: 300 }}>{p.b}</p>
                </div>
                <div style={{
                  paddingTop: 10, borderTop: `1px dashed ${HAIR_2}`,
                  fontFamily: FD, fontWeight: 800, fontSize: 14, color: INK, letterSpacing: '-0.01em',
                }}>
                  {p.stat}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Accessibility callout */}
          <motion.div {...fade(0.3)} style={{
            marginTop: 32, padding: 'clamp(20px,2.4vw,28px)',
            background: INK, color: '#fff', borderRadius: 18,
            display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 'clamp(20px,2.4vw,36px)',
            alignItems: 'center',
          }} className="r-a11y">
            <div>
              <div style={{
                fontFamily: FM, fontSize: 10, letterSpacing: '.28em', textTransform: 'uppercase',
                color: ACCENT, fontWeight: 700, marginBottom: 14,
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <span style={{ display: 'inline-block', width: 20, height: 1, background: ACCENT }} />
                Accessibility by design
              </div>
              <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(20px,2.2vw,26px)', color: '#fff', letterSpacing: '-0.025em', lineHeight: 1.25 }}>
                The constraints above weren't aesthetic. They were WCAG commitments disguised as product rules.
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
              {[
                { wcag: '2.5.5', label: 'Target size',   fact: '56 px min. tap targets — above WCAG AA (44 px)' },
                { wcag: '1.4.3', label: 'Contrast',      fact: '7.1 : 1 body text — meets AAA on every surface' },
                { wcag: '2.4.7', label: 'Focus',         fact: 'Keyboard-visible focus ring on every interactive' },
                { wcag: '1.3.1', label: 'Info & relations', fact: 'Semantic headings; urgency is a landmark region' },
                { wcag: '2.1.1', label: 'Keyboard',      fact: 'Every task completable without a mouse or scan' },
                { wcag: '—',     label: 'Offline',       fact: 'Connectivity treated as an accessibility concern' },
              ].map(a => (
                <div key={a.label} style={{
                  padding: '10px 12px',
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 8,
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                    <div style={{ fontFamily: FM, fontSize: 8, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>{a.wcag}</div>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 11, color: '#fff' }}>{a.label}</div>
                  </div>
                  <div style={{ fontFamily: FB, fontSize: 10.5, color: 'rgba(255,255,255,0.72)', lineHeight: 1.4, fontWeight: 300 }}>{a.fact}</div>
                </div>
              ))}
            </div>
            <style>{`
              @media (max-width: 1024px) { .r-a11y { grid-template-columns: 1fr !important; } }
              @media (max-width: 720px)  { .r-principles-grid { grid-template-columns: 1fr !important; } }
            `}</style>
          </motion.div>

          {/* ── Divider ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 56, marginBottom: 24, fontFamily: FM, fontSize: 10, letterSpacing: '.26em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>
            <span style={{ display: 'inline-block', width: 24, height: 1, background: ACCENT }} />
            Tokens, type, components
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 20 }} className="r-ds-grid">
            {/* COLOR TOKENS */}
            <motion.div {...fade()} style={{
              padding: 24, borderRadius: 18, background: BG, border: `1px solid ${HAIR_2}`,
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.015em' }}>Color tokens</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>18 tokens</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 8 }}>
                {[
                  { n: 'ink',     v: INK,       on: '#fff' },
                  { n: 'body',    v: BODY,      on: '#fff' },
                  { n: 'mute',    v: MUTE,      on: '#fff' },
                  { n: 'hair',    v: HAIR_2,    on: INK },
                  { n: 'surf-1',  v: SURFACE,   on: INK },
                  { n: 'surf-2',  v: SURFACE_2, on: INK },
                  { n: 'accent',  v: ACCENT,    on: '#fff' },
                  { n: 'amber',   v: '#fbbf24', on: INK  },
                  { n: 'sky',     v: '#60a5fa', on: INK  },
                  { n: 'emerald', v: '#34d399', on: INK  },
                  { n: 'pink',    v: '#f472b6', on: INK  },
                  { n: 'orange',  v: '#fb923c', on: INK  },
                ].map(c => (
                  <div key={c.n} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{ aspectRatio: '1/1', background: c.v, borderRadius: 8, border: `1px solid ${HAIR}` }} />
                    <div style={{ fontFamily: FM, fontSize: 8, letterSpacing: '.1em', color: MUTE, fontWeight: 600 }}>{c.n}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* TYPE SCALE */}
            <motion.div {...fade(0.05)} style={{
              padding: 24, borderRadius: 18, background: BG, border: `1px solid ${HAIR_2}`,
              display: 'flex', flexDirection: 'column', gap: 12,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.015em' }}>Type scale</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>3 families · 7 sizes</div>
              </div>
              {[
                { l: 'Display · 48', s: 32, w: 800, f: FD, sample: 'Floor-first' },
                { l: 'Heading · 24', s: 22, w: 700, f: FD, sample: 'Rack B04 · Bay 12' },
                { l: 'Body · 16',    s: 15, w: 400, f: FB, sample: 'Log the issue now. Sync when you reconnect.' },
                { l: 'Caption · 12', s: 11, w: 500, f: FB, sample: 'Last synced 00:00:12 ago' },
                { l: 'Mono · 11',    s: 11, w: 600, f: FM, sample: 'RACK-B04-BAY-12-URGENCY' },
              ].map(t => (
                <div key={t.l} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 12, alignItems: 'baseline', paddingBottom: 8, borderBottom: `1px solid ${HAIR}` }}>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>{t.l}</div>
                  <div style={{ fontFamily: t.f, fontSize: t.s, fontWeight: t.w as any, color: INK, lineHeight: 1.2, letterSpacing: t.f === FM ? '0' : '-0.015em', textTransform: t.f === FM ? 'uppercase' as const : 'none' as const }}>
                    {t.sample}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* COMPONENTS */}
            <motion.div {...fade(0.1)} style={{
              padding: 24, borderRadius: 18, background: BG, border: `1px solid ${HAIR_2}`,
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.015em' }}>Components</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>42 base · 118 variants</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Primary button */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button type="button" style={{ padding: '12px 22px', borderRadius: 100, background: INK, color: '#fff', border: 'none', fontFamily: FD, fontWeight: 600, fontSize: 13, cursor: 'default' }}>Button · Primary</button>
                  <button type="button" style={{ padding: '12px 22px', borderRadius: 100, background: BG, color: INK, border: `1px solid ${HAIR_2}`, fontFamily: FD, fontWeight: 600, fontSize: 13, cursor: 'default' }}>Secondary</button>
                </div>
                {/* Chips */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ padding: '5px 12px', background: '#ef4444', color: '#fff', borderRadius: 100, fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', fontWeight: 700 }}>Urgent</span>
                  <span style={{ padding: '5px 12px', background: '#f59e0b', color: INK, borderRadius: 100, fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', fontWeight: 700 }}>Review</span>
                  <span style={{ padding: '5px 12px', background: ACCENT_SOFT, color: ACCENT, borderRadius: 100, fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', fontWeight: 700 }}>OK</span>
                  <span style={{ padding: '5px 12px', background: SURFACE_2, color: MUTE, borderRadius: 100, fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', fontWeight: 700 }}>Draft</span>
                </div>
                {/* Input */}
                <div style={{ padding: '12px 14px', border: `1px solid ${HAIR_2}`, borderRadius: 10, background: BG, fontFamily: FB, fontSize: 14, color: MUTE }}>
                  Rack ID or scan QR…
                </div>
                {/* Card */}
                <div style={{ padding: 14, background: SURFACE_2, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: ACCENT, flexShrink: 0 }} />
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK }}>Rack B04 · Bay 12</div>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>Card · Default</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ICONS */}
            <motion.div {...fade(0.15)} style={{
              padding: 24, borderRadius: 18, background: BG, border: `1px solid ${HAIR_2}`,
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.015em' }}>Iconography</div>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>Lucide · 2px stroke</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>
                {[Zap, Tablet, Hand, WifiOff, AlertTriangle, Languages, Sun, Footprints, Signal, Moon, Plus, ArrowRight].map((Ic, i) => (
                  <div key={i} style={{ aspectRatio: '1/1', background: SURFACE_2, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Ic size={18} color={INK} strokeWidth={2} />
                  </div>
                ))}
              </div>
              <div style={{ paddingTop: 10, fontFamily: FB, fontSize: 12.5, color: BODY, lineHeight: 1.5, fontWeight: 300 }}>
                All icons ship at the same optical weight. Glove-friendly: never used alone — always paired with a label.
              </div>
            </motion.div>
          </div>

          <style>{`
            @media (max-width: 900px) { .r-ds-grid { grid-template-columns: 1fr !important; } }
          `}</style>
        </div>
      </section>}

      {/* 15 · IMPACT */}
      <section data-rail="13" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>13 / Impact & Outcomes</Eyebrow>
          <H2>What it <span style={{ color: ACCENT }}>changed.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
            {[
              {
                label: 'For the business',
                stats: [
                  { n: 60, s: '%', l: 'Less time spent on audit prep',  note: 'vs. pre-RAMS baseline · pilot site, Q3 2024' },
                  { n: 3,  s: '×', l: 'Faster reporting',               note: 'measured end-of-month report cycle' },
                ],
              },
              {
                label: 'For the product',
                stats: [
                  { n: 400, s: '+', l: 'Screens · 3 modules · 5 flows', note: 'shipped across v1.0 and v1.1' },
                  { n: 95,  s: '%', l: 'Of safety checks covered',      note: 'against client safety-checklist scope' },
                ],
              },
              {
                label: 'For the team',
                stats: [
                  { n: 100, s: '%', l: 'Of the field uses it — no one was forced', note: 'inspectors active on tablet, week 6 post-launch' },
                  { n: 80,  s: '%', l: 'More accurate inspections',                note: 'self-reported by safety managers · n=14' },
                ],
              },
            ].map((group, i) => (
              <motion.div key={group.label} {...fade(i * 0.08)} style={{
                padding: 32, background: SURFACE_2, borderRadius: 20,
              }}>
                <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, marginBottom: 32 }}>
                  {group.label}
                </div>
                {group.stats.map((s, j) => (
                  <div key={j} style={{ marginBottom: j === 0 ? 28 : 0 }}>
                    <div style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(40px,5vw,68px)', color: INK, letterSpacing: '-0.04em', lineHeight: 1, marginBottom: 8 }}>
                      <Counter to={s.n} suffix={s.s} />
                    </div>
                    <div style={{ fontFamily: FB, fontSize: 13, color: BODY, fontWeight: 300, lineHeight: 1.5 }}>
                      {s.l}
                    </div>
                    {s.note && (
                      <div style={{
                        fontFamily: FM, fontSize: 10, letterSpacing: '.08em',
                        color: FAINT, fontWeight: 400, lineHeight: 1.5,
                        marginTop: 8, fontStyle: 'italic',
                      }}>
                        {s.note}
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Footer note */}
          <motion.div {...fade(0.3)} style={{
            marginTop: 32, paddingTop: 20, borderTop: `1px solid ${HAIR}`,
            fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 500,
          }}>
            ↳ Numbers from client pilot study · Q3 2024 · n=14 active inspectors across 4 sites
          </motion.div>
        </div>
      </section>

      {/* 09b · CLIENT TESTIMONIAL */}
      <section style={{ padding: 'clamp(80px,10vw,140px) 32px', background: INK, color: '#fff' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', position: 'relative' }}>
          {/* Oversized quote watermark */}
          <div aria-hidden style={{
            position: 'absolute', top: -60, left: -20,
            fontFamily: FD, fontWeight: 800,
            fontSize: 'clamp(180px,22vw,320px)',
            color: ACCENT, opacity: 0.18, lineHeight: 0.8,
            pointerEvents: 'none', userSelect: 'none',
          }}>
            “
          </div>

          <motion.div {...fade()} style={{
            fontFamily: FM, fontSize: 11, letterSpacing: '.28em',
            textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
            marginBottom: 28, position: 'relative',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <span style={{ display: 'inline-block', width: 28, height: 1, background: ACCENT }} />
            Voice from the client
          </motion.div>

          <motion.blockquote {...fade(0.08)} style={{
            margin: 0, padding: 0, position: 'relative',
            fontFamily: FD, fontWeight: 500,
            fontSize: 'clamp(24px,3.2vw,44px)',
            lineHeight: 1.25, letterSpacing: '-0.025em',
            color: '#fff',
          }}>
            Our audit prep used to take three days. With RAMS it takes two hours. The inspectors picked it up in a week — and they haven't asked for the clipboards back.
          </motion.blockquote>

          <motion.div {...fade(0.16)} style={{
            marginTop: 40, display: 'flex', alignItems: 'center', gap: 16,
            position: 'relative',
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: ACCENT, color: INK,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: FD, fontWeight: 800, fontSize: 17,
            }}>
              AK
            </div>
            <div>
              <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: '#fff' }}>
                Anil K.
              </div>
              <div style={{
                fontFamily: FM, fontSize: 11, letterSpacing: '.18em',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 600,
                marginTop: 2,
              }}>
                Head of Operations · Pilot client, 4 sites
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10 · BEFORE / AFTER */}
      <section data-rail="14" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>Before & After</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>actually changed</span> on the floor.</H2>

          <div style={{ marginTop: 56 }}>
            {/* Column headers */}
            <div style={{
              display: 'grid', gridTemplateColumns: '56px minmax(0,1fr) 64px minmax(0,1fr)',
              gap: 'clamp(16px,2vw,32px)', padding: '0 0 14px',
              borderBottom: `1px solid ${HAIR_2}`,
            }} className="r-ba-head">
              <span />
              <span style={{
                fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                textTransform: 'uppercase', color: MUTE, fontWeight: 600,
              }}>
                Before RAMS
              </span>
              <span />
              <span style={{
                fontFamily: FM, fontSize: 10, letterSpacing: '.24em',
                textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
              }}>
                After RAMS
              </span>
            </div>

            {/* Rows */}
            {[
              ['Paper checklists and spreadsheets',   'Digital checklists on every tablet'],
              ['No issue tracking or audit trail',    'Live issue tracking with full audit trail'],
              ['Managers blind to what was happening','One live dashboard across every site'],
              ['No standard way of working',          'Clear, repeatable workflows'],
            ].map(([before, after], i) => (
              <motion.div
                key={i}
                {...fade(i * 0.06)}
                style={{
                  display: 'grid', gridTemplateColumns: '56px minmax(0,1fr) 64px minmax(0,1fr)',
                  gap: 'clamp(16px,2vw,32px)', padding: 'clamp(20px,2vw,28px) 0',
                  borderBottom: `1px solid ${HAIR}`,
                  alignItems: 'center',
                }} className="r-ba-row">
                <span style={{
                  fontFamily: FM, fontSize: 12, color: ACCENT,
                  fontWeight: 700, letterSpacing: '.08em',
                }}>
                  0{i + 1}
                </span>
                <span style={{
                  fontFamily: FB, fontSize: 'clamp(14px,1.2vw,16px)',
                  color: MUTE, fontWeight: 300, lineHeight: 1.55,
                  textDecoration: 'line-through',
                  textDecorationColor: HAIR_2,
                  textDecorationThickness: '1px',
                }}>
                  {before}
                </span>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 36, height: 36, borderRadius: '50%',
                  background: ACCENT, color: '#fff',
                  boxShadow: '0 6px 18px rgba(99,102,241,0.28)',
                  flexShrink: 0,
                }}>
                  <ArrowRight size={14} strokeWidth={2.5} />
                </span>
                <span style={{
                  fontFamily: FD, fontSize: 'clamp(15px,1.3vw,18px)',
                  color: INK, fontWeight: 600, letterSpacing: '-0.015em',
                  lineHeight: 1.4,
                }}>
                  {after}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 · DECISIONS */}
      <section data-rail="14" style={{ padding: 'clamp(80px,10vw,140px) 32px' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>14 / Key Decisions & Learnings</Eyebrow>
          <H2>How I made the <span style={{ color: ACCENT }}>hard calls.</span></H2>

          <div style={{ marginTop: 56 }}>
            {[
              {
                id: 'D1',
                context: 'System design',
                decision: 'Build around inspections, not assets.',
                why: 'Every safety task starts with an inspection. Building there gave us one shared system for everything.',
                tradeoff: 'Module teams had less control, but everyone shared the same base.',
                result: 'Each new module shipped much faster than the one before.',
              },
              {
                id: 'D2',
                context: 'Where to design for',
                decision: 'Tablet for the floor. Desktop for the desk.',
                why: 'What you need on a tablet is very different from a desktop. One layout would have failed both.',
                tradeoff: 'Two designs to maintain, not one.',
                result: 'The floor team used it. The office team trusted it. Nobody had to be forced.',
              },
              {
                id: 'D3',
                context: 'How issues work',
                decision: 'Pick urgency first — when you log the issue.',
                why: 'When urgency was buried in a form, issues got ignored. Asking first made action faster.',
                tradeoff: 'One extra tap — but a quick one.',
                result: 'Urgent issues reached the right person in minutes, not hours.',
              },
              {
                id: 'D4',
                context: 'Rollout strategy',
                decision: 'Ship the tablet first. Save desktop dashboards for v1.1.',
                why: 'If the field team rejected it, the project was dead. We won them over first.',
                tradeoff: 'Managers waited 6 weeks for their dashboard.',
                result: 'Every inspector was using it before the dashboard even shipped.',
              },
            ].map((d, i) => (
              <motion.details key={d.id} {...fade(i * 0.05)} open={i === 0} style={{
                padding: '24px 0', borderTop: `1px solid ${HAIR_2}`,
                borderBottom: i === 3 ? `1px solid ${HAIR_2}` : 'none',
              }}>
                <summary style={{
                  cursor: 'pointer', listStyle: 'none',
                  display: 'grid', gridTemplateColumns: '60px 120px 1fr 28px', gap: 24, alignItems: 'center',
                }} className="r-decision-summary">
                  <span style={{ fontFamily: FM, fontSize: 12, color: ACCENT, letterSpacing: '.1em' }}>{d.id}</span>
                  <span style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE }}>{d.context}</span>
                  <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(16px,1.6vw,20px)', color: INK, letterSpacing: '-0.02em' }}>{d.decision}</span>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', border: `1px solid ${HAIR_2}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: MUTE }}>
                    <ArrowDown size={13} />
                  </span>
                </summary>
                <div style={{ display: 'grid', gridTemplateColumns: '60px 120px minmax(0,1fr)', gap: 24, marginTop: 20 }} className="r-decision-body">
                  <div />
                  <div />
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 24 }}>
                    {[['Why', d.why], ['Trade-off', d.tradeoff], ['Result', d.result]].map(([k, v]) => (
                      <div key={k}>
                        <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, marginBottom: 6 }}>{k}</div>
                        <p style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0 }}>{v}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* 12 · REFLECTION */}
      <section style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>Reflection</Eyebrow>
          <H2>What this project <span style={{ color: ACCENT }}>changed for me.</span></H2>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 32 }}>
            {[
              ['What worked',           'Spending two days watching inspectors work before drawing anything. The big design calls became obvious after that.'],
              ['Biggest challenge',     'Earning trust from a team that had been let down by three earlier tools. We had to be clearly better, not just different.'],
              ['Lessons learned',       'In enterprise, how it works matters more than how it looks. Get the model right early — fixing it later is painful.'],
              ['What I\'d improve today', 'Predict urgency from past inspections. Pull in live sensor data. Compare sites side by side from day one.'],
            ].map(([k, v], i) => (
              <motion.div key={k} {...fade(i * 0.06)}>
                <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: ACCENT, marginBottom: 16 }}>{k}</div>
                <p style={{ fontFamily: FB, fontSize: 15, color: BODY, lineHeight: 1.75, fontWeight: 300, margin: 0 }}>{v}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(100px,12vw,180px) 32px clamp(60px,8vw,100px)', borderTop: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <motion.div {...fade()} style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: ACCENT, marginBottom: 32 }}>
            Next
          </motion.div>
          <div style={{ overflow: 'hidden', marginBottom: 28 }}>
            <motion.h2
              initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(38px,6vw,80px)', color: INK, letterSpacing: '-0.045em', lineHeight: 1, margin: 0 }}>
              Let's design the<br />
              <span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>next enterprise product.</span>
            </motion.h2>
          </div>
          <motion.p {...fade(0.14)} style={{ fontFamily: FB, fontSize: 'clamp(15px,1.3vw,18px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 540, margin: '0 auto 40px' }}>
            Open to working with teams building complex software.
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
            RAMS · 2024 · Enterprise SaaS · Case 01 of 03
          </div>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', color: INK, fontFamily: FB, fontSize: 13, cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={15} /> Back to index
          </button>
        </div>
      </section>

      <style>{`
        details summary::-webkit-details-marker { display: none; }
        details[open] .r-decision-summary > span:last-child { transform: rotate(180deg); transition: transform 0.4s ease; }
        details:not([open]) .r-decision-summary > span:last-child { transition: transform 0.4s ease; }

        .r-module-card:hover .r-cta-live,
        .r-module-card:focus-visible .r-cta-live { opacity: 1 !important; transform: translateY(0) !important; }

        @media (max-width: 1280px) {
          .r-rail { display: none !important; }
        }
        @media (max-width: 900px) {
          .r-research-approach { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .r-flow { grid-template-columns: repeat(2,1fr) !important; gap: 32px !important; }
          .r-split { grid-template-columns: 1fr !important; }
          .r-research-evidence { grid-template-columns: 1fr !important; }
          .r-showcase { grid-template-columns: 1fr !important; }
          .r-sticky-col { position: static !important; height: auto !important; margin-bottom: 40px; }
          .r-ys-top { grid-template-columns: 1fr !important; }
          .r-vert-strip { display: none !important; }
          .r-hs-head { grid-template-columns: 1fr !important; }
          .r-hs-foot { grid-template-columns: 1fr !important; }
          .r-hs-feats { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 900px) {
          .r-snapshot { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1100px) {
          .r-arch-flow { grid-template-columns: repeat(2,1fr) !important; }
          .r-arch-arrow { display: none !important; }
          .r-future { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 900px) {
          .r-ba-head { grid-template-columns: 40px minmax(0,1fr) !important; }
          .r-ba-head > span:nth-child(1),
          .r-ba-head > span:nth-child(3) { display: none !important; }
          .r-ba-head > span:nth-child(4) { grid-column: 2 !important; }
          .r-ba-row {
            grid-template-columns: 40px minmax(0,1fr) !important;
            gap: 12px !important;
            padding: 18px 0 !important;
          }
          .r-ba-row > span:nth-child(2) { grid-column: 2 !important; font-size: 13px !important; }
          .r-ba-row > span:nth-child(3) { grid-column: 1 !important; width: 28px !important; height: 28px !important; }
          .r-ba-row > span:nth-child(4) { grid-column: 2 !important; }
        }
        @media (max-width: 768px) {
          .r-snapshot { grid-template-columns: 1fr !important; }
          .r-future { grid-template-columns: 1fr !important; }
          .r-ys-tiles { grid-template-columns: 1fr !important; }
          .r-ch-intro { grid-template-columns: 1fr !important; }
          .r-ch-visual { position: static !important; }
          .r-arch-flow { grid-template-columns: 1fr !important; }
          .r-arch { grid-template-columns: 1fr !important; gap: 8px !important; }
          .r-principle { grid-template-columns: 40px 1fr !important; gap: 12px !important; }
          .r-principle > p { grid-column: 1 / -1 !important; }
          .r-decision-summary { grid-template-columns: 50px 1fr 28px !important; }
          .r-decision-summary > span:nth-child(2) { display: none !important; }
          .r-decision-body { grid-template-columns: 1fr !important; gap: 12px !important; }
          .r-flow { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
