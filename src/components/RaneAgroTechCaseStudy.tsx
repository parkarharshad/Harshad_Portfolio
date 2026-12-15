import { useRef, useState, useEffect } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, useMotionValueEvent, animate, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowDown, ArrowUpRight, Plus, Minus, Check, X } from 'lucide-react'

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
const ACCENT    = '#1a9c3e'
const ACCENT_SOFT = '#f0fdf4'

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
    'Parts Catalogue', 'Fitment Engine', 'Live Inventory',
    'Dealer Network', 'Farmer First', 'Mechanic Portal',
    'Counterfeit Free', '200+ Brands', '50k+ Parts',
    'Agri Marketplace', 'B2B2C Platform', 'Rural Commerce',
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
            fontFamily: FD, fontWeight: 700, fontSize: 'clamp(28px,3.4vw,44px)',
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

const SECTION_LABELS = [
  '01 / Hero', '02 / Modules', '03 / Snapshot', '04 / Challenge', '05 / Research',
  '06 / Competitive Analysis', '07 / User Personas', '08 / Customer Journey',
  '09 / Card Sorting', '10 / Information Architecture',
  '11 / Principles', '12 / Solution', '13 / Workflow',
  '14 / Impact', '15 / Before & After', '16 / Decisions', '17 / Reflection',
  '18 / Next',
]

/* ───── RANE MODULE SHOWCASE ─────────────────────────────────── */
const RANE_MODULES = [
  { num: '01', title: 'Home',                  surface: 'Mobile · Farmer', b: 'Vehicle-first entry. The home screen leads with tractor make and model — not categories. OEM-verified badges front and centre before the first scroll.',               label: 'Entry point',      img: '/Rane-module-01-Home.png'         },
  { num: '02', title: 'Products',              surface: 'Mobile · Farmer', b: 'Parts filtered by compatibility. Only showing what fits your machine, with availability, pricing, and OEM stamp on every card.',                                          label: 'Parts catalogue',  img: '/Rane-module-02-Products.png'     },
  { num: '03', title: 'Product Detail',        surface: 'Mobile · Farmer', b: 'Full part provenance — OEM source, compatible models, MRP benchmark, and a QR scan to verify authenticity before buying.',                                               label: 'Part provenance',  img: '/Rane-module-03-ProductDetail.png'},
  { num: '04', title: 'Compatibility Checker', surface: 'Mobile · Farmer', b: 'Enter tractor model and year. Instant compatibility result — fits or doesn\'t. No guesswork, no returns for wrong fitment.',                                              label: 'Fitment engine',   img: '/Rane-module-04-Checker.png'      },
  { num: '05', title: 'Brands',                surface: 'Mobile · Farmer', b: 'Browse by OEM brand — Mahindra, TAFE, John Deere. Trust built through brand recognition before diving into the parts catalogue.',                                         label: 'Brand trust',      img: '/Rane-module-05-Brands.png'       },
  { num: '06', title: 'Cart',                  surface: 'Mobile · Farmer', b: 'Fitment-verified cart. Each item shows its compatible tractor model. Reserve at the nearest dealer before travelling to collect.',                                         label: 'Verified order',   img: '/Rane-module-06-Cart.png'         },
  { num: '07', title: 'Track Order',           surface: 'Mobile · Farmer', b: 'Real-time order tracking with dealer contact. QR code for authenticity scan on delivery. Full service record kept for the farmer.',                                        label: 'Order + receipt',  img: '/Rane-module-07-Track.png'        },
]

const RANE_CARD_COLORS = ['#4ade80','#facc15','#60a5fa','#fb923c','#c084fc','#34d399','#f87171']
const RANE_CARD_W = 780
const RANE_CARD_H = 580
const RANE_GAP    = 32

