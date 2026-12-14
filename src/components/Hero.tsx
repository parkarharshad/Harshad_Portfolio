import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react'
import { ArrowUpRight, ArrowDown, ArrowRight, Sparkles } from 'lucide-react'

// @ts-expect-error — JSX file without type declarations
const Lanyard = lazy(() => import('./ui/Lanyard.jsx'))

/* Editorial tokens */
const BG = '#ffffff'
const SURFACE = '#fafafa'
const INK = '#0a0a0a'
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

const ease = [0.22, 1, 0.36, 1]

const ROTATING_WORDS = [
  'enterprise dashboards',
  'IoT command centers',
  'mobile workflow apps',
  'design systems',
  'logistics platforms',
]

/* ── Multi-layer animated backdrop ──────────────────────── */
function HeroBackdrop() {
  return (
    <div aria-hidden style={{
      position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
    }}>
      {/* Slow conic sweep */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, ease: 'linear', repeat: Infinity }}
        style={{
          position: 'absolute', top: '50%', left: '50%',
          width: '200vw', height: '200vw',
          marginLeft: '-100vw', marginTop: '-100vw',
          background: 'conic-gradient(from 0deg, rgba(99,102,241,0.10), rgba(6,182,212,0.07), rgba(251,191,36,0.05), rgba(99,102,241,0.10))',
          filter: 'blur(120px)',
          opacity: 0.65,
        }}
      />
      {/* Orbs */}
      <motion.div
        animate={{ x: ['-10%', '8%', '-10%'], y: ['-6%', '6%', '-6%'] }}
        transition={{ duration: 22, ease: 'easeInOut', repeat: Infinity }}
        style={{
          position: 'absolute', top: '0%', left: '0%',
          width: 640, height: 640, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.20) 0%, transparent 65%)',
          filter: 'blur(60px)',
        }}
      />
      <motion.div
        animate={{ x: ['10%', '-6%', '10%'], y: ['8%', '-4%', '8%'] }}
        transition={{ duration: 28, ease: 'easeInOut', repeat: Infinity }}
        style={{
          position: 'absolute', bottom: '-10%', right: '-10%',
          width: 720, height: 720, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 65%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Dot grid mask */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(rgba(10,10,10,0.10) 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        opacity: 0.5,
      }} />

      {/* Noise grain */}
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.04, mixBlendMode: 'multiply' }}>
        <filter id="hero-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" />
        </filter>
        <rect width="100%" height="100%" filter="url(#hero-noise)" />
      </svg>
    </div>
  )
}

