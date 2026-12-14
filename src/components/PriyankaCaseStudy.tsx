import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, animate, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowUpRight, ArrowRight, ArrowDown, Plus, Minus, Check, X, ExternalLink } from 'lucide-react'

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
const ACCENT    = '#c2336f'
const ACCENT_SOFT = '#fbe3ee'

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

/* ───── SECTION RAIL ────────────────────────────────────────── */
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
          const num = Number((sec as HTMLElement).dataset.rail) - 1
          if (!Number.isNaN(num) && num >= 0 && num < SECTION_LABELS.length) currentIdx = num
        }
      }
      setActive(currentIdx)
    }
    computeActive()
    window.addEventListener('scroll', computeActive, { passive: true })
    window.addEventListener('resize', computeActive)
    return () => { window.removeEventListener('scroll', computeActive); window.removeEventListener('resize', computeActive) }
  }, [])
  return (
    <div style={{ position: 'fixed', right: 24, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 10, zIndex: 100 }} className="r-rail">
      {SECTION_LABELS.map((label, i) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'flex-end' }}>
          <motion.span
            animate={{ opacity: i === active ? 1 : 0, x: i === active ? 0 : 8 }}
            transition={{ duration: 0.4, ease }}
            style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: INK, fontWeight: 600, whiteSpace: 'nowrap' }}>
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
  const x = useMotionValue(0); const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })
  const isPrimary = variant === 'primary'
  return (
    <motion.button ref={ref} onClick={onClick}
      onMouseMove={e => { const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - (r.left + r.width / 2)) * 0.25); y.set((e.clientY - (r.top + r.height / 2)) * 0.25) }}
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