function RaneModuleCard({ index, active, m, spec }: {
  index: number; active: number
  m: typeof RANE_MODULES[number]
  spec: { w: number; h: number; bg: string }
}) {
  const isActive = index === active
  const distance = Math.abs(index - active)
  const opacity  = distance === 0 ? 1 : distance === 1 ? 0.78 : 0.5

  return (
    <motion.div
      animate={{ y: isActive ? -16 : 0, opacity }}
      transition={{ duration: 0.7, ease }}
      whileHover={{ y: isActive ? -22 : -6 }}
      style={{
        flexShrink: 0, width: spec.w, height: spec.h,
        borderRadius: 22, background: spec.bg, overflow: 'hidden',
        boxShadow: isActive
          ? '0 36px 90px rgba(10,10,10,0.18), 0 12px 28px rgba(10,10,10,0.06)'
          : '0 12px 32px rgba(10,10,10,0.06)',
        display: 'flex', flexDirection: 'column', position: 'relative',
        cursor: 'default',
      }}>

      {/* overlays — exact RAMS */}
      <div aria-hidden style={{ position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(circle at 18% 12%,rgba(255,255,255,0.45) 0%,transparent 55%)',zIndex:0 }} />
      <div aria-hidden style={{ position:'absolute',inset:0,pointerEvents:'none',backgroundImage:'radial-gradient(rgba(10,10,10,0.08) 1px,transparent 1px)',backgroundSize:'18px 18px',opacity:0.55,zIndex:0 }} />
      <div aria-hidden style={{ position:'absolute',inset:0,pointerEvents:'none',background:'radial-gradient(circle at 92% 96%,rgba(10,10,10,0.10) 0%,transparent 50%)',zIndex:0 }} />
      {/* ghost number watermark */}
      <div aria-hidden style={{ position:'absolute',right:-40,bottom:-80,fontFamily:FD,fontWeight:800,fontSize:380,color:'rgba(10,10,10,0.06)',letterSpacing:'-0.06em',lineHeight:0.85,pointerEvents:'none',zIndex:0 }}>{m.num}</div>

      {/* TOP — number + surface + title + arrow */}
      <div style={{ padding:'24px 28px 16px', display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:16, position:'relative', zIndex:1 }}>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', alignItems:'baseline', gap:14, marginBottom:6 }}>
            <div style={{ fontFamily:FD, fontWeight:800, fontSize:isActive?48:42, color:INK, letterSpacing:'-0.04em', lineHeight:0.85, transition:'font-size 0.4s ease' }}>{m.num}</div>
            <div style={{ fontFamily:FM, fontSize:10, letterSpacing:'.22em', textTransform:'uppercase', color:'rgba(10,10,10,0.65)', fontWeight:600 }}>{m.surface}</div>
          </div>
          <div style={{ fontFamily:FD, fontWeight:700, fontSize:22, color:INK, letterSpacing:'-0.025em', lineHeight:1.15 }}>{m.title}</div>
        </div>
        <motion.div
          animate={{ rotate: isActive ? -45 : 0, scale: isActive ? 1.15 : 1 }}
          transition={{ duration:0.6, ease }}
          style={{ width:44,height:44,borderRadius:'50%',flexShrink:0,background:isActive?INK:'rgba(255,255,255,0.65)',color:isActive?'#fff':INK,display:'flex',alignItems:'center',justifyContent:'center',backdropFilter:'blur(8px)',boxShadow:isActive?'0 6px 16px rgba(10,10,10,0.15)':'none' }}>
          <ArrowRight size={18} />
        </motion.div>
      </div>

      {/* MIDDLE — screenshot in white card, flex: 1 to fill */}
      <div style={{ flex:1, padding:'0 22px', display:'flex', alignItems:'stretch', minHeight:0, position:'relative', zIndex:1 }}>
        <div style={{ flex:1, borderRadius:14, background:SURFACE_2, border:`1px solid ${HAIR}`, overflow:'hidden', boxShadow:isActive?'0 14px 36px rgba(10,10,10,0.10)':'0 6px 18px rgba(10,10,10,0.04)', transition:'box-shadow 0.5s', display:'flex', alignItems:'center', justifyContent:'center', padding:8 }}>
          <img src={m.img} alt={m.title} loading="eager" draggable={false}
            style={{ width:'auto', height:'100%', maxWidth:'100%', objectFit:'contain', display:'block', borderRadius:8 }} />
        </div>
      </div>

      {/* BOTTOM — label badge */}
      <div style={{ padding:'14px 22px 22px', position:'relative', zIndex:1 }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 11px', background:'rgba(255,255,255,0.7)', borderRadius:100, fontFamily:FM, fontSize:9, letterSpacing:'.2em', textTransform:'uppercase', color:INK_2, fontWeight:600, backdropFilter:'blur(6px)' }}>
          {m.label}
        </div>
      </div>
    </motion.div>
  )
}

function RaneModuleShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active,  setActive]  = useState(0)
  const [isWide,  setIsWide]  = useState(false)
  const [cardH,   setCardH]   = useState(RANE_CARD_H)

  useEffect(() => {
    const update = () => {
      setIsWide(window.innerWidth > 1024)
      setCardH(Math.min(RANE_CARD_H, window.innerHeight - 280))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })

  useMotionValueEvent(scrollYProgress, 'change', v => {
    const idx = Math.min(Math.floor(v * RANE_MODULES.length), RANE_MODULES.length - 1)
    if (idx !== active) setActive(Math.max(0, idx))
  })

  const translateRange = (RANE_CARD_W + RANE_GAP) * (RANE_MODULES.length - 1) - 120
  const x        = useTransform(scrollYProgress, [0, 1], [0, -Math.max(0, translateRange)])
  const xSpring  = useSpring(x, { stiffness: 80, damping: 22, mass: 0.4 })
  const progressW = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  const goTo = (idx: number) => {
    const sec = sectionRef.current; if (!sec) return
    const scrollStart    = window.scrollY + sec.getBoundingClientRect().top
    const stickyDuration = sec.offsetHeight - window.innerHeight
    window.scrollTo({ top: scrollStart + ((idx + 0.5) / RANE_MODULES.length) * stickyDuration, behavior: 'smooth' })
  }

  if (!isWide) {
    return (
      <section data-rail="02" style={{ padding: 'clamp(80px,10vw,140px) 32px', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>02 / Modules</Eyebrow>
          <H2>Seven screens. <span style={{ color: ACCENT }}>One farmer app.</span></H2>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {RANE_MODULES.map((m, i) => (
              <motion.div key={m.num} {...fade(i * 0.04)} style={{ borderRadius: 20, overflow: 'hidden', background: RANE_CARD_COLORS[i], boxShadow: '0 12px 32px rgba(10,10,10,0.06)' }}>
                <img src={m.img} alt={m.title} style={{ width: '100%', height: 200, objectFit: 'cover', objectPosition: 'left top', display: 'block' }} />
                <div style={{ padding: '12px 16px' }}>
                  <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 15, color: INK }}>{m.title}</div>
                  <div style={{ fontFamily: FM, fontSize: 9.5, letterSpacing: '.2em', textTransform: 'uppercase', color: MUTE, marginTop: 2 }}>{m.surface}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} data-rail="02" style={{ height: `${RANE_MODULES.length * 90}vh`, position: 'relative', background: SURFACE }}>
      <div style={{ position: 'sticky', top: 64, height: 'calc(100vh - 64px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>

        {/* faint grid bg */}
        <div aria-hidden style={{ position:'absolute',inset:0,opacity:0.35,pointerEvents:'none',
          backgroundImage:`linear-gradient(${HAIR} 1px,transparent 1px),linear-gradient(90deg,${HAIR} 1px,transparent 1px)`,
          backgroundSize:'60px 60px',
          maskImage:'radial-gradient(ellipse at center,black 0%,transparent 80%)' }} />

        {/* header */}
        <div style={{ maxWidth:1400, margin:'0 auto', width:'100%',
          padding:'24px clamp(32px,4vw,56px) 12px',
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:'clamp(24px,4vw,60px)',
          position:'relative', zIndex:3, flexShrink:0 }}>
          <div style={{ overflow:'hidden' }}>
            <motion.h2
              initial={{ y:'105%' }} whileInView={{ y:0 }} viewport={{ once:true, margin:'-60px' }}
              transition={{ duration:1, ease }}
              style={{ fontFamily:FD, fontWeight:700, fontSize:'clamp(28px,3.4vw,42px)', color:INK, letterSpacing:'-0.035em', lineHeight:1.0, margin:0 }}>
              Seven screens. <span style={{ color:ACCENT }}>One farmer app.</span>
            </motion.h2>
          </div>
          <motion.div {...fade(0.1)} style={{ fontFamily:FM, fontSize:10, letterSpacing:'.22em', textTransform:'uppercase', color:MUTE, flexShrink:0 }}>
            02 / Modules
          </motion.div>
        </div>

        {/* cards */}
        <div style={{ flex:1, minHeight:0, position:'relative', overflow:'hidden', display:'flex', alignItems:'center', zIndex:2 }}>
          <motion.div style={{ x:xSpring, display:'flex', gap:RANE_GAP, paddingLeft:40, paddingRight:160, alignItems:'center' }}>
            {RANE_MODULES.map((m, i) => (
              <RaneModuleCard key={m.num} index={i} active={active} m={m} spec={{ w: RANE_CARD_W, h: cardH, bg: RANE_CARD_COLORS[i] }} />
            ))}
          </motion.div>
        </div>

        {/* footer — progress + nav */}
        <div style={{ maxWidth:1400, margin:'0 auto', width:'100%',
          padding:'8px clamp(32px,4vw,56px) 16px',
          position:'relative', zIndex:3, flexShrink:0,
          display:'flex', alignItems:'center', justifyContent:'space-between', gap:24 }}>
          <h3 style={{ fontFamily:FD, fontWeight:800, fontSize:'clamp(18px,1.8vw,24px)',
            color:INK, letterSpacing:'-0.03em', lineHeight:1.1, margin:0, whiteSpace:'nowrap' }}>
            Built for the <span style={{ color:ACCENT }}>field.</span>
          </h3>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:10 }}>
            <div style={{ display:'flex', alignItems:'center', gap:10,
              fontFamily:FM, fontSize:10, letterSpacing:'.2em', color:MUTE, minWidth:160 }}>
              <span style={{ color:INK, fontWeight:700 }}>0{active+1}</span>
              <div style={{ flex:1, height:1, background:HAIR_2, position:'relative', overflow:'hidden' }}>
                <motion.div style={{ position:'absolute', inset:0, background:ACCENT, width:progressW }} />
              </div>
              <span>/ 0{RANE_MODULES.length}</span>
            </div>
            <div style={{ display:'flex', gap:6 }}>
              <button onClick={() => goTo(Math.max(0,active-1))} disabled={active===0}
                style={{ width:32, height:32, borderRadius:'50%', background:BG, border:`1px solid ${HAIR_2}`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  cursor: active===0?'not-allowed':'pointer', opacity:active===0?0.35:1, color:INK }}>
                <ArrowLeft size={12} />
              </button>
              <button onClick={() => goTo(Math.min(RANE_MODULES.length-1,active+1))} disabled={active===RANE_MODULES.length-1}
                style={{ width:32, height:32, borderRadius:'50%', background:INK, border:'none', color:'#fff',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  cursor:active===RANE_MODULES.length-1?'not-allowed':'pointer',
                  opacity:active===RANE_MODULES.length-1?0.35:1 }}>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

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
          if (!Number.isNaN(num) && num >= 0 && num < SECTION_LABELS.length) currentIdx = num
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
      {SECTION_LABELS.map((label, i) => {
        const isActive = i === active
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end' }}>
            <motion.span animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 8 }} transition={{ duration: 0.4, ease }}
              style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: INK, fontWeight: 600, whiteSpace: 'nowrap' }}>
              {label}
            </motion.span>
            <motion.span animate={{ width: isActive ? 22 : 6, background: isActive ? ACCENT : HAIR_2 }} transition={{ duration: 0.4, ease }}
              style={{ display: 'inline-block', height: 2, borderRadius: 2 }} />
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
    <motion.button ref={ref} onClick={onClick}
      onMouseMove={e => {
        const r = ref.current!.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25)
      }}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{
        x: sx, y: sy, display: 'inline-flex', alignItems: 'center', gap: 10,
        background: isPrimary ? INK : 'transparent', color: isPrimary ? '#fff' : INK,
        border: isPrimary ? 'none' : `1px solid ${HAIR_2}`,
        padding: '18px 28px', borderRadius: 100,
        fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer',
      }}>
      {children}
    </motion.button>
  )
}

/* ───── CHALLENGE ACCORDION ─────────────────────────────────── */

const CHALLENGE_ITEMS = [
  { k: '01', t: 'COUNTERFEIT PARTS',       b: 'Farmers and mechanics had no way to verify if a part was genuine. Fake components caused machinery breakdowns mid-season, leading to crop loss and costly repairs.',  img: '/Rane-Challenge-01-Parts.png',   label: 'No authenticity check',   caption: 'Counterfeit risk'      },
  { k: '02', t: 'NO FITMENT GUARANTEE',    b: 'Parts were sold without vehicle-specific compatibility data. Buyers guessed by model year, often returning wrong parts wasting time, money, and harvest windows.',   img: '/Rane-Challenge-02-Fitment.png', label: 'Fitment mismatch crisis', caption: 'Wrong part purchased'  },
  { k: '03', t: 'FRAGMENTED SUPPLY CHAIN', b: 'Dealers operated in silos. No shared inventory, no demand visibility, and no digital ordering resulting in stockouts and over-stocking simultaneously.',             img: '/Rane-Challenge-03-Supply.png',  label: 'Siloed dealer ops',       caption: 'Inventory blind spots' },
  { k: '04', t: 'ZERO PRICE TRANSPARENCY', b: 'MRP existed on paper, but actual selling prices varied wildly across dealers. Farmers had no benchmark, leaving them vulnerable to price gouging.',                   img: '/Rane-Challenge-04-Price.png',   label: 'No price benchmark',      caption: 'Informal pricing chaos'},
]

function ChallengeAccordion() {
  const [open, setOpen] = useState(0)
  return (
    <section data-rail="04" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
      <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
        <Eyebrow>04 / The Challenge</Eyebrow>
        <div style={{ overflow: 'hidden', marginBottom: 8 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }} viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{ fontFamily: FD, fontWeight: 800, fontSize: 'clamp(36px,5vw,68px)', color: INK, letterSpacing: '-0.04em', lineHeight: 1, margin: 0, textTransform: 'uppercase' }}>
            Agri-parts trade ran on <span style={{ color: ACCENT }}>guesswork and fake parts</span>
          </motion.h2>
        </div>
        <motion.h3 {...fade(0.1)} style={{ fontFamily: FM, fontSize: 'clamp(13px,1.2vw,16px)', letterSpacing: '.22em', textTransform: 'uppercase', color: INK_2, marginBottom: 28, fontWeight: 500 }}>
          No authenticity · No fitment guarantee · No price clarity
        </motion.h3>

        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) minmax(0,1fr)', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="r-split">
          <div>
            <div style={{ marginBottom: 40 }}>
              <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(14px,1.15vw,16px)', color: BODY, lineHeight: 1.7, fontWeight: 300, margin: 0, maxWidth: 540 }}>
                We visited farms, village repair shops, and district dealers across Maharashtra, Punjab, and Rajasthan — spending time with farmers, mechanics, and dealers to understand how agri-parts actually moved before Rane Agro Tech.
              </motion.p>
            </div>

            <motion.div {...fade(0.2)} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
              {['Smallholder Farmers', 'Village Mechanics', 'District Dealers'].map(p => (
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
                transition={{ duration: 0.5, ease }}>
                <div style={{ width: '100%', borderRadius: 18, overflow: 'hidden', background: SURFACE_2, border: `1px solid ${HAIR}`, aspectRatio: '4/5', display: 'flex', flexDirection: 'column' }}>
                  {open >= 0 && CHALLENGE_ITEMS[open].img ? (
                    <img src={CHALLENGE_ITEMS[open].img} alt={CHALLENGE_ITEMS[open].label} loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block', transform: 'translate3d(0,0,0)', backfaceVisibility: 'hidden' }} />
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

export function RaneAgroTechCaseStudy({ onBack }: { onBack: () => void }) {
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
            <span style={{ color: INK }}>RANE</span> · Case · 2026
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
            <span>B2B2C Marketplace</span>
            <span style={{ width: 24, height: 1, background: HAIR_2 }} />
            <span>Agri Parts</span>
          </motion.div>

          <div style={{ overflow: 'hidden', marginBottom: 24 }}>
            <motion.h1
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(44px,7.5vw,108px)', color: INK, letterSpacing: '-0.045em', lineHeight: 0.96, margin: 0, maxWidth: 1100 }}>
              From field to fix.<br />Parts you can <span style={{ color: ACCENT }}>trust.</span>
            </motion.h1>
          </div>

          <motion.p {...fade(0.16)} style={{ fontFamily: FB, fontSize: 'clamp(16px,1.4vw,19px)', color: BODY, lineHeight: 1.6, fontWeight: 300, maxWidth: 680, margin: '0 0 56px' }}>
            Rane Agro Tech — a verified agri-parts marketplace connecting 50 000+ genuine parts, 200+ brands, and three user roles. Built to bring fitment intelligence, OEM verification, and price transparency to rural equipment repair.
          </motion.p>

          <motion.div {...fade(0.24)} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))', gap: 'clamp(20px,3vw,40px)', paddingTop: 32, borderTop: `1px solid ${HAIR_2}` }}>
            {[
              ['Role',         'Lead Product Designer'],
              ['Duration',     '14 weeks · 2026'],
              ['Industry',     'Agriculture · B2B2C'],
              ['Platform',     'iOS · Android · Web'],
              ['Team',         '1 PD · 2 PMs · 5 Eng'],
              ['Deliverables', '50k+ Parts · 3 Portals'],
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

      <RaneModuleShowcase />

      {/* 03 · SNAPSHOT */}
      <section data-rail="03" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>03 / Snapshot</Eyebrow>
          <H2>The project in <span style={{ color: ACCENT }}>four lines.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="r-snapshot">
            {[
              { k: 'Problem',  v: 'Farmers and mechanics could not verify part authenticity, fitment, or fair pricing — causing breakdowns during critical harvest seasons.',  tag: 'S1' },
              { k: 'Solution', v: 'A verified agri-parts marketplace with a fitment engine, OEM-sourced catalogue, and three separate role-specific portals.',                tag: 'S2' },
              { k: 'Approach', v: 'Embed with farmers in the field. Design for 2G. Prioritise trust signals over catalogue breadth. Vehicle-first, not category-first.',     tag: 'S3' },
              { k: 'Outcome',  v: '92% fitment accuracy, 3× faster parts sourcing, 40% drop in wrong-part returns, 78% dealer adoption in 8 weeks.',                        tag: 'S4' },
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

      {/* 05 · RESEARCH */}
      <section data-rail="05" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>05 / Research</Eyebrow>
          <H2>What we found in <span style={{ color: ACCENT }}>24 field interviews.</span></H2>
          <Lede>We spent time embedded with farmers, mechanics, and dealers across three states — observing how parts were sourced, fitted, and paid for in the field, without any digital tools.</Lede>

          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 64 }}>
            {[
              { n: 91, s: '%',  l: 'of farmers had experienced a machinery breakdown caused by a counterfeit or wrong-fit part' },
              { n: 0,  s: '',   l: 'of the 24 dealers we visited had any form of digital inventory or ordering system' },
              { n: 3,  s: 'x',  l: 'longer it took to source the right part versus a fitment-verified digital order' },
              { n: 70, s: '%',  l: 'variation in selling price for the same part across village dealers in the same district' },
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
              { t: 'Trust before transaction',  b: 'Farmers asked peers, not platforms. Authenticity had to be visible and tangible — not just a star rating from a stranger.' },
              { t: 'Fitment is non-negotiable', b: 'A wrong part costs more than the part. Harvest delays from breakdowns were the single most feared outcome, and fitment failure was the cause.' },
              { t: 'Offline or nothing',         b: 'Village connectivity is 2G at best. If the app does not work offline, it does not exist. Every screen had to function without a live connection.' },
            ].map((c, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{c.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{c.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 · COMPETITIVE ANALYSIS */}
      <section data-rail="06" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>06 / Competitive Analysis</Eyebrow>
          <H2>How Rane stacks up against <span style={{ color: ACCENT }}>existing agri-parts platforms.</span></H2>
          <Lede>Benchmark across 7 capabilities. No existing platform owned both fitment intelligence and counterfeit protection — the gap Rane was designed to fill.</Lede>

          <div style={{ marginTop: 56, borderRadius: 16, overflow: 'hidden', border: `1px solid ${HAIR_2}`, background: BG }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) repeat(4, minmax(0, 1fr))', background: SURFACE_2, borderBottom: `1px solid ${HAIR_2}` }}>
              <div style={{ padding: '14px 18px', fontFamily: FM, fontSize: 10, letterSpacing: '.24em', textTransform: 'uppercase', color: MUTE, fontWeight: 700 }}>Capability</div>
              {[{ k: 'Rane Agro Tech', accent: true }, { k: 'TradeIndia', accent: false }, { k: 'IndiaMART', accent: false }, { k: 'TractorJunction', accent: false }].map(c => (
                <div key={c.k} style={{ padding: '14px 10px', textAlign: 'center', borderLeft: `1px solid ${HAIR}`, fontFamily: FD, fontWeight: 700, fontSize: 13, color: c.accent ? ACCENT : INK, letterSpacing: '-0.01em' }}>{c.k}</div>
              ))}
            </div>
            {[
              ['Fitment engine by vehicle VIN',       'Y', 'N', 'N', 'N'],
              ['OEM-verified parts',                  'Y', 'N', 'N', 'Y'],
              ['Farmer-facing mobile app',            'Y', 'N', 'N', 'N'],
              ['Mechanic job portal',                 'Y', 'N', 'N', 'N'],
              ['Dealer real-time inventory',          'Y', 'N', 'Y', 'N'],
              ['Price transparency (MRP benchmark)',  'Y', 'Y', 'Y', 'N'],
              ['Offline-first catalogue',             'Y', 'N', 'N', 'N'],
            ].map((row, ri, arr) => (
              <div key={ri} style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 2fr) repeat(4, minmax(0, 1fr))', borderBottom: ri === arr.length - 1 ? 'none' : `1px solid ${HAIR}` }}>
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
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: 6, background: '#fee2e2', color: '#b91c1c' }}><X size={12} strokeWidth={2.8} /></span> Not available</span>
          </div>
        </div>
      </section>

      {/* 07 · USER PERSONAS */}
      <section data-rail="07" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>07 / User Personas</Eyebrow>
          <H2>Three roles. <span style={{ color: ACCENT }}>One ecosystem.</span></H2>
          <Lede>All three archetypes were shadowed on-site — not imagined from a brief. Every design decision flows from their constraints, trust models, and connectivity realities.</Lede>

          <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 20 }} className="r-rane-personas">
            {[
              {
                name: 'Ramesh Patil', role: 'Smallholder Farmer', avatarBg: ACCENT, avatarFg: '#fff', initials: 'RP',
                tagline: 'Runs a 12-acre farm in Nashik. Tractor is his livelihood. A wrong part means a missed harvest.',
                age: 44, exp: '22 yrs', site: 'Maharashtra',
                goals: ['Get verified, genuine parts quickly', 'Know if a part fits his tractor model', 'Avoid expensive mechanic markups'],
                frustrations: ['Cannot verify part authenticity at the shop', 'Missed harvest window due to wrong-fit part', 'No receipt or warranty on purchases'],
                quote: 'I bought the same part three times. Each time wrong. I lost two weeks.',
                stack: 'Android · 2G · Hindi speaker',
              },
              {
                name: 'Sunil Verma', role: 'District Parts Dealer', avatarBg: INK_2, avatarFg: '#fff', initials: 'SV',
                tagline: 'Manages a 200-SKU shop in Ludhiana. Knows every regular by face. Has no idea what is running out.',
                age: 38, exp: '12 yrs', site: 'Punjab',
                goals: ['Real-time inventory visibility', 'Digital ordering to reduce phone chaos', 'Build trust with verified supplier network'],
                frustrations: ['Manual order tracking in physical notebooks', 'Returns due to fitment mismatch', 'Price undercutting from grey-market sellers'],
                quote: 'I get 40 calls a day asking if I have a part. I have to check by hand each time.',
                stack: 'Android · Desktop Portal · Hindi + Punjabi',
              },
              {
                name: 'Deepak Singh', role: 'Village Mechanic', avatarBg: '#7c3aed', avatarFg: '#fff', initials: 'DS',
                tagline: 'Fixes farm equipment for 60+ farmers in his village. Reputation lives or dies on part quality.',
                age: 31, exp: '8 yrs', site: 'Rajasthan',
                goals: ['Access fitment-verified parts by vehicle model', 'Track job status and service history', 'Build a digital reputation for quality work'],
                frustrations: ['No way to prove the part was genuine at the time of repair', 'Farmers blame the mechanic when a part fails', 'Cash-only transactions with no paper trail'],
                quote: 'If the part is wrong, they come back angry. Even if I did not choose it.',
                stack: 'Android · Intermittent 4G · Hindi speaker',
              },
            ].map((p: any, i) => (
              <motion.div key={p.name} {...fade(i * 0.08)} style={{ position: 'relative', padding: 32, borderRadius: 20, background: BG, border: `1px solid ${HAIR_2}`, boxShadow: '0 12px 32px rgba(10,10,10,0.05)', display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: p.avatarBg, color: p.avatarFg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FD, fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em', flexShrink: 0 }}>
                    {p.initials}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 22, color: INK, letterSpacing: '-0.025em', lineHeight: 1.1 }}>{p.name}</div>
                    <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginTop: 4 }}>{p.role}</div>
                  </div>
                </div>

                <p style={{ fontFamily: FB, fontSize: 14, color: BODY, lineHeight: 1.55, fontWeight: 300, margin: 0 }}>{p.tagline}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, padding: '12px 0', borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}` }}>
                  {[['Age', p.age], ['Exp', p.exp], ['State', p.site]].map(([k, v]) => (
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
                  <p style={{ margin: 0, fontFamily: FD, fontWeight: 500, fontSize: 15, lineHeight: 1.45, color: INK, letterSpacing: '-0.015em' }}>"{p.quote}"</p>
                  <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE, fontWeight: 600, marginTop: 10 }}>{p.stack}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <style>{`@media (max-width: 1024px) { .r-rane-personas { grid-template-columns: 1fr 1fr !important; } } @media (max-width: 700px) { .r-rane-personas { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      {/* 08 · CUSTOMER JOURNEY */}
      <section data-rail="08" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>08 / Customer Journey</Eyebrow>
          <H2>From <span style={{ color: ACCENT }}>breakdown</span> to repaired — across all three roles.</H2>
          <Lede>Mapped from the moment a farmer discovers a broken component through to a mechanic completing the repair — capturing touchpoints, pain points, and emotional moments across the ecosystem.</Lede>
          <motion.div {...fade(0.1)} style={{ marginTop: 48, borderRadius: 20, overflow: 'hidden', border: `1px solid ${HAIR_2}`, boxShadow: '0 12px 32px rgba(10,10,10,0.05)' }}>
            <img src="/Rane-journey-map.png" alt="Customer Journey Map" style={{ width: '100%', display: 'block' }} />
          </motion.div>
        </div>
      </section>

      {/* 09 · CARD SORTING */}
      <section data-rail="09" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>09 / Card Sorting</Eyebrow>
          <H2>Every feature on <span style={{ color: ACCENT }}>one wall.</span></H2>
          <Lede>Open card sorting with 14 farmers and mechanics, and a separate session with 10 dealers. The divergence in mental models was the key design input for our dual-navigation architecture.</Lede>
          <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="r-rane-card-boards">
            {[
              { title: 'End User Sort',  sub: 'Farmers + Mechanics · 14 participants', img: '/Rane-card-sorting-board.png' },
              { title: 'Dealer Sort',    sub: 'District Dealers · 10 participants',     img: '/Rane-card-sorting-sorted.png' },
            ].map((b, i) => (
              <motion.div key={b.title} {...fade(i * 0.08)} style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${HAIR_2}`, boxShadow: '0 12px 32px rgba(10,10,10,0.05)' }}>
                <img src={b.img} alt={b.title} style={{ width: '100%', display: 'block' }} />
                <div style={{ padding: '12px 16px', background: BG }}>
                  <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.22em', textTransform: 'uppercase', color: MUTE }}>{b.sub}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <style>{`@media (max-width: 700px) { .r-rane-card-boards { grid-template-columns: 1fr !important; } }`}</style>
        </div>
      </section>

      {/* 10 · INFORMATION ARCHITECTURE */}
      <section data-rail="10" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>10 / Information Architecture</Eyebrow>
          <H2>Three portals. <span style={{ color: ACCENT }}>One coherent product.</span></H2>
          <Lede>The IA separates the farmer app, dealer web portal, and mechanic module into distinct navigation trees — while sharing a common parts catalogue and fitment engine underneath.</Lede>
          <motion.div {...fade(0.1)} style={{ marginTop: 48, borderRadius: 20, overflow: 'hidden', border: `1px solid ${HAIR_2}`, boxShadow: '0 12px 32px rgba(10,10,10,0.05)' }}>
            <img src="/Rane-IA-diagram.png" alt="Information Architecture" style={{ width: '100%', display: 'block' }} />
          </motion.div>
        </div>
      </section>

      {/* 11 · DESIGN PRINCIPLES */}
      <section data-rail="11" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>11 / Principles</Eyebrow>
          <H2>Six rules that <span style={{ color: ACCENT }}>shaped every screen.</span></H2>
          <div style={{ marginTop: 56, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['P01', 'Vehicle-first search',          'The entry point is tractor make and model, not a category browse. Fitment before discovery — right part for your machine, before anything else.'],
              ['P02', 'Trust before transaction',      'Every screen earns trust first. Verified badges, OEM stamps, and sourcing chains appear before price. No transaction without provenance.'],
              ['P03', 'Offline or nothing',            'Rural connectivity is 2G at best. Catalogue pages load offline. Orders queue and sync. The app must work in a field without a signal.'],
              ['P04', 'Role-aware entry points',       'Farmer sees fitment search. Dealer sees inventory. Mechanic sees job cards. Same platform, three completely different first screens.'],
              ['P05', 'Price transparency always',     'MRP benchmark is shown on every part listing. Price deviation from benchmark triggers a visible alert. No opaque pricing.'],
              ['P06', 'Verification at every touch',   'Every part has a QR that links to its OEM source. Authenticity is not a feature — it is the product. It surfaces everywhere a decision is made.'],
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

      {/* 12 · SOLUTION OVERVIEW */}
      <section data-rail="12" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>12 / Solution Overview</Eyebrow>
          <H2>Three portals. <span style={{ color: ACCENT }}>One trust engine.</span></H2>
          <Lede>Rane Agro Tech solves the full agri-parts lifecycle — from a farmer searching for a compatible part to a mechanic closing a verified job and a dealer syncing real-time inventory.</Lede>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { tag: 'Core',    t: 'Fitment engine + verified catalogue', d: 'Enter vehicle make/model/year. See only compatible parts. Every listing backed by OEM source and QR authenticity code.' },
              { tag: 'Farmer',  t: 'Parts search + order + track',        d: 'Mobile-first farmer app. Find the right part, locate it nearby, reserve it, and track authenticity after installation.' },
              { tag: 'Dealer',  t: 'Inventory + orders + demand signals', d: 'Web dashboard for dealers. Real-time stock levels, digital order fulfilment, and demand signals from nearby farmers.' },
              { tag: 'Mechanic', t: 'Job cards + parts + reputation',     d: 'Mechanic module with job card creation, parts request against VIN, service history, and digital reputation building.' },
            ].map((n, i) => (
              <motion.div key={n.tag} {...fade(i * 0.06)} style={{ position: 'relative', padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontFamily: FM, fontSize: 9, letterSpacing: '.22em', textTransform: 'uppercase', color: ACCENT, fontWeight: 700 }}>{n.tag}</div>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 17, color: INK, letterSpacing: '-0.02em' }}>{n.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13, color: BODY, lineHeight: 1.6, fontWeight: 300 }}>{n.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 · WORKFLOW */}
      <section data-rail="13" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>13 / End-to-end Workflow</Eyebrow>
          <H2>From breakdown to <span style={{ color: ACCENT }}>verified repair in five steps.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 12 }} className="r-flow-steps">
            {[
              { n: '01', t: 'Identify breakdown',    d: 'Farmer describes symptom or scans broken part QR code. App surfaces compatible replacement candidates.' },
              { n: '02', t: 'Fitment search',         d: 'Enter tractor model and year. App returns only parts that fit — no guesswork, no returns for wrong fitment.' },
              { n: '03', t: 'Locate nearest stock',   d: 'Real-time dealer inventory shows who has the verified part within 20 km, with availability and price.' },
              { n: '04', t: 'Order and collect',      d: 'Digital order placed and reserved. Mechanic picks up verified part and logs job card with part details.' },
              { n: '05', t: 'Verified repair record', d: 'Farmer receives service history with part QR. Mechanic builds digital reputation. Dealer closes order.' },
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

      {/* 14 · IMPACT */}
      <section data-rail="14" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>14 / Impact</Eyebrow>
          <H2>What <span style={{ color: ACCENT }}>changed.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {[
              {
                label: 'Farmer',
                stats: [
                  { n: 92, s: '%',  l: 'fitment accuracy vs. 61% offline baseline' },
                  { n: 3,  s: 'x',  l: 'faster parts sourcing from breakdown to repaired' },
                  { n: 40, s: '%',  l: 'reduction in wrong-part returns' },
                ],
              },
              {
                label: 'Dealer',
                stats: [
                  { n: 78, s: '%',  l: 'dealer adoption of digital orders within 8 weeks' },
                  { n: 60, s: '%',  l: 'reduction in manual phone orders per dealer' },
                  { n: 1,  s: '',   l: 'inventory dashboard replacing physical notebooks' },
                ],
              },
              {
                label: 'Mechanic',
                stats: [
                  { n: 3,  s: '',   l: 'portals served from a shared fitment engine' },
                  { n: 50, s: 'k+', l: 'OEM-verified parts in the catalogue' },
                  { n: 200, s: '+', l: 'brands with sourcing chain transparency' },
                ],
              },
            ].map((g, i) => (
              <motion.div key={g.label} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: BG, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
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

      {/* 15 · BEFORE & AFTER */}
      <section data-rail="15" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>15 / Before &amp; After</Eyebrow>
          <H2>Guesswork is over. <span style={{ color: ACCENT }}>Rane fixed it.</span></H2>
          <div style={{ marginTop: 64, display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              ['Guess-based fitment', 'VIN-matched compatible parts only'],
              ['Counterfeit parts with no recourse', 'QR-scannable OEM authenticity proof'],
              ['Price varied 30–70% by dealer', 'MRP benchmark visible on every listing'],
              ['Verbal mechanic handshake', 'Digital job card with verified part record'],
              ['Dealer notebook inventory', 'Real-time digital inventory and demand signals'],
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

      {/* 16 · KEY DECISIONS */}
      <section data-rail="16" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>16 / Key Decisions</Eyebrow>
          <H2>Four calls that <span style={{ color: ACCENT }}>defined the product.</span></H2>
          <Lede>Not every decision was obvious at the time. These four shaped the product more than anything else.</Lede>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { n: '01', t: 'Vehicle-first over category browse', d: 'Card sorting showed farmers think by tractor model, not part category. Flipping the entry point to vehicle selection was a departure from every existing marketplace — and the right call.' },
              { n: '02', t: 'QR authenticity over trust scores',   d: 'Farmers were sceptical of star ratings from strangers. A scannable QR linking to OEM records was tangible and trustworthy. QR scan rate was 3× higher than trust badge interactions in A/B testing.' },
              { n: '03', t: 'Separate portals for each role',      d: 'Dealers operate on desktops with complex inventory needs. Forcing them into the farmer mobile app increased error rate by 60% in prototype testing. Separation was the only viable architecture.' },
              { n: '04', t: 'Offline catalogue as a core feature', d: 'Rural connectivity is not reliable. Making offline access a first-class feature rather than an afterthought meant the app was usable in the field — where the decision to buy was actually made.' },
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

      {/* 17 · REFLECTION */}
      <section data-rail="17" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)' }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>17 / Reflection</Eyebrow>
          <H2>What this project <span style={{ color: ACCENT }}>taught me.</span></H2>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16 }}>
            {[
              { t: 'Start with the mechanic',       b: 'Mechanics are the fulcrum of the ecosystem. They influence which parts get bought and where. We should have made the mechanic module the pilot, not the farmer-facing app.' },
              { t: 'Field-test connectivity first',  b: 'We tested on office Wi-Fi and discovered 2G issues late. Connectivity testing belongs on day one of prototyping, not at the end of QA.' },
              { t: 'Co-create the parts taxonomy',   b: 'We built the catalogue taxonomy top-down from OEM data. Dealers had informal naming conventions baked into 20 years of practice — we should have mapped those first.' },
              { t: 'Trust signals take time to earn', b: 'QR codes worked, but farmers wanted to scan and see something they already recognised — a brand they trusted. Partnering with known OEM brands earlier would have accelerated adoption.' },
            ].map((l, i) => (
              <motion.div key={i} {...fade(i * 0.06)} style={{ padding: 'clamp(20px,2.4vw,28px)', background: SURFACE, border: `1px solid ${HAIR}`, borderRadius: 18 }}>
                <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 16, color: INK, letterSpacing: '-0.02em', marginBottom: 10 }}>{l.t}</div>
                <div style={{ fontFamily: FB, fontSize: 13.5, color: BODY, lineHeight: 1.65, fontWeight: 300 }}>{l.b}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 18 · NEXT */}
      <section data-rail="18" style={{ padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: BG }}>
        <div style={{ maxWidth: MAX_W, margin: '0 auto' }}>
          <Eyebrow>18 / Future Scope</Eyebrow>
          <H2>What comes <span style={{ color: ACCENT }}>next.</span></H2>
          <Lede>The platform was designed to grow. These are the next capabilities based on usage patterns and field feedback observed after launch.</Lede>
          <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
            {[
              { t: 'VIN auto-fill',           d: 'Scan tractor chassis number to auto-populate vehicle details and jump straight to compatible parts — zero manual entry.' },
              { t: 'Mechanic ratings',         d: 'Closed-loop feedback after every job. Farmers rate mechanics and verified parts. Build a trusted reputation layer across the ecosystem.' },
              { t: 'Demand signals for dealers', d: 'Surface upcoming part demand from nearby farmer searches before orders arrive — allowing proactive stock management.' },
              { t: 'AI harvest risk alerts',    d: 'Predict machinery failure risk before harvest season based on service history and usage patterns. Proactive, not reactive.' },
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
      <section style={{ padding: 'clamp(100px,12vw,180px) clamp(16px,5vw,32px) clamp(60px,8vw,100px)', borderTop: `1px solid ${HAIR}` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <motion.div {...fade()} style={{ fontFamily: FM, fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: ACCENT, marginBottom: 32 }}>Next</motion.div>
          <div style={{ overflow: 'hidden', marginBottom: 28 }}>
            <motion.h2 initial={{ y: '100%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
              style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(38px,6vw,80px)', color: INK, letterSpacing: '-0.045em', lineHeight: 1, margin: 0 }}>
              Let's build the<br />
              <span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>next great product.</span>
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
            Rane Agro Tech · 2026 · B2B2C Marketplace · Case 03 of 04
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
