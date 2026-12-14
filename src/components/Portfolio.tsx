import { motion } from 'motion/react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'

/* ─── Editorial tokens ────────────────────────────────────── */
const BG      = '#ffffff'
const SURFACE = '#fafafa'
const INK     = '#0a0a0a'
const BODY    = '#404040'
const MUTE    = '#737373'
const FAINT   = '#a3a3a3'
const HAIR    = 'rgba(10,10,10,0.06)'
const HAIR_2  = 'rgba(10,10,10,0.10)'
const ACCENT  = '#6366f1'

const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FB = "'Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

const ease = [0.22, 1, 0.36, 1] as const
const fade = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, delay, ease },
})

/* ─── SVG fractal noise ───────────────────────────────────── */
const NOISE_URI = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"

interface Props { onViewCaseStudy?: (id: string) => void }

interface Project {
  id: string; num: string; tag: string; surface: string
  name: string; fullName: string
  blurb: string; metricN: string; metricL: string; year: string
  role: string; img: string; imgPos?: string; available: boolean
  accent: string; gradient: string
  video?: string; poster?: string
}

const PROJECTS: Project[] = [
  {
    id: 'rams', num: '01', tag: 'Enterprise SaaS', surface: 'Desktop + Tablet',
    name: 'RAMS', fullName: 'Rack Asset Management System',
    blurb: 'Replacing paper checklists with a unified, real-time safety platform for the warehouse floor.',
    metricN: '60%', metricL: 'Less audit prep',
    role: 'Lead Designer · End-to-end',
    year: '2024', img: '/Rack 0.1.webp', imgPos: 'center top',
    video: '/rams-demo.mp4', poster: '/Rack 0.1.webp',
    available: true, accent: '#1d4ed8',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(59,130,246,0.75) 0%, transparent 50%)',
      'radial-gradient(ellipse at 80% 10%, rgba(96,165,250,0.60) 0%, transparent 48%)',
      'radial-gradient(ellipse at 55% 90%, rgba(147,197,253,0.50) 0%, transparent 50%)',
      'radial-gradient(ellipse at 90% 65%, rgba(37,99,235,0.40) 0%, transparent 45%)',
      '#eff6ff',
    ].join(', '),
  },
  {
    id: 'msc', num: '02', tag: 'Mobile Platform', surface: 'Mobile App',
    name: 'MSC GO', fullName: 'Workshop Operations Platform',
    blurb: 'A mobile-first platform turning local workshops into digital service providers across India.',
    metricN: '2×', metricL: 'Booking conversion',
    role: 'Lead Designer · End-to-end',
    year: '2024', img: '/MSCDashboard.webp', imgPos: 'center top',
    video: '/msc-app-demo.mp4',
    available: true, accent: '#be123c',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(239,68,68,0.75) 0%, transparent 50%)',
      'radial-gradient(ellipse at 80% 10%, rgba(251,113,133,0.65) 0%, transparent 48%)',
      'radial-gradient(ellipse at 55% 90%, rgba(253,164,175,0.50) 0%, transparent 50%)',
      'radial-gradient(ellipse at 90% 65%, rgba(190,18,60,0.40) 0%, transparent 45%)',
      '#fff1f2',
    ].join(', '),
  },
  {
    id: 'priyanka', num: '03', tag: 'Brand Website', surface: 'Web',
    name: 'PRIYANKA', fullName: 'Priyanka Makeup Studio',
    blurb: 'A luxury branding and booking website for a professional makeup artist — crafted to convert first-time visitors into booked clients.',
    metricN: '0→1', metricL: 'Brand identity to live site',
    role: 'Designer · End-to-end',
    year: '2026', img: '', video: '/priyanka-card.mp4', imgPos: 'center top',
    available: true, accent: '#be185d',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(236,72,153,0.75) 0%, transparent 50%)',
      'radial-gradient(ellipse at 80% 10%, rgba(244,114,182,0.65) 0%, transparent 48%)',
      'radial-gradient(ellipse at 55% 90%, rgba(251,207,232,0.50) 0%, transparent 50%)',
      'radial-gradient(ellipse at 90% 65%, rgba(190,24,93,0.40) 0%, transparent 45%)',
      '#fdf2f8',
    ].join(', '),
  },
  {
    id: 'rane', num: '04', tag: 'B2B Agri-Commerce', surface: 'Web · Dealer · Admin',
    name: 'RANE', fullName: 'Rane Agro Tech Marketplace',
    blurb: 'A pan-India marketplace connecting farmers, dealers, and mechanics to 50k+ genuine tractor spares with guaranteed fitment.',
    metricN: '200+', metricL: 'Brands indexed',
    role: 'Lead Designer · End-to-end',
    year: '2026', img: '', imgPos: 'center top',
    video: '/rane-demo.mp4',
    available: true, accent: '#1a9c3e',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(26,156,62,0.75) 0%, transparent 50%)',
      'radial-gradient(ellipse at 80% 10%, rgba(34,197,94,0.60) 0%, transparent 48%)',
      'radial-gradient(ellipse at 55% 90%, rgba(134,239,172,0.50) 0%, transparent 50%)',
      'radial-gradient(ellipse at 90% 65%, rgba(21,122,50,0.40) 0%, transparent 45%)',
      '#f0f9f3',
    ].join(', '),
  },
]