/* ───── MARQUEE ─────────────────────────────────────────────── */
function MarqueeStrip() {
  const words = ['Bridal Makeup', 'Brand Identity', 'Luxury Website', 'Booking Funnel',
    'Portfolio Gallery', 'WhatsApp CTA', 'Before / After', 'Single Page', 'Mobile First', 'Conversion Design']
  const loop = [...words, ...words]
  return (
    <section style={{ padding: '32px 0', background: BG, borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`, overflow: 'hidden' }}>
      <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 36, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', gap: 56, whiteSpace: 'nowrap', width: 'max-content' }}>
        {loop.map((w, i) => (
          <div key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 56, fontFamily: FD, fontWeight: 700, fontSize: 'clamp(28px,3.4vw,44px)', color: INK, letterSpacing: '-0.03em' }}>
            {w}<span style={{ width: 8, height: 8, borderRadius: '50%', background: ACCENT, flexShrink: 0 }} />
          </div>
        ))}
      </motion.div>
    </section>
  )
}

/* ───── CHALLENGE ACCORDION ─────────────────────────────────── */
const CHALLENGE_ITEMS = [
  { k: '01', t: 'NO DIGITAL HOME',       b: 'All discovery happened on Instagram. 128K followers had nowhere to land — no portfolio, no credentials, no booking path beyond a DM.',              img: '/Priyanka-Challenge-01-Social.jpg',   label: 'Instagram-only era',   caption: 'The DM bottleneck'   },
  { k: '02', t: 'PACKAGE OPACITY',       b: 'Pricing was never visible. Every interested bride had to slide into DMs just to learn the starting price, creating a friction-filled funnel.',      img: '/Priyanka-Challenge-02-Pricing.jpg',  label: 'Hidden pricing',       caption: 'Pre-website reality' },
  { k: '03', t: 'INVISIBLE CREDENTIALS', b: '7+ awards, 320+ Google reviews, and training under top academies — none of it surfaced to new visitors deciding whether to trust the studio.',      img: '/Priyanka-Challenge-03-Trust.jpg',    label: 'Trust gap',            caption: 'Credentials buried'  },
  { k: '04', t: 'BOOKING CHAOS',         b: 'WhatsApp overwhelmed the studio. No deposit tracking, no calendar visibility, no structured confirmation flow. Advance bookings were missed.',      img: '/Priyanka-Challenge-04-Booking.jpg',  label: 'WhatsApp overload',    caption: 'No booking system'   },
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
            Great work. <span style={{ color: ACCENT }}>No path to book.</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{ fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)', letterSpacing: '.22em', textTransform: 'uppercase', color: INK_2, marginBottom: 28, fontWeight: 500 }}>
          No website · No visible pricing · No booking flow
        </motion.h3>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="r-split">
          <div>
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)', color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 540 }}>
                A studio with 7.5+ years of experience, 350+ brides and a 5.0 Google rating across 320 reviews — but all demand came through Instagram DMs, where every enquiry restarted the same conversation: price, availability, travel, trial.
              </motion.p>
            </div>

            <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {['Bride-to-be', 'Family Coordinator', 'Event Planner'].map(p => (
                <span key={p} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: ACCENT, fontWeight: 600, padding: '6px 12px', borderRadius: 100, background: ACCENT_SOFT, border: `1px solid ${ACCENT_SOFT}` }}>{p}</span>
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
              <motion.div key={`ch-${open}`} initial={{ opacity: 0, scale: 0.96, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98, y: -12 }} transition={{ duration: 0.5, ease }}>
                <div style={{ width: '100%', borderRadius: 18, overflow: 'hidden', background: SURFACE_2, border: `1px solid ${HAIR}`, aspectRatio: '4/5', display: 'flex', flexDirection: 'column' }}>
                  <img src={open >= 0 ? CHALLENGE_ITEMS[open].img : CHALLENGE_ITEMS[0].img} alt={open >= 0 ? CHALLENGE_ITEMS[open].label : ''} loading="lazy" style={{ width: '100%', flex: 1, objectFit: 'cover', objectPosition: 'center top', display: 'block', minHeight: 0 }} />
                  <div style={{ padding: '12px 20px', borderTop: `1px solid ${HAIR}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE }}>{open >= 0 ? CHALLENGE_ITEMS[open].label : ''}</div>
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
export function PriyankaCaseStudy({ onBack }: { onBack: () => void }) {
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
        <div style={{ maxWidth: MAX_W, margin: '0 auto', padding: '18px clamp(16px,4vw,32px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', border: 'none', color: INK, fontFamily: FB, fontSize: 13, fontWeight: 500, cursor: 'pointer', padding: 0 }}>
            <ArrowLeft size={15} /> Index
          </button>
          <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE }}>
            <span style={{ color: INK }}>PRIYANKA</span> · Case · 2026
          </div>
        </div>
      </header>

      {/* 01 · HERO */}
      <motion.section ref={heroRef} data-rail="01" style={{ padding: 'clamp(80px,11vw,140px) clamp(16px,5vw,32px) clamp(60px,8vw,100px)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.4, pointerEvents: 'none', backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`, backgroundSize: '80px 80px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)' }} />

        <motion.div style={{ y: heroY, opacity: heroOpacity, maxWidth: MAX_W, margin: '0 auto', position: 'relative' }}>
          <motion.div {...fade()} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32, fontFamily: FM, fontSize: 11, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, flexWrap: 'wrap' }}>
            <span style={{ color: ACCENT }}>● Case 05</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Brand Website</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Makeup Studio</span>
          </motion.div>

          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(44px,7.5vw,108px)', color: INK, letterSpacing: '-0.045em', lineHeight: 0.96, margin: 0, maxWidth: 1100 }}>
              From brand identity<br />to a <span style={{ color: ACCENT }}>booking funnel.</span>
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 680, margin: '0 0 56px' }}>
            A luxury branding and booking website for Priyanka Makeup Studio — crafted to convert first-time Instagram visitors into booked bridal clients, without a single DM.
          </motion.p>

          <motion.div {...fade(0.24)} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 'clamp(20px,3vw,40px)', paddingTop: 32, borderTop: `1px solid ${HAIR_2}` }}>
            {[
              ['Role',         'Designer · End-to-end'],
              ['Client',       'Priyanka Makeup Studio, Pune'],
              ['Year',         '2026'],
              ['Platform',     'Web · Responsive'],
              ['Deliverables', 'Brand + Website'],
              ['Live site',    'priyankamakeupstudio.com'],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, marginBottom: 8 }}>{k}</div>
                <div style={{ fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em', lineHeight: 1.35 }}>{v}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}
          style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, fontFamily: FM, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE }}>
          <span>Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </motion.section>

      <MarqueeStrip />

      {/* 02 · SNAPSHOT */}
      <section data-rail="02" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>02 / Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'A studio with 350+ brides and 128K Instagram followers had no website, no visible pricing, and no booking flow beyond WhatsApp DMs.', tag: 'S1' },
              { k: 'Solution', v: 'An 11-section luxury website built to convert — from full-bleed hero to transparent packages, filterable portfolio, and WhatsApp-native booking.', tag: 'S2' },
              { k: 'Approach', v: 'Bride-centric IA: tradition-filtered gallery, skin-first before/after slider, and trust signals above every fold. Mobile-first throughout.', tag: 'S3' },
              { k: 'Outcome',  v: '0 → live. First professional digital presence: structured booking flow, all 320+ reviews on-site, and pricing visible for the first time.', tag: 'S4' },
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
          <H2>What we found <span style={{ color: ACCENT }}>talking to brides.</span></H2>
          <Lede>We interviewed 8 brides in active wedding-planning phases across Pune and Ahmednagar. Three clear pain points surfaced within the first round.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 64 }}>
            {[
              { n: 73,  s: '%', l: 'of brides abandon a vendor if pricing is not visible online' },
              { n: 128, s: 'K', l: 'Instagram followers with no professional landing page to convert them' },
              { n: 320, s: '+', l: 'Google reviews sitting invisible to brides who never Googled her name' },
              { n: 90,  s: '%', l: 'of brides first discovered the studio on mobile Instagram' },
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
              { t: 'High-stakes, one-time',       b: 'Brides book once, months ahead, for a day that cannot be redone. Hidden prices and slow replies feel risky — not just inconvenient.' },
              { t: 'Instagram is not a funnel',   b: 'It shows the work but not packages, policies, style filters or a booking form. It creates desire without resolving it.' },
              { t: 'Phone is the only screen',    b: 'Over 90% of initial discovery happens on mobile Instagram. The site must feel native to that context — not a desktop port.' },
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
          <H2>How Priyanka stacks up against <span style={{ color: ACCENT }}>Pune's top artists.</span></H2>
          <Lede>Benchmarked 5 competing Pune bridal makeup artists and wedding platforms on the features brides care about most.</Lede>

          <div style={{ marginTop: 56, borderRadius: 16, overflow: 'hidden', border: `1px solid ${HAIR_2}`, background: BG }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(220px,2fr) repeat(4,minmax(0,1fr))', background: SURFACE_2, borderBottom: `1px solid ${HAIR_2}` }}>
              <div style={{ padding: '14px 18px', fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>Capability</div>
              {['Priyanka', 'Artist A', 'Artist B', 'Platform C'].map((c, i) => (
                <div key={c} style={{ padding: '14px 10px', textAlign: 'center', borderLeft: `1px solid ${HAIR}`, fontFamily: FD, fontWeight: 700, fontSize: 13, color: i === 0 ? ACCENT : INK, letterSpacing: '-0.01em' }}>{c}</div>
              ))}
            </div>
            {[
              ['Transparent pricing',       'Y', 'N', 'N', 'Y'],
              ['Filterable portfolio',       'Y', 'N', 'N', 'Y'],
              ['Tradition-wise gallery',     'Y', 'N', 'N', 'N'],
              ['Before/after slider',        'Y', 'N', 'N', 'N'],
              ['Reviews on-site',            'Y', 'P', 'N', 'Y'],
              ['WhatsApp-native booking',    'Y', 'P', 'Y', 'N'],
              ['Award + credential display', 'Y', 'N', 'N', 'P'],
              ['Mobile-first design',        'Y', 'P', 'N', 'Y'],
            ].map((row, ri, arr) => (
              <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'minmax(220px,2fr) repeat(4,minmax(0,1fr))', borderBottom: ri === arr.length - 1 ? 'none' : `1px solid ${HAIR}` }}>
                <div style={{ padding: '12px 18px', fontFamily: FD, fontWeight: 600, fontSize: 13, color: INK, letterSpacing: '-0.01em' }}>{row[0]}</div>
                {row.slice(1).map((v, ci) => {
                  const bg = v === 'Y' ? '#dcfce7' : v === 'P' ? '#fef3c7' : '#fee2e2'
                  const fg = v === 'Y' ? '#15803d' : v === 'P' ? '#a16207' : '#b91c1c'
                  const Icon = v === 'Y' ? Check : v === 'P' ? Minus : X
                  return (
                    <div key={ci} style={{ padding: '12px 10px', borderLeft: `1px solid ${HAIR}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 28, height: 28, borderRadius: 8, background: bg, color: fg }}>
                        <Icon size={16} strokeWidth={2.6} />
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, display: 'flex', gap: 20, flexWrap: 'wrap', fontFamily: FM, fontSize: 10, letterSpacing: '.18em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#dcfce7', color: '#15803d' }}><Check size={12} strokeWidth={2.8} /></span> Available</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fef3c7', color: '#a16207' }}><Minus size={12} strokeWidth={2.8} /></span> Partial</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fee2e2', color: '#b91c1c' }}><X size={12} strokeWidth={2.8} /></span> Not available</span>
          </div>
        </div>
      </section>

      {/* 06 · USER PERSONAS */}
      <section data-rail="06" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / User Personas</Eyebrow>
          <H2>Two users. <span style={{ color: ACCENT }}>One website.</span></H2>
          <Lede>Research revealed two distinct decision-makers. The site had to work for both without compromising the luxury tone for either.</Lede>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 20 }}>
            {[
              {
                name: 'Meera S.', role: 'Bride-to-be', initials: 'M',
                tagline: '27, software engineer, Pune. Phone in hand, planning a Maharashtrian wedding 5 months out.',
                age: 27, exp: '5 mo out', site: 'Pune',
                goals: ['Find a trusted artist for her tradition without days of DM back-and-forth', 'Compare portfolios and pricing in one place', 'Book confidently with a clear process'],
                frustrations: ['No pricing visible — had to DM 6 artists just to get quotes', "Can't tell if the artist works with her bridal tradition", 'Hidden credentials mean she has to do extra research'],
                quote: "If I can't see the price, I move on. I have 200 other vendors to finalise.",
                stack: 'Mobile · Instagram · Pune',
              },
              {
                name: 'Sunita P.', role: 'Mother of Bride', initials: 'S',
                tagline: '52, coordinating the wedding. Discovers on Google, decides on credentials and professionalism.',
                age: 52, exp: 'Google', site: 'Ahmednagar',
                goals: ['Shortlist a credible, professional artist with real credentials', 'Understand what is included before making contact', 'Trust the studio enough to recommend to the family'],
                frustrations: ['Instagram profiles feel informal — no website means no trust', "Can't forward a DM thread to relatives for validation", 'No visible certifications, awards or studio address'],
                quote: '"Show me a proper website and a phone number. That\'s how I know someone is serious."',
                stack: 'Mobile · Google Search · Ahmednagar',
              },
            ].map((p, i) => (
              <motion.div key={p.name} {...fade(i * 0.08)} style={{ padding: 'clamp(24px,3vw,36px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', background: i === 0 ? ACCENT : INK_2, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FD, fontWeight: 800, fontSize: 22, flexShrink: 0 }}>{p.initials}</div>
                  <div>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 18, color: INK, letterSpacing: '-0.02em' }}>{p.name}</div>
                    <div style={{ fontFamily: FM, fontSize: 10, color: ACCENT, letterSpacing: '.18em', textTransform: 'uppercase', marginTop: 4 }}>{p.role}</div>
                    <div style={{ fontFamily: FB, fontSize: 12, color: FAINT, marginTop: 2 }}>{p.tagline}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 24, padding: '14px 0', borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`, flexWrap: 'wrap' }}>
                  {[{ l: 'Age', v: String(p.age) }, { l: 'Discovery', v: p.exp }, { l: 'Location', v: p.site }].map((s, si) => (
                    <div key={si}>
                      <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', color: FAINT, textTransform: 'uppercase', marginBottom: 4 }}>{s.l}</div>
                      <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: INK_2 }}>{s.v}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', color: ACCENT, textTransform: 'uppercase', marginBottom: 8 }}>Goals</div>
                  {p.goals.map((g, gi) => <div key={gi} style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.65, fontWeight: 300, paddingLeft: 16, position: 'relative', marginBottom: 4 }}><span style={{ position: 'absolute', left: 0, color: ACCENT }}>→</span>{g}</div>)}
                </div>
                <div>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.18em', color: '#b91c1c', textTransform: 'uppercase', marginBottom: 8 }}>Frustrations</div>
                  {p.frustrations.map((f, fi) => <div key={fi} style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.65, fontWeight: 300, paddingLeft: 16, position: 'relative', marginBottom: 4 }}><span style={{ position: 'absolute', left: 0, color: '#b91c1c' }}>→</span>{f}</div>)}
                </div>

                <div style={{ background: ACCENT_SOFT, borderLeft: `3px solid ${ACCENT}`, borderRadius: '0 10px 10px 0', padding: '12px 16px' }}>
                  <div style={{ fontFamily: FB, fontSize: 13, color: INK_2, lineHeight: 1.65, fontStyle: 'italic' }}>{p.quote}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 · CUSTOMER JOURNEY */}
      <section data-rail="07" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / Customer Journey</Eyebrow>
          <H2>From Instagram scroll <span style={{ color: ACCENT }}>to booked bride.</span></H2>
          <Lede>We mapped the full discovery-to-booking journey to find where brides dropped off — and designed the site to close every gap.</Lede>
          <div style={{ marginTop: 56, background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 20, overflow: 'hidden', padding: 'clamp(24px,3vw,40px)' }}>
            <img src="/Priyanka-Journey-Map.png" alt="Customer journey map" style={{ width: '100%', borderRadius: 12, display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 08 · CARD SORTING */}
      <section data-rail="08" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Card Sorting</Eyebrow>
          <H2>Every feature on <span style={{ color: ACCENT }}>one wall.</span></H2>
          <Lede>Open card sort with 6 brides to understand how they naturally group portfolio content, services, and trust signals. The result reshaped the navigation.</Lede>
          <div style={{ marginTop: 56, background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 20, overflow: 'hidden', padding: 'clamp(24px,3vw,40px)' }}>
            <img src="/Priyanka-Card-Sorting.png" alt="Card sorting results" style={{ width: '100%', borderRadius: 12, display: 'block' }} />
          </div>
        </div>
      </section>

      {/* 09 · INFORMATION ARCHITECTURE */}
      <section data-rail="09" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Information Architecture</Eyebrow>
          <H2>Ordered by the doubts <span style={{ color: ACCENT }}>she clears, in sequence.</span></H2>
          <Lede>Every scroll step removes one reason not to enquire. The IA was designed around the bride's mental model: discover → validate → decide → book.</Lede>
          <div style={{ marginTop: 56, background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 20, overflow: 'hidden', padding: 'clamp(24px,3vw,40px)' }}>
            <img src="/Priyanka-IA.png" alt="Information architecture" style={{ width: '100%', borderRadius: 12, display: 'block' }} />
          </div>
          <motion.p {...fade(0.1)} style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: FAINT, marginTop: 16 }}>
            Persistent: top nav · Book Now · floating WhatsApp · "Why one page": brides compare fast on phones — extra pages add taps before the first enquiry
          </motion.p>
        </div>
      </section>

      {/* 10 · PRINCIPLES */}
      <section data-rail="10" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>10 / Principles</Eyebrow>
          <H2>Six rules that <span style={{ color: ACCENT }}>shaped every screen.</span></H2>

          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {[
              ['P01', 'Luxury first',           'Every pixel must feel premium. The site competes with 5-star hotel branding — not local vendor listings.'],
              ['P02', 'Trust before action',    'Social proof — reviews, awards, brand logos — must appear before any CTA. Brides need to believe before they book.'],
              ['P03', 'Mobile-first always',    '90%+ of brides discover on mobile Instagram. The site must feel native to that context — not a desktop port.'],
              ['P04', 'Friction-free booking',  'WhatsApp integration must feel like a feature, not a workaround. One tap to inquiry — no form filling on mobile.'],
              ['P05', 'Portfolio is the product','The gallery is the primary conversion tool. Tradition-filtered, fast-loading, and immaculate on every screen size.'],
              ['P06', 'Regional fluency',       '8+ bridal traditions represented. Every bride — Maharashtrian, South Indian, Punjabi — must see herself in the first 6 tiles.'],
            ].map(([code, title, body], i) => (
              <motion.div key={code} {...fade(i * 0.04)} className="r-principles-row" style={{ display: 'grid', gridTemplateColumns: '64px 200px 1fr', gap: 24, alignItems: 'start', padding: '24px 0', borderBottom: `1px solid ${HAIR}` }}>
                <div style={{ fontFamily: FM, fontSize: 10, color: ACCENT, letterSpacing: '.18em', paddingTop: 2 }}>{code}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK, letterSpacing: '-0.01em', paddingTop: 1 }}>{title}</div>
                <div style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.7, fontWeight: 300 }}>{body}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 · SOLUTION */}
      <section data-rail="11" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>11 / Solution Overview</Eyebrow>
          <H2>One page. <span style={{ color: ACCENT }}>Every doubt resolved.</span></H2>
          <Lede>MSC Go solves the full workshop lifecycle — from getting a workshop online to managing daily operations and tracking growth over time.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { tag: 'Hero',      t: 'Promise + two CTAs',          d: 'Full-bleed portrait photography with a WhatsApp and Book Consultation CTA above the fold. Luxury tone set in the first scroll.' },
              { tag: 'Portfolio', t: '8 tradition filters',         d: 'Filterable gallery so a Maharashtrian bride reaches her look in one tap. Before/after slider proves the skin-first philosophy.' },
              { tag: 'Packages',  t: 'Silver · Gold · Platinum',   d: 'Three tiers with transparent starting prices (₹30k–₹50k) and clear inclusions. No DM required to understand cost.' },
              { tag: 'Trust',     t: '5.0★ · 7+ awards',           d: '320+ Google reviews, award badges, celebrity work, and brand logos — all surfaced above the first CTA.' },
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

      {/* 12 · WORKFLOW */}
      <section data-rail="12" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / Booking Flow</Eyebrow>
          <H2>From discovery to <span style={{ color: ACCENT }}>confirmed in five steps.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }} className="r-flow-steps">
            {[
              { n: '01', t: 'Discovery',    b: 'Bride finds the studio on Instagram or Google. Lands on the website for the first time.' },
              { n: '02', t: 'Portfolio',    b: 'Filters gallery by tradition. Sees herself in the work within seconds.' },
              { n: '03', t: 'Packages',     b: 'Reviews Silver / Gold / Platinum. Understands pricing without a single DM.' },
              { n: '04', t: 'WhatsApp CTA', b: 'Taps "Book Now" — opens a pre-filled WhatsApp with her wedding date and location.' },
              { n: '05', t: 'Confirmed',    b: '30% retainer received. Trial scheduled. Bride onboarded into pre-bridal prep.' },
            ].map((s, i) => (
              <motion.div key={s.n} {...fade(i * 0.07)} style={{ padding: 'clamp(18px,2vw,24px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: ACCENT_SOFT, border: `2px solid ${ACCENT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FM, fontSize: 11, fontWeight: 700, color: ACCENT, flexShrink: 0 }}>{s.n}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 14, color: INK, letterSpacing: '-0.01em' }}>{s.t}</div>
                <div style={{ fontFamily: FB, fontSize: 12, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{s.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 · IMPACT */}
      <section data-rail="13" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>13 / Impact</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>changed.</span></H2>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {[
              { label: 'Presence',    stats: [{ n: 1, s: '', l: 'professional website — the first in 7.5 years of business' }, { n: 11, s: '', l: 'sections covering every doubt a bride brings to the page' }] },
              { label: 'Credibility', stats: [{ n: 320, s: '+', l: 'Google reviews now surfaced on-site with bride photos' }, { n: 7, s: '+', l: 'awards and certifications displayed above the fold' }] },
              { label: 'Reach',       stats: [{ n: 128, s: 'K', l: 'Instagram followers now have a professional destination to land on' }, { n: 40, s: '+', l: 'cities visible on the booking and travel page' }] },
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

      {/* 14 · BEFORE & AFTER */}
      <section data-rail="14" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>14 / Before & After</Eyebrow>
          <H2>DMs are over.<span style={{ color: ACCENT }}> The website fixed it.</span></H2>

          <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['Pricing hidden — DM required to get a quote',         'Package page with ₹30k–₹50k tiers, inclusions, and retainer details'],
              ['Instagram grid with no filtering',                     'Gallery filtered by tradition: Maharashtrian, South Indian, Punjabi and more'],
              ['WhatsApp overwhelm with no structure',                 'Pre-filled WhatsApp CTA with wedding date, location, and package preference'],
              ['7+ awards and 320+ reviews invisible to new visitors', 'Trust bar above fold — Google rating, award badges, celebrity work callout'],
              ['No booking confirmation or deposit tracking',          'Structured enquiry form + 30% retainer process clearly documented on-site'],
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

      {/* 15 · KEY DECISIONS */}
      <section data-rail="15" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>15 / Key Decisions</Eyebrow>
          <H2>Four calls that <span style={{ color: ACCENT }}>defined the site.</span></H2>
          <Lede>Not every decision was obvious at the time. These four shaped the product more than anything else.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { n: '01', t: 'Show starting prices',           d: 'The studio resisted publishing packages publicly. Research showed 73% of brides abandon if pricing is hidden. Data won the argument over instinct.' },
              { n: '02', t: 'WhatsApp as primary CTA',        d: 'Felt "informal" to the client. But 90%+ of brides already lived in WhatsApp. Meeting them there removed 2 steps from the funnel.' },
              { n: '03', t: 'Tradition-first portfolio filter', d: 'Early designs used look-based filtering (glam, natural). Research showed brides filter by their own tradition first. Rebuilt the taxonomy around culture.' },
              { n: '04', t: 'Dark editorial theme',           d: 'Riskier than the expected pastel wedding look. But photos glow on dark backgrounds and the premium signal was immediate in usability tests.' },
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

      {/* 16 · REFLECTION */}
      <section data-rail="16" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>16 / Reflection</Eyebrow>
          <H2>What this project <span style={{ color: ACCENT }}>taught me.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { t: 'Data beats instinct — especially with the client', b: 'The studio had strong opinions about keeping pricing off the site. Research, not persuasion, changed the decision. Bring numbers to creative disagreements.' },
              { t: 'Culture is UX',                                    b: 'Designing for 8 bridal traditions taught me that "user" is never monolithic. Representation in the portfolio was the conversion trigger — not copywriting.' },
              { t: 'The best CTA is the one they already use',         b: "WhatsApp felt informal to the client. To the bride, it felt frictionless. Meeting users where they already live is always better UX than building a new behaviour." },
              { t: 'High-stakes means more trust signals, not less',   b: 'A bride books once, for a day that cannot be redone. Every credibility signal — awards, reviews, hygiene policy — reduced the perceived risk of clicking Book.' },
            ].map((l, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{l.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{l.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 17 · FUTURE SCOPE */}
      <section data-rail="17" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>17 / Future Scope</Eyebrow>
          <H2>What comes <span style={{ color: ACCENT }}>next.</span></H2>
          <Lede>Phase 1 is live. Four features are planned for the next iteration, based on booking volume data and bride feedback post-launch.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { t: 'Calendar + availability view',  d: 'Brides see open dates in real time — cutting WhatsApp back-and-forth for availability checks.' },
              { t: 'Per-tradition landing pages',    d: 'Dedicated pages for South Indian, Maharashtrian, and Punjabi brides — capturing search traffic from those specific queries.' },
              { t: 'Pre-bridal skin prep portal',   d: 'A client-only portal for the 6-week skincare program — routines, check-ins, and progress photos.' },
              { t: 'Regional language support',     d: 'Marathi and Hindi versions for brides whose families research in their native language — especially mothers-of-bride over 50.' },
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
          <motion.div {...fade()} style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: ACCENT, marginBottom: 32 }}>Next</motion.div>
          <div style={{ overflow: 'hidden', marginBottom: 28 }}>
            <motion.h2
              initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(38px,6vw,80px)', color: INK, letterSpacing: '-0.045em', lineHeight: 1, margin: 0 }}>
              Let's build the<br /><span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>next great product.</span>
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
            Priyanka Makeup Studio · 2026 · Brand Website · Case 05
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
