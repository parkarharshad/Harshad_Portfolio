import { motion } from 'motion/react'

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
const fade = (delay = 0, y = 24) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.7, delay, ease },
})

interface Role {
  period: string
  duration?: string
  title: string
  company: string
  location: string
  type: string
  tags: string[]
  bullets: string[]
  current?: boolean
}

const ROLES: Role[] = [
  {
    period: 'Aug 2024 — Present',
    title: 'Product Designer',
    company: 'iNODE RAMS Built Env Tech Pvt. Ltd.',
    location: 'Pune, India',
    type: 'Full-time · On-site',
    tags: ['B2B SaaS', 'RAMS', 'Enterprise', 'Design System'],
    bullets: [
      'Leading product design for RAMS — Rack Asset Management System used by enterprise warehouse clients.',
      'Driving end-to-end strategy across dashboards, inspection workflows, and the design system.',
    ],
    current: true,
  },
  {
    period: 'Oct 2021 — Jul 2024',
    duration: '2 yrs 10 mos',
    title: 'UI/UX Designer',
    company: 'iNode Design (iNODE Software Co.)',
    location: 'Pune, India',
    type: 'Full-time · Hybrid',
    tags: ['IoT', 'Water Tech', 'AI', 'iNode WTP'],
    bullets: [
      'Led UI/UX for iNODE WTP — water treatment plant software adopted across Maharashtra, Karnataka, Kerala & MP.',
      'Designed dashboards, data visualisations, and mobile-first components for complex engineering workflows.',
    ],
  },
  {
    period: 'Dec 2018 — May 2020',
    duration: '1 yr 6 mos',
    title: 'Server Support Specialist',
    company: 'Wysetek System Pvt. Ltd. (IBM India contract)',
    location: 'BSNL Pune Office',
    type: 'Full-time · On-site',
    tags: ['Server Infrastructure', 'IBM', 'BSNL'],
    bullets: [
      'Provided server support and troubleshooting for BSNL Pune under IBM India\'s third-party contract.',
      'Monitored server performance, network configurations, and resolved hardware/software issues.',
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" style={{
      padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: SURFACE,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Eyebrow */}
        <motion.div {...fade()} style={{
          fontFamily: FM, fontSize: 11, letterSpacing: '.26em',
          textTransform: 'uppercase', color: ACCENT, marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <motion.span
            initial={{ width: 0 }} whileInView={{ width: 24 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            style={{ display: 'inline-block', height: 1, background: ACCENT }}
          />
          Career
        </motion.div>

        <div style={{ overflow: 'hidden', marginBottom: 24 }}>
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
            The <span style={{ color: ACCENT }}>journey so far</span>.
          </motion.h2>
        </div>

        <motion.p {...fade(0.1)} style={{
          fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
          color: BODY, lineHeight: 1.7, fontWeight: 300,
          maxWidth: 660, marginTop: 20, marginBottom: 0,
        }}>
          From server racks to design systems — the path from infrastructure to interfaces.
        </motion.p>

        {/* Timeline */}
        <div style={{ marginTop: 72, position: 'relative' }}>
          {ROLES.map((role, i) => (
            <motion.div
              key={role.period}
              {...fade(i * 0.08)}
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px,220px) 1fr',
                gap: 'clamp(24px,3vw,56px)',
                paddingTop: 32, paddingBottom: 32,
                borderTop: i === 0 ? `1px solid ${HAIR_2}` : 'none',
                borderBottom: `1px solid ${HAIR}`,
              }}
              className="r-role-row"
            >
              {/* LEFT — period column */}
              <div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
                  textTransform: 'uppercase', color: role.current ? ACCENT : MUTE,
                  fontWeight: 700, marginBottom: 10,
                }}>
                  {role.current && (
                    <motion.span
                      animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ width: 6, height: 6, borderRadius: '50%', background: ACCENT }}
                    />
                  )}
                  {role.current ? 'Current' : 'Past role'}
                </div>
                <div style={{
                  fontFamily: FD, fontWeight: 700, fontSize: 16,
                  color: INK, letterSpacing: '-0.01em', lineHeight: 1.3,
                }}>
                  {role.period}
                </div>
                {role.duration && (
                  <div style={{
                    fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                    textTransform: 'uppercase', color: FAINT, marginTop: 4,
                  }}>
                    {role.duration}
                  </div>
                )}
              </div>

              {/* RIGHT — role detail */}
              <div>
                <h3 style={{
                  fontFamily: FD, fontWeight: 700,
                  fontSize: 'clamp(20px,2vw,26px)', color: INK,
                  letterSpacing: '-0.025em', lineHeight: 1.2,
                  margin: 0, marginBottom: 8,
                }}>
                  {role.title}
                </h3>
                <div style={{
                  fontFamily: FB, fontSize: 14, color: BODY, fontWeight: 500,
                  marginBottom: 4,
                }}>
                  {role.company}
                </div>
                <div style={{
                  fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                  textTransform: 'uppercase', color: MUTE, marginBottom: 20,
                }}>
                  {role.location} · {role.type}
                </div>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {role.tags.map(t => (
                    <span key={t} style={{
                      fontFamily: FM, fontSize: 9, letterSpacing: '.18em',
                      textTransform: 'uppercase', color: ACCENT, fontWeight: 700,
                      padding: '4px 10px', borderRadius: 100,
                      background: ACCENT_SOFT,
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                {/* Bullets */}
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {role.bullets.map((b, j) => (
                    <li key={j} style={{
                      display: 'flex', alignItems: 'flex-start', gap: 12,
                      fontFamily: FB, fontSize: 'clamp(13px,1.05vw,15px)',
                      color: BODY, lineHeight: 1.7, fontWeight: 300,
                    }}>
                      <span style={{
                        width: 16, height: 1, background: HAIR_2,
                        flexShrink: 0, marginTop: 10,
                      }} />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .r-role-row { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
      `}</style>
    </section>
  )
}