/* ─── Project Row ─────────────────────────────────────────── */
function ProjectRow({ p, i, onViewCaseStudy }: {
  p: Project; i: number; onViewCaseStudy?: (id: string) => void
}) {
  const imageRight = i % 2 === 1
  const clickable = p.available

  const handleClick = () => clickable && onViewCaseStudy?.(p.id)

  const Image = (
    <motion.div
      {...fade(0.1)}
      onClick={handleClick}
      style={{
        gridColumn: imageRight ? '6 / span 7' : '1 / span 7',
        gridRow: 1,
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        background: p.gradient,
        border: '1px solid rgba(255,255,255,0.60)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.10), 0 4px 16px rgba(0,0,0,0.06)',
        cursor: clickable ? 'pointer' : 'default',
        aspectRatio: '4 / 3',
      }}
      className="r-project-image"
    >
      {/* noise + highlight */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, backgroundImage: `url("${NOISE_URI}")`, opacity: 0.18, mixBlendMode: 'soft-light', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 10%, rgba(255,255,255,0.55) 0%, transparent 50%)', pointerEvents: 'none' }} />

      {/* Mockup frame */}
      <div style={{
        position: 'absolute',
        top: p.video ? '6%' : '10%',
        left: p.video ? '4%' : '10%',
        right: p.video ? '4%' : '10%',
        bottom: p.video ? '6%' : 0,
        borderRadius: p.video ? 12 : '12px 12px 0 0',
        border: '1px solid rgba(255,255,255,0.70)',
        borderBottom: p.video ? '1px solid rgba(255,255,255,0.70)' : 'none',
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.25)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.80)',
      }}>
        {p.video ? (
          <video
            src={p.video}
            poster={p.poster || p.img}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            style={{
              width: '100%', height: '100%',
              objectFit: 'contain',
              objectPosition: 'center center',
              display: 'block',
              background: '#080808',
            }}
          />
        ) : p.img ? (
          <motion.img
            src={p.img}
            alt={p.fullName}
            loading="lazy"
            draggable={false}
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.9, ease }}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              objectPosition: p.imgPos || 'center top',
              display: 'block',
            }}
          />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(255,255,255,0.18) 0%, transparent 70%)' }} />
            <div style={{
              fontFamily: FD, fontWeight: 900,
              fontSize: 'clamp(40px, 7vw, 88px)', color: p.accent,
              opacity: 0.55, letterSpacing: '-0.05em', lineHeight: 1,
              position: 'relative', textAlign: 'center',
            }}>{p.name}</div>
            <div style={{ fontFamily: FM, fontSize: 10, letterSpacing: '.28em', textTransform: 'uppercase', color: p.accent, opacity: 0.75, position: 'relative', background: 'rgba(255,255,255,0.4)', padding: '5px 14px', borderRadius: 100, backdropFilter: 'blur(4px)' }}>
              {p.year} · {p.tag}
            </div>
          </div>
        )}
      </div>

      {/* corner badge */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '5px 10px',
        background: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(8px)',
        border: `1px solid rgba(255,255,255,0.90)`,
        borderRadius: 100,
        fontFamily: FM, fontSize: 9, letterSpacing: '.16em',
        textTransform: 'uppercase', color: INK, fontWeight: 700,
      }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: p.accent }} />
        {p.surface}
      </div>
    </motion.div>
  )

  const Content = (
    <div style={{
      gridColumn: imageRight ? '1 / span 4' : '9 / span 4',
      gridRow: 1,
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center',
      position: 'relative',
      minHeight: 0,
    }}
    className="r-project-content"
    >
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Eyebrow: num · year · tag */}
        <motion.div {...fade(0.05)} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
          textTransform: 'uppercase', color: MUTE, fontWeight: 700,
          marginBottom: 20,
        }}>
          <span style={{ color: p.accent, fontWeight: 800 }}>{p.num}</span>
          <span style={{ width: 20, height: 1, background: HAIR_2 }} />
          <span>{p.available ? p.year : 'Soon'}</span>
          <span style={{ color: FAINT }}>·</span>
          <span>{p.tag}</span>
        </motion.div>

        {/* Project name pill + Title */}
        <motion.div {...fade(0.1)}>
          <div style={{
            display: 'inline-block',
            fontFamily: FD, fontWeight: 800, fontSize: 12,
            letterSpacing: '-0.01em', color: INK,
            padding: '4px 10px',
            background: p.accent + '1F',
            borderRadius: 6,
            marginBottom: 14,
          }}>
            {p.name}
          </div>
          <h3 style={{
            fontFamily: FD, fontWeight: 700,
            fontSize: 'clamp(24px, 2.6vw, 36px)',
            color: INK, letterSpacing: '-0.035em',
            lineHeight: 1.1, margin: 0, marginBottom: 16,
          }}>
            {p.fullName}
          </h3>
        </motion.div>

        {/* Blurb */}
        <motion.p {...fade(0.15)} style={{
          fontFamily: FB, fontSize: 'clamp(14px, 1.05vw, 16px)',
          color: BODY, fontWeight: 300, lineHeight: 1.65,
          margin: 0, marginBottom: 28, maxWidth: 480,
        }}>
          {p.blurb}
        </motion.p>

        {/* Metric block */}
        <motion.div {...fade(0.2)} style={{
          display: 'flex', alignItems: 'baseline', gap: 14,
          paddingTop: 20, paddingBottom: 20,
          borderTop: `1px solid ${HAIR_2}`,
          borderBottom: `1px solid ${HAIR}`,
          marginBottom: 24,
        }}>
          <div style={{
            fontFamily: FD, fontWeight: 700,
            fontSize: 'clamp(32px, 3vw, 44px)',
            color: p.accent, letterSpacing: '-0.04em',
            lineHeight: 1,
          }}>
            {p.metricN}
          </div>
          <div style={{
            fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 600,
          }}>
            {p.metricL}
          </div>
        </motion.div>

        {/* Role + CTA */}
        <motion.div {...fade(0.25)} style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', gap: 20,
        }}>
          <div style={{
            fontFamily: FM, fontSize: 10, letterSpacing: '.2em',
            textTransform: 'uppercase', color: FAINT, fontWeight: 600,
          }}>
            {p.role}
          </div>
          <motion.button
            onClick={handleClick}
            disabled={!clickable}
            whileHover={clickable ? { gap: 14 } : undefined}
            transition={{ duration: 0.3, ease }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              padding: '10px 14px 10px 18px',
              background: clickable ? INK : SURFACE,
              color: clickable ? '#fff' : MUTE,
              border: clickable ? 'none' : `1px solid ${HAIR_2}`,
              borderRadius: 100,
              fontFamily: FM, fontSize: 10, letterSpacing: '.2em',
              textTransform: 'uppercase', fontWeight: 700,
              cursor: clickable ? 'pointer' : 'not-allowed',
              flexShrink: 0,
            }}
          >
            {clickable ? 'View case study' : 'Coming soon'}
            <span style={{
              width: 24, height: 24, borderRadius: '50%',
              background: clickable ? '#fff' : 'transparent',
              color: clickable ? INK : MUTE,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {clickable ? <ArrowUpRight size={12} /> : <ArrowRight size={12} />}
            </span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  )

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gap: 'clamp(16px, 2vw, 32px)',
        alignItems: 'center',
        paddingTop: 'clamp(56px, 8vw, 100px)',
        paddingBottom: 'clamp(56px, 8vw, 100px)',
        borderBottom: `1px solid ${HAIR}`,
      }}
      className="r-project-row"
    >
      {Image}
      {Content}
    </div>
  )
}

