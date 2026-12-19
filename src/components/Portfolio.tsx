import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Play, Lock, ChevronRight, ChevronLeft } from 'lucide-react'

/* ─── Tokens — dark cinema theme ─────────────────────── */
const BG     = '#0d0d0d'
const INK    = '#f5f5f5'
const MUTE   = '#737373'
const FAINT  = '#2a2a2a'
const ACCENT = '#818cf8'

const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FB = "'Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

const ease = [0.22, 1, 0.36, 1] as const

/* ─── Types ───────────────────────────────────────────── */
interface Props { onViewCaseStudy?: (id: string) => void }

interface Project {
  id: string; num: string; tag: string; surface: string; category: string
  name: string; fullName: string
  blurb: string; metricN: string; metricL: string; year: string
  role: string; img: string; imgPos?: string; available: boolean
  accent: string; gradient: string
  video?: string; poster?: string; featured?: boolean
}

interface LockedCard {
  id: string; name: string; tag: string; accent: string
}

/* ─── Data ────────────────────────────────────────────── */
const PROJECTS: Project[] = [
  {
    id: 'rams', num: '01', tag: 'Enterprise SaaS', surface: 'Desktop · Tablet',
    category: 'saas', featured: true,
    name: 'RAMS', fullName: 'Rack Asset Management System',
    blurb: 'Replacing paper checklists with a unified, real-time safety platform for the warehouse floor.',
    metricN: '60%', metricL: 'Less audit prep',
    role: 'Lead Designer · End-to-end',
    year: '2024', img: '/Rack 0.1.webp', imgPos: 'center top',
    video: '/rams-demo.mp4', poster: '/Rack 0.1.webp',
    available: true, accent: '#3b82f6',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(59,130,246,0.70) 0%, transparent 55%)',
      'radial-gradient(ellipse at 80% 15%, rgba(96,165,250,0.55) 0%, transparent 50%)',
      'radial-gradient(ellipse at 55% 90%, rgba(147,197,253,0.40) 0%, transparent 50%)',
      '#0a1628',
    ].join(', '),
  },
  {
    id: 'msc', num: '02', tag: 'Mobile Platform', surface: 'Mobile App',
    category: 'mobile',
    name: 'MSC GO', fullName: 'Workshop Operations Platform',
    blurb: 'A mobile-first platform turning local workshops into digital service providers across India.',
    metricN: '2×', metricL: 'Booking conversion',
    role: 'Lead Designer · End-to-end',
    year: '2024', img: '/MSCDashboard.webp', imgPos: 'center top',
    video: '/msc-app-demo.mp4',
    available: true, accent: '#ef4444',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(239,68,68,0.70) 0%, transparent 55%)',
      'radial-gradient(ellipse at 80% 15%, rgba(251,113,133,0.55) 0%, transparent 50%)',
      'radial-gradient(ellipse at 55% 90%, rgba(253,164,175,0.40) 0%, transparent 50%)',
      '#1a0609',
    ].join(', '),
  },
  {
    id: 'priyanka', num: '03', tag: 'Brand Website', surface: 'Web',
    category: 'website',
    name: 'PRIYANKA', fullName: 'Priyanka Makeup Studio',
    blurb: 'A luxury branding and booking website for a professional makeup artist — crafted to convert first-time visitors into booked clients.',
    metricN: '0→1', metricL: 'Brand to live site',
    role: 'Designer · End-to-end',
    year: '2026', img: '', video: '/priyanka-card.mp4', imgPos: 'center top',
    available: true, accent: '#ec4899',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(236,72,153,0.70) 0%, transparent 55%)',
      'radial-gradient(ellipse at 80% 15%, rgba(244,114,182,0.55) 0%, transparent 50%)',
      'radial-gradient(ellipse at 55% 90%, rgba(251,207,232,0.40) 0%, transparent 50%)',
      '#1a0810',
    ].join(', '),
  },
  {
    id: 'rane', num: '04', tag: 'B2B Agri-Commerce', surface: 'Web · Dealer · Admin',
    category: 'commerce',
    name: 'RANE', fullName: 'Rane Agro Tech Marketplace',
    blurb: 'A pan-India marketplace connecting farmers, dealers, and mechanics to 50k+ genuine tractor spares with guaranteed fitment.',
    metricN: '200+', metricL: 'Brands indexed',
    role: 'Lead Designer · End-to-end',
    year: '2026', img: '', imgPos: 'center top',
    video: '/rane-demo.mp4',
    available: true, accent: '#22c55e',
    gradient: [
      'radial-gradient(ellipse at 10% 50%, rgba(26,156,62,0.70) 0%, transparent 55%)',
      'radial-gradient(ellipse at 80% 15%, rgba(34,197,94,0.55) 0%, transparent 50%)',
      'radial-gradient(ellipse at 55% 90%, rgba(134,239,172,0.40) 0%, transparent 50%)',
      '#051209',
    ].join(', '),
  },
]

