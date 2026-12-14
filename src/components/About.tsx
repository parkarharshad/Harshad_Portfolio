import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'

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

const testimonials = [
  {
    quote: "Harshad brought clarity to complex operational systems. His design approach helped us streamline workflows and improve visibility across teams. The impact was immediate — faster decisions, fewer dependencies, and a much more structured way of working.",
    name: 'Rohit Chate',
    role: 'VP Operations',
    project: 'RAMS Platform',
  },
  {
    quote: "Harshad played a key role in simplifying our day-to-day operations. The dashboards he designed gave us clear, actionable insights and reduced manual effort across teams. His ability to design for real-world usage made a significant difference.",
    name: 'Rohit Baraskar',
    role: 'Head of Operations',
    project: 'RAMS Platform',
  },
  {
    quote: "What impressed us most was Harshad's understanding of ground-level workflows. He translated complex engineering processes into intuitive systems that our teams could easily adopt. The result was better coordination and smoother execution across projects.",
    name: 'Yograj Barve',
    role: 'Head of Civil Engineering',
    project: 'RAMS Platform',
  },
  {
    quote: "Harshad's design thinking brought structure and consistency to the platform. From workflows to UI clarity, everything felt well thought out and aligned with business needs. It significantly improved usability and overall system efficiency.",
    name: 'Kunal Patil',
    role: 'Stakeholder',
    project: 'MSC Go Platform',
  },
  {
    quote: "Harshad's designs made development significantly smoother. The clarity in his layouts and component thinking reduced back-and-forth and helped us move faster from design to implementation. Everything was structured, consistent, and easy to translate into code.",
    name: 'Priyanka Popalghat',
    role: 'Full Stack Developer',
    project: 'RAMS Platform',
  },
]

export function About() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  const next = () => setActive(a => (a + 1) % testimonials.length)
  const prev = () => setActive(a => (a - 1 + testimonials.length) % testimonials.length)

  return (
    <section id="about" style={{
      padding: 'clamp(80px,10vw,140px) clamp(16px,5vw,32px)', background: BG,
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
          Testimonials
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
            What <span style={{ color: ACCENT }}>collaborators</span> say.
          </motion.h2>
        </div>

        <motion.p {...fade(0.1)} style={{
          fontFamily: FB, fontSize: 'clamp(15px,1.2vw,17px)',
          color: BODY, lineHeight: 1.7, fontWeight: 300,
          maxWidth: 660, marginTop: 20, marginBottom: 0,
        }}>
          From engineers and PMs to founders — people who've shipped alongside me.
        </motion.p>

        {/* Editorial quote card */}
        <motion.div {...fade(0.18)} style={{
          marginTop: 64, position: 'relative',
          background: SURFACE, border: `1px solid ${HAIR_2}`, borderRadius: 22,
          padding: 'clamp(24px,5vw,72px)',
          overflow: 'hidden',
        }}>
          {/* Faint big quote mark */}
          <div aria-hidden style={{
            position: 'absolute', top: -40, left: -20,
            fontFamily: FD, fontWeight: 800,
            fontSize: 'clamp(220px,30vw,380px)', lineHeight: 0.8,
            color: ACCENT, opacity: 0.06,
            pointerEvents: 'none', letterSpacing: '-0.06em',
          }}>
            "
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <Quote size={28} color={ACCENT} style={{ marginBottom: 28 }} />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease }}
              >
                <p style={{
                  fontFamily: FD, fontWeight: 500,
                  fontSize: 'clamp(20px,2.4vw,32px)', color: INK,
                  lineHeight: 1.35, letterSpacing: '-0.02em',
                  margin: 0, marginBottom: 40,
                  maxWidth: 880,
                }}>
                  {t.quote}
                </p>

                <div style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  flexWrap: 'wrap',
                }}>
                  {/* Avatar circle with initials */}
                  <div style={{
                    width: 48, height: 48, borderRadius: '50%',
                    background: ACCENT_SOFT, color: ACCENT,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: FD, fontWeight: 800, fontSize: 16,
                    letterSpacing: '-0.02em', flexShrink: 0,
                  }}>
                    {t.name.split(' ').map(p => p[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <div style={{
                      fontFamily: FD, fontWeight: 700, fontSize: 16,
                      color: INK, letterSpacing: '-0.01em',
                    }}>
                      {t.name}
                    </div>
                    <div style={{
                      fontFamily: FM, fontSize: 10, letterSpacing: '.18em',
                      textTransform: 'uppercase', color: MUTE,
                      marginTop: 4,
                    }}>
                      {t.role} · {t.project}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div style={{
              marginTop: 56, paddingTop: 28, borderTop: `1px solid ${HAIR_2}`,
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              flexWrap: 'wrap', gap: 16,
            }}>
              <div style={{
                fontFamily: FM, fontSize: 11, letterSpacing: '.2em',
                color: MUTE, fontWeight: 500,
              }}>
                <span style={{ color: INK, fontWeight: 700 }}>0{active + 1}</span>
                {' / '}
                0{testimonials.length}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={prev} aria-label="Previous testimonial" style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: BG, border: `1px solid ${HAIR_2}`, color: INK,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'background 0.2s',
                }}>
                  <ArrowLeft size={14} />
                </button>
                <button onClick={next} aria-label="Next testimonial" style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: INK, border: 'none', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