/* ─── Main section ────────────────────────────────────────── */
export function Portfolio({ onViewCaseStudy }: Props) {
  return (
    <section id="portfolio" style={{
      padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)',
      background: SURFACE, position: 'relative', overflow: 'hidden',
    }}>
      {/* Faint background grid */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.35,
        backgroundImage: `linear-gradient(${HAIR} 1px, transparent 1px), linear-gradient(90deg, ${HAIR} 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 75%)',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Eyebrow */}
        <motion.div {...fade()} style={{
          fontFamily: FM, fontSize: 11, letterSpacing: '.26em',
          textTransform: 'uppercase', color: ACCENT, marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700,
        }}>
          <motion.span
            initial={{ width: 0 }} whileInView={{ width: 24 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            style={{ display: 'inline-block', height: 1, background: ACCENT }}
          />
          Selected Work · 2023–2025
        </motion.div>

        {/* Headline */}
        <div style={{ overflow: 'hidden', marginBottom: 20 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{
              fontFamily: FD, fontWeight: 700,
              fontSize: 'clamp(30px,4vw,52px)', color: INK,
              letterSpacing: '-0.035em', lineHeight: 1.05, margin: 0,
              maxWidth: 900,
            }}>
            Featured <span style={{ color: ACCENT }}>projects</span>.
          </motion.h2>
        </div>

        {/* Subtitle + counter */}
        <div style={{
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          gap: 32, flexWrap: 'wrap', marginBottom: 40,
        }}>
          <motion.p {...fade(0.1)} style={{
            fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
            color: BODY, lineHeight: 1.7, fontWeight: 300,
            maxWidth: 620, margin: 0,
          }}>
            End-to-end product design across enterprise SaaS, mobile platforms, and AI —
            from 0→1 to scale.
          </motion.p>
          <motion.div {...fade(0.15)} style={{
            fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 700,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ color: INK, fontWeight: 800 }}>0{PROJECTS.length}</span>
            <span style={{ width: 20, height: 1, background: HAIR_2 }} />
            <span>Case studies</span>
          </motion.div>
        </div>

        {/* Rows */}
        <div>
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.id} p={p} i={i} onViewCaseStudy={onViewCaseStudy} />
          ))}
        </div>

        {/* Footer note */}
        <motion.div {...fade(0.1)} style={{
          marginTop: 'clamp(48px, 6vw, 80px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, flexWrap: 'wrap',
          fontFamily: FM, fontSize: 11, letterSpacing: '.22em',
          textTransform: 'uppercase', color: MUTE, fontWeight: 600,
        }}>
          <span style={{ width: 24, height: 1, background: HAIR_2 }} />
          More work available on request
          <span style={{ width: 24, height: 1, background: HAIR_2 }} />
        </motion.div>
      </div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 900px) {
          .r-project-row {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
          .r-project-image {
            grid-column: 1 !important;
            grid-row: 1 !important;
            aspect-ratio: 16 / 11 !important;
          }
          .r-project-content {
            grid-column: 1 !important;
            grid-row: 2 !important;
          }
        }
      `}</style>
    </section>
  )
}