const COMING_SOON: LockedCard[] = [
  { id: 'hmv',      name: 'HMV Machine Interface',  tag: 'Hardware · Industrial UX',  accent: '#818cf8' },
  { id: 'iot-dash', name: 'IoT Control Dashboard',  tag: 'Embedded · Real-time',       accent: '#a78bfa' },
  { id: 'hmi-auto', name: 'Vehicle HMI System',     tag: 'Automotive · In-cab UX',     accent: '#c4b5fd' },
]

const CATEGORIES = [
  { id: 'saas',     label: 'SaaS & Platforms',         sub: 'Enterprise · B2B · Desktop'      },
  { id: 'mobile',   label: 'Mobile Apps',               sub: 'iOS · Android · React Native'   },
  { id: 'commerce', label: 'Marketplace & Commerce',    sub: 'Web · Dealer · Admin'            },
  { id: 'website',  label: 'Brand & Website',           sub: 'Marketing · Branding · Web'     },
  { id: 'upcoming', label: 'Coming Soon',               sub: 'Under NDA · In Progress'        },
]

/* ─── Featured Hero ───────────────────────────────────── */
function FeaturedHero({ p, onViewCaseStudy }: { p: Project; onViewCaseStudy?: (id: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease }}
      style={{
        position: 'relative',
        borderRadius: 'clamp(14px, 1.5vw, 20px)',
        overflow: 'hidden',
        marginBottom: 56,
        background: p.gradient,
      }}
      className="nf-hero"
    >
      {p.video && (
        <video
          src={p.video} autoPlay muted loop playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        />
      )}

      {/* Cinematic overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.60) 42%, rgba(0,0,0,0.12) 72%, transparent 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)' }} />

      {/* Featured badge */}
      <div style={{
        position: 'absolute', top: 24, left: 28,
        display: 'flex', alignItems: 'center', gap: 7,
        fontFamily: FM, fontSize: 9, letterSpacing: '.26em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.55)', fontWeight: 700,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: p.accent }} />
        Featured Project
      </div>

      {/* Surface pill */}
      <div style={{
        position: 'absolute', top: 20, right: 24,
        padding: '5px 12px',
        background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.10)', borderRadius: 100,
        fontFamily: FM, fontSize: 8, letterSpacing: '.18em', textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.55)', fontWeight: 600,
      }}>
        {p.surface}
      </div>

      {/* Content block */}
      <div style={{ position: 'relative', padding: 'clamp(100px,14vw,160px) clamp(20px,4vw,48px) clamp(28px,4vw,44px)' }} className="nf-hero-content">
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          fontFamily: FM, fontSize: 9, letterSpacing: '.24em', textTransform: 'uppercase',
          color: p.accent, fontWeight: 700, marginBottom: 14,
        }}>
          <span>{p.num}</span>
          <span style={{ width: 18, height: 1, background: p.accent, opacity: 0.5 }} />
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>{p.year} · {p.tag}</span>
        </div>

        <div style={{
          display: 'inline-block', marginBottom: 12,
          fontFamily: FD, fontWeight: 800, fontSize: 11,
          letterSpacing: '0.02em', color: '#fff',
          padding: '4px 10px',
          background: p.accent + '30',
          border: `1px solid ${p.accent}50`,
          borderRadius: 6,
        }}>
          {p.name}
        </div>

        <h2 style={{
          fontFamily: FD, fontWeight: 700,
          fontSize: 'clamp(22px, 3.5vw, 48px)',
          color: '#fff', letterSpacing: '-0.03em',
          lineHeight: 1.05, margin: '0 0 14px', maxWidth: 560,
        }}>
          {p.fullName}
        </h2>

        <p style={{
          fontFamily: FB, fontSize: 'clamp(13px, 1vw, 15px)',
          color: 'rgba(255,255,255,0.60)', lineHeight: 1.65,
          margin: '0 0 24px', maxWidth: 460,
        }}>
          {p.blurb}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(26px, 3vw, 40px)', color: p.accent, letterSpacing: '-0.04em' }}>
              {p.metricN}
            </span>
            <span style={{ fontFamily: FM, fontSize: 8, letterSpacing: '.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>
              {p.metricL}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onViewCaseStudy?.(p.id)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '11px 20px 11px 22px',
              background: '#fff', color: '#0d0d0d',
              border: 'none', borderRadius: 100,
              fontFamily: FM, fontSize: 9, letterSpacing: '.18em',
              textTransform: 'uppercase', fontWeight: 700, cursor: 'pointer',
            }}
          >
            <Play size={10} fill="#0d0d0d" strokeWidth={0} />
            View Case Study
            <span style={{
              width: 22, height: 22, borderRadius: '50%',
              background: '#0d0d0d', color: '#fff',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <ArrowUpRight size={10} />
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Project Card ────────────────────────────────────── */
function ProjectCard({ p, onViewCaseStudy }: { p: Project; onViewCaseStudy?: (id: string) => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.045, zIndex: 10 }}
      transition={{ duration: 0.25, ease }}
      onClick={() => p.available && onViewCaseStudy?.(p.id)}
      style={{
        width: 'clamp(220px, 20vw, 290px)',
        flexShrink: 0,
        borderRadius: 10,
        overflow: 'hidden',
        position: 'relative',
        cursor: p.available ? 'pointer' : 'default',
        background: p.gradient,
        aspectRatio: '16 / 10',
        border: '1px solid rgba(255,255,255,0.07)',
        scrollSnapAlign: 'start',
      }}
    >
      {/* Media */}
      {p.video ? (
        <video src={p.video} autoPlay muted loop playsInline
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.70 }}
        />
      ) : p.img ? (
        <img src={p.img} alt={p.fullName} loading="lazy"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: p.imgPos || 'center top', opacity: 0.75 }}
        />
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FD, fontWeight: 900, fontSize: 'clamp(28px, 5vw, 44px)',
          color: p.accent, opacity: 0.25, letterSpacing: '-0.05em',
        }}>
          {p.name}
        </div>
      )}

      {/* Persistent bottom info */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 65%, transparent 100%)',
        padding: '28px 13px 11px',
      }}>
        <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: '#fff', letterSpacing: '-0.02em' }}>{p.name}</div>
        <div style={{ fontFamily: FM, fontSize: 7.5, letterSpacing: '.17em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.40)', marginTop: 3 }}>{p.tag}</div>
      </div>

      {/* Surface badge */}
      <div style={{
        position: 'absolute', top: 10, right: 10,
        display: 'flex', alignItems: 'center', gap: 4,
        padding: '4px 8px',
        background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
        border: '1px solid rgba(255,255,255,0.08)', borderRadius: 100,
        fontFamily: FM, fontSize: 7, letterSpacing: '.15em',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 600,
      }}>
        <span style={{ width: 4, height: 4, borderRadius: '50%', background: p.accent }} />
        {p.surface}
      </div>

      {/* Hover overlay */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.96) 0%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.25) 100%)',
              backdropFilter: 'blur(1.5px)',
              padding: 14,
              display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
            }}
          >
            <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 13, color: '#fff', marginBottom: 6, letterSpacing: '-0.02em' }}>{p.fullName}</div>
            <div style={{ fontFamily: FB, fontSize: 10.5, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5, marginBottom: 12 }}>{p.blurb}</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
                <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 20, color: p.accent, letterSpacing: '-0.04em' }}>{p.metricN}</span>
                <span style={{ fontFamily: FM, fontSize: 7, letterSpacing: '.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>{p.metricL}</span>
              </div>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '7px 12px',
                background: '#fff', color: '#0d0d0d',
                borderRadius: 100,
                fontFamily: FM, fontSize: 7.5, letterSpacing: '.15em',
                textTransform: 'uppercase', fontWeight: 700, cursor: 'pointer',
              }}>
                View <ArrowUpRight size={9} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Locked / Coming-soon card ───────────────────────── */