/* ── Bottom hero marquee ──────────────────────────────── */
function HeroMarquee() {
  const words = [
    'PRODUCT DESIGN', 'B2B PLATFORMS', 'IOT TOOLS', 'DASHBOARDS',
    'DESIGN SYSTEMS', 'ENTERPRISE UX', 'WAREHOUSE SAFETY', 'WATER ENGINEERING',
  ]
  const loop = [...words, ...words]
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '14px 0',
      borderTop: `1px solid ${HAIR_2}`,
      background: 'rgba(255,255,255,0.55)',
      backdropFilter: 'blur(12px)',
      overflow: 'hidden', zIndex: 4,
    }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 44, ease: 'linear', repeat: Infinity }}
        style={{ display: 'flex', gap: 48, whiteSpace: 'nowrap', width: 'max-content' }}>
        {loop.map((w, i) => (
          <div key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 48,
            fontFamily: FM, fontSize: 12, letterSpacing: '.32em',
            color: INK, fontWeight: 700,
          }}>
            {w}
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: ACCENT, flexShrink: 0 }} />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/* ── Vertical side rail with running text ────────────────── */
function SideRail({ side = 'left' }: { side?: 'left' | 'right' }) {
  const text = side === 'left'
    ? 'PORTFOLIO · 2026 · HARSHAD PARKAR · PORTFOLIO · 2026'
    : 'PRODUCT DESIGNER · PUNE · INDIA · AVAILABLE Q1 2026'
  return (
    <div style={{
      position: 'absolute', top: 96, bottom: 80,
      [side]: 18, width: 22,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 3, pointerEvents: 'none', overflow: 'hidden',
    } as any} className="r-side-rail">
      <motion.div
        animate={{ y: side === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        style={{
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          fontFamily: FM, fontSize: 10, letterSpacing: '.32em',
          color: MUTE, fontWeight: 600,
          whiteSpace: 'nowrap',
          transform: side === 'right' ? 'rotate(180deg)' : 'none',
        } as any}>
        {text} · {text}
      </motion.div>
    </div>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0])

  const [wordIdx, setWordIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setWordIdx(i => (i + 1) % ROTATING_WORDS.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.section
      ref={sectionRef}
      style={{
        position: 'relative', overflow: 'hidden',
        background: BG, minHeight: '100vh',
        paddingTop: 'clamp(90px,10vw,130px)',
        paddingBottom: 96,
        paddingLeft: 'clamp(16px,4vw,32px)', paddingRight: 'clamp(16px,4vw,32px)',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <HeroBackdrop />
      <SideRail side="left" />
      <SideRail side="right" />

      {/* Editorial top strip */}
      <motion.div
        initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        style={{
          position: 'relative', zIndex: 3,
          maxWidth: 1280, margin: '0 auto', width: '100%',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12,
          paddingBottom: 20, marginBottom: 'clamp(60px,8vw,100px)',
          borderBottom: `1px solid ${HAIR_2}`,
          fontFamily: FM, fontSize: 10, letterSpacing: '.26em',
          textTransform: 'uppercase', color: MUTE, fontWeight: 600,
        }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <Sparkles size={12} color={ACCENT} />
          <span style={{ color: INK, fontWeight: 700 }}>Portfolio · 2026</span>
          <span style={{ width: 14, height: 1, background: HAIR_2 }} />
          <span>Edition 01</span>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <span>Pune · India · IST</span>
          <span style={{ width: 14, height: 1, background: HAIR_2 }} />
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: ACCENT, fontWeight: 700 }}>
            <motion.span
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.6, ease: 'easeInOut', repeat: Infinity }}
              style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT }}
            />
            Available Q1 2026
          </span>
        </div>
      </motion.div>

      {/* Hero cover content — two-column on desktop (content + lanyard) */}
      <motion.div
        style={{
          y: heroY, opacity: heroOpacity,
          position: 'relative', zIndex: 2,
          maxWidth: 1280, margin: '0 auto', width: '100%',
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.35fr 1fr',
          gap: 'clamp(24px, 4vw, 64px)',
          alignItems: 'center',
        }}
        className="r-hero-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 0 }}>
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: FM, fontSize: 11, letterSpacing: '.28em',
            textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
            marginBottom: 32,
          }}>
          <motion.span
            initial={{ width: 0 }} animate={{ width: 28 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            style={{ display: 'inline-block', height: 1, background: ACCENT }}
          />
          Product Designer · 5+ years
        </motion.div>

        {/* MEGA NAME — display type */}
        <div style={{ position: 'relative' }}>
          <div style={{ overflow: 'hidden', position: 'relative', zIndex: 1 }}>
            <motion.h1
              initial={{ y: '102%' }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease }}
              style={{
                fontFamily: FD, fontWeight: 700,
                fontSize: 'clamp(44px,6.8vw,104px)',
                color: INK, letterSpacing: '-0.05em',
                lineHeight: 0.88, margin: 0,
              }}>
              Harshad
            </motion.h1>
          </div>
          <div style={{ overflow: 'hidden', position: 'relative', zIndex: 1, marginBottom: 40 }}>
            <motion.h1
              initial={{ y: '102%' }} animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.28, ease }}
              style={{
                fontFamily: FD, fontWeight: 700,
                fontSize: 'clamp(44px,6.8vw,104px)',
                color: INK, letterSpacing: '-0.05em',
                lineHeight: 0.88, margin: 0,
              }}>
              Parkar<span style={{ color: ACCENT }}>.</span>
            </motion.h1>
          </div>
        </div>

        {/* Tagline with rotating word */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
          style={{
            fontFamily: FD, fontWeight: 400, fontStyle: 'italic',
            fontSize: 'clamp(20px,2.4vw,32px)',
            color: BODY, letterSpacing: '-0.02em', lineHeight: 1.3,
            maxWidth: 780, marginBottom: 24,
          }}>
          I design{' '}
          <span style={{ display: 'inline-block', position: 'relative', verticalAlign: 'middle' }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={ROTATING_WORDS[wordIdx]}
                initial={{ opacity: 0, y: '60%' }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: '-60%' }}
                transition={{ duration: 0.35, ease }}
                style={{
                  display: 'inline-block',
                  fontStyle: 'normal', fontWeight: 700,
                  color: ACCENT, padding: '0 10px',
                  background: ACCENT_SOFT, borderRadius: 8,
                }}>
                {ROTATING_WORDS[wordIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
          {' '}— shipped to thousands.
        </motion.div>

        {/* Lede */}
        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease }}
          style={{
            fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
            color: MUTE, lineHeight: 1.7, fontWeight: 300,
            maxWidth: 580, margin: '0 0 44px',
          }}>
          Currently leading product design at iNODE RAMS — building enterprise software
          for warehouses, water plants, and workshop floors across India.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 56 }} className="r-cta-row">
          <motion.button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: INK, color: '#fff', border: 'none',
              padding: '16px 28px', borderRadius: 100,
              fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer',
              boxShadow: '0 16px 40px rgba(10,10,10,0.20)',
            }}>
            Explore my work <ArrowRight size={15} />
          </motion.button>
          <motion.a
            href="/resume.pdf" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'rgba(255,255,255,0.7)', color: INK,
              border: `1px solid ${HAIR_2}`,
              backdropFilter: 'blur(12px)',
              padding: '16px 28px', borderRadius: 100,
              fontFamily: FD, fontWeight: 600, fontSize: 14,
              textDecoration: 'none',
            }}>
            Download résumé <ArrowUpRight size={15} />
          </motion.a>
        </motion.div>

        {/* Newspaper meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
            gap: 'clamp(20px,3vw,40px)',
            paddingTop: 28, borderTop: `1px solid ${HAIR_2}`,
            maxWidth: 900,
          }}>
          {[
            ['Role',       'Lead Product Designer'],
            ['Experience', '5+ years · B2B SaaS'],
            ['Shipped',    '400+ screens · 3 platforms'],
          ].map(([k, v]) => (
            <div key={k}>
              <div style={{
                fontFamily: FM, fontSize: 9, letterSpacing: '.24em',
                textTransform: 'uppercase', color: MUTE, fontWeight: 600,
                marginBottom: 8,
              }}>
                {k}
              </div>
              <div style={{
                fontFamily: FD, fontWeight: 600, fontSize: 14,
                color: INK, letterSpacing: '-0.01em', lineHeight: 1.4,
              }}>
                {v}
              </div>
            </div>
          ))}
          {/* Tools — logo icons */}
          <div>
            <div style={{
              fontFamily: FM, fontSize: 9, letterSpacing: '.24em',
              textTransform: 'uppercase', color: MUTE, fontWeight: 600,
              marginBottom: 10,
            }}>
              Tools
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              {/* Figma */}
              <div title="Figma" style={{ width: 28, height: 28, borderRadius: 7, overflow: 'hidden', border: `1px solid ${HAIR_2}`, flexShrink: 0, background: '#fff' }}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  {/* top circle: red left + orange right */}
                  <path d="M7 5.5A4.5 4.5 0 0 1 11.5 1H14v9h-2.5A4.5 4.5 0 0 1 7 5.5z" fill="#F24E1E"/>
                  <path d="M14 1h2.5a4.5 4.5 0 0 1 0 9H14V1z" fill="#FF7262"/>
                  {/* middle circle: green left + purple right (interactive) */}
                  <path d="M7 14a4.5 4.5 0 0 1 4.5-4.5H14v9h-2.5A4.5 4.5 0 0 1 7 14z" fill="#0ACF83"/>
                  <circle cx="18.5" cy="14" r="4.5" fill="#A259FF"/>
                  {/* bottom circle: blue */}
                  <circle cx="11.5" cy="22.5" r="4.5" fill="#1ABCFE"/>
                </svg>
              </div>
              {/* ChatGPT */}
              <div title="ChatGPT" style={{ width: 28, height: 28, borderRadius: 7, overflow: 'hidden', border: `1px solid ${HAIR_2}`, flexShrink: 0, background: '#10A37F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 41 41" fill="none">
                  <path d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835 9.964 9.964 0 0 0-6.212-3.402 10.079 10.079 0 0 0-10.4 4.981 9.967 9.967 0 0 0-6.67 4.834 10.08 10.08 0 0 0 1.24 11.817 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 6.212 3.402 10.079 10.079 0 0 0 10.4-4.981 9.967 9.967 0 0 0 6.67-4.834 10.079 10.079 0 0 0-1.24-11.818zm-15.113 21.188a7.473 7.473 0 0 1-4.8-1.735c.061-.033.168-.091.237-.134l7.964-4.6a1.294 1.294 0 0 0 .655-1.134V19.054l3.366 1.944a.12.12 0 0 1 .066.092v9.299a7.505 7.505 0 0 1-7.49 7.669zm-16.134-6.861a7.471 7.471 0 0 1-.894-5.023c.06.036.162.099.237.141l7.964 4.6a1.297 1.297 0 0 0 1.308 0l9.724-5.614v3.888a.12.12 0 0 1-.048.103l-8.051 4.649a7.504 7.504 0 0 1-10.24-2.744zm-2.15-16.834a7.468 7.468 0 0 1 3.91-3.285c0 .068-.004.19-.004.274v9.201a1.294 1.294 0 0 0 .654 1.132l9.723 5.614-3.366 1.944a.12.12 0 0 1-.114.012L8.017 23.41a7.504 7.504 0 0 1-3.882-8.117zm27.658 6.437l-9.724-5.615 3.367-1.943a.121.121 0 0 1 .114-.012l8.048 4.648a7.498 7.498 0 0 1-1.158 13.528v-9.476a1.293 1.293 0 0 0-.647-1.13zm3.35-5.043c-.059-.037-.162-.099-.236-.141l-7.965-4.6a1.298 1.298 0 0 0-1.308 0l-9.723 5.614v-3.888a.12.12 0 0 1 .048-.103l8.05-4.645a7.497 7.497 0 0 1 11.135 7.763zm-21.063 6.929l-3.367-1.944a.12.12 0 0 1-.065-.092v-9.299a7.497 7.497 0 0 1 12.293-5.756 6.94 6.94 0 0 0-.236.134l-7.965 4.6a1.294 1.294 0 0 0-.654 1.132l-.006 11.225zm1.829-3.943l4.33-2.501 4.332 2.5v4.999l-4.331 2.5-4.331-2.5V19.683z" fill="white"/>
                </svg>
              </div>
              {/* Claude */}
              <div title="Claude" style={{ width: 28, height: 28, borderRadius: 7, overflow: 'hidden', border: `1px solid ${HAIR_2}`, flexShrink: 0, background: '#CC785C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 46 46" fill="none">
                  <path d="M31.08 11.02L23.31 33.5l-2.08-6.17-6.23 2.08 7.77-22.47 2.08 6.17 6.23-2.09z" fill="white"/>
                  <path d="M15.02 14.92l7.77 22.47-6.23-2.08-2.08 6.17L6.71 19l6.23 2.08 2.08-6.16z" fill="white" opacity="0.6"/>
                </svg>
              </div>
              {/* Cursor */}
              <div title="Cursor" style={{ width: 28, height: 28, borderRadius: 7, overflow: 'hidden', border: `1px solid ${HAIR_2}`, flexShrink: 0, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 3l14 9-8 1-4 7L5 3z" fill="white"/>
                  <path d="M13 13l5 5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              {/* Lovable */}
              <div title="Lovable" style={{ width: 28, height: 28, borderRadius: 7, overflow: 'hidden', border: `1px solid ${HAIR_2}`, flexShrink: 0, background: '#FF4D6D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 20.25C12 20.25 2.25 14.25 2.25 8.25a5.25 5.25 0 0 1 9.75-2.748A5.25 5.25 0 0 1 21.75 8.25c0 6-9.75 12-9.75 12z" fill="white"/>
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
        </div>

        {/* Right column: Lanyard */}
        <div className="r-hero-lanyard" style={{
          position: 'relative', height: '100%', minHeight: 520,
          paddingLeft: 24, paddingRight: 24,
        }}>
          <Suspense fallback={null}>
            <Lanyard
              position={[0, 0, 12]}
              gravity={[0, -40, 0]}
              fov={22}
              frontImage="/lanyard-front.png"
              imageFit="cover"
              imagePadding={0.06}
            />
          </Suspense>
        </div>
      </motion.div>

      <HeroMarquee />

      <style>{`
        /* Lanyard wrapper (h-screen in the component) → fit our slot */
        .r-hero-lanyard > div { height: 100% !important; }

        @media (max-width: 1000px) {
          .r-hero-grid { grid-template-columns: 1fr !important; }
          .r-hero-lanyard { display: none !important; }
        }
        @media (max-width: 768px) {
          .r-side-rail { display: none !important; }
        }
        @media (max-width: 600px) {
          .r-cta-row { flex-direction: column !important; }
          .r-cta-row > * { width: 100% !important; justify-content: center !important; }
        }
      `}</style>
    </motion.section>
  )
}