function LockedProjectCard({ card }: { card: LockedCard }) {
  return (
    <div style={{
      width: 'clamp(220px, 20vw, 290px)',
      flexShrink: 0,
      borderRadius: 10,
      overflow: 'hidden',
      position: 'relative',
      aspectRatio: '16 / 10',
      background: `radial-gradient(ellipse at 30% 40%, ${card.accent}18 0%, transparent 65%), #161616`,
      border: '1px solid rgba(255,255,255,0.05)',
      scrollSnapAlign: 'start',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {/* Dot grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(rgba(255,255,255,0.045) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }} />

      <div style={{ position: 'relative', textAlign: 'center', padding: '0 20px' }}>
        <div style={{
          width: 34, height: 34, borderRadius: 9,
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 10px',
        }}>
          <Lock size={13} color="rgba(255,255,255,0.28)" />
        </div>
        <div style={{ fontFamily: FD, fontWeight: 700, fontSize: 12.5, color: 'rgba(255,255,255,0.35)', letterSpacing: '-0.02em', marginBottom: 5 }}>{card.name}</div>
        <div style={{ fontFamily: FM, fontSize: 7, letterSpacing: '.17em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.18)', marginBottom: 10 }}>{card.tag}</div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 100,
          fontFamily: FM, fontSize: 7, letterSpacing: '.17em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.22)', fontWeight: 600,
        }}>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: card.accent, opacity: 0.5 }} />
          NDA · Coming Soon
        </div>
      </div>
    </div>
  )
}

/* ─── Category Row ────────────────────────────────────── */
function CategoryRow({ label, sub, projects, comingSoon, onViewCaseStudy }: {
  label: string; sub: string;
  projects: Project[]; comingSoon?: LockedCard[];
  onViewCaseStudy?: (id: string) => void
}) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    scrollRef.current?.scrollBy({ left: dir === 'right' ? 310 : -310, behavior: 'smooth' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease }}
      style={{ marginBottom: 44 }}
    >
      {/* Row header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: FD, fontWeight: 700, fontSize: 'clamp(15px, 1.4vw, 19px)', color: INK, letterSpacing: '-0.02em' }}>{label}</span>
          <span style={{ fontFamily: FM, fontSize: 8.5, letterSpacing: '.17em', textTransform: 'uppercase', color: MUTE, fontWeight: 600 }}>{sub}</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {(['left', 'right'] as const).map(dir => (
            <motion.button
              key={dir}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => scroll(dir)}
              style={{
                width: 30, height: 30, borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.09)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', color: 'rgba(255,255,255,0.55)',
              }}
            >
              {dir === 'left' ? <ChevronLeft size={13} /> : <ChevronRight size={13} />}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Scrollable cards */}
      <div
        ref={scrollRef}
        style={{
          display: 'flex', gap: 10,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: 6, paddingTop: 4,
          scrollbarWidth: 'none',
        }}
        className="nf-row"
      >
        {projects.map(p => (
          <ProjectCard key={p.id} p={p} onViewCaseStudy={onViewCaseStudy} />
        ))}
        {comingSoon?.map(card => (
          <LockedProjectCard key={card.id} card={card} />
        ))}
      </div>
    </motion.div>
  )
}

/* ─── Main section ────────────────────────────────────── */
export function Portfolio({ onViewCaseStudy }: Props) {
  const featured = PROJECTS.find(p => p.featured) ?? PROJECTS[0]

  return (
    <section id="portfolio" style={{
      padding: 'clamp(72px, 10vw, 120px) clamp(16px, 4.5vw, 52px)',
      background: BG, position: 'relative',
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          style={{ marginBottom: 36 }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            fontFamily: FM, fontSize: 10, letterSpacing: '.26em',
            textTransform: 'uppercase', color: ACCENT, fontWeight: 700, marginBottom: 18,
          }}>
            <motion.span
              initial={{ width: 0 }} whileInView={{ width: 24 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              style={{ display: 'inline-block', height: 1, background: ACCENT }}
            />
            Selected Work · 2023–2026
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 20, flexWrap: 'wrap' }}>
            <h2 style={{
              fontFamily: FD, fontWeight: 700,
              fontSize: 'clamp(28px, 4vw, 52px)',
              color: INK, letterSpacing: '-0.035em',
              lineHeight: 1.05, margin: 0,
            }}>
              Case <span style={{ color: ACCENT }}>studies</span>.
            </h2>
            <div style={{
              fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
              textTransform: 'uppercase', color: MUTE, fontWeight: 700,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ color: INK, fontWeight: 800 }}>0{PROJECTS.length}</span>
              <span style={{ width: 20, height: 1, background: FAINT }} />
              <span>Projects</span>
            </div>
          </div>
        </motion.div>

        {/* Featured hero */}
        <FeaturedHero p={featured} onViewCaseStudy={onViewCaseStudy} />

        {/* Category rows */}
        {CATEGORIES.map(cat => {
          const catProjects = PROJECTS.filter(p => p.category === cat.id)
          const isUpcoming = cat.id === 'upcoming'
          if (catProjects.length === 0 && !isUpcoming) return null
          return (
            <CategoryRow
              key={cat.id}
              label={cat.label}
              sub={cat.sub}
              projects={catProjects}
              comingSoon={isUpcoming ? COMING_SOON : undefined}
              onViewCaseStudy={onViewCaseStudy}
            />
          )
        })}

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginTop: 'clamp(28px, 4vw, 52px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: 12, flexWrap: 'wrap',
            fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 600,
          }}
        >
          <span style={{ width: 24, height: 1, background: FAINT }} />
          More work available on request
          <span style={{ width: 24, height: 1, background: FAINT }} />
        </motion.div>
      </div>

      <style>{`
        .nf-row::-webkit-scrollbar { display: none; }
        @media (max-width: 768px) {
          .nf-hero { aspect-ratio: 4 / 3 !important; }
          .nf-hero-content { padding: 80px 18px 22px !important; }
        }
        @media (max-width: 480px) {
          .nf-hero { aspect-ratio: 3 / 4 !important; }
        }
      `}</style>
    </section>
  )
}
