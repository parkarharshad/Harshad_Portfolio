import { motion } from 'motion/react'
import { ArrowUpRight, Mail, Linkedin, Globe, ArrowRight } from 'lucide-react'

/* Editorial tokens */
const BG = '#ffffff'
const SURFACE = '#fafafa'
const INK = '#0a0a0a'
const BODY = '#404040'
const MUTE = '#737373'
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

const links = [
  { icon: Mail,     label: 'Email',    value: 'parkarharshad11@gmail.com',  href: 'mailto:parkarharshad11@gmail.com' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/harshad-parkar', href: 'https://www.linkedin.com/in/harshad-parkar-28b105173/' },
  { icon: Globe,    label: 'Behance',  value: 'behance.net/harshadparkar',  href: 'https://behance.net/harshadparkar' },
]

export function Contact() {
  return (
    <section id="contact" style={{
      padding: 'clamp(80px,12vw,180px) clamp(16px,5vw,32px) clamp(60px,8vw,100px)',
      background: SURFACE, borderTop: `1px solid ${HAIR}`,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Eyebrow */}
        <motion.div {...fade()} style={{
          fontFamily: FM, fontSize: 11, letterSpacing: '.28em',
          textTransform: 'uppercase', color: ACCENT, marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <motion.span
            initial={{ width: 0 }} whileInView={{ width: 24 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            style={{ display: 'inline-block', height: 1, background: ACCENT }}
          />
          Get in touch
        </motion.div>

        <div style={{ overflow: 'hidden', marginBottom: 28 }}>
          <motion.h2
            initial={{ y: '105%' }} whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease }}
            style={{
              fontFamily: FD, fontWeight: 700,
              fontSize: 'clamp(38px,6vw,80px)', color: INK,
              letterSpacing: '-0.045em', lineHeight: 1, margin: 0,
              maxWidth: 1100,
            }}>
            Let's build something{' '}
            <span style={{ color: ACCENT, fontStyle: 'italic', fontWeight: 400 }}>great</span> together.
          </motion.h2>
        </div>

        <motion.p {...fade(0.14)} style={{
          fontFamily: FB, fontSize: 'clamp(15px,1.3vw,18px)',
          color: BODY, lineHeight: 1.6, fontWeight: 300,
          maxWidth: 580, margin: '0 0 48px',
        }}>
          Open to full-time roles and selective freelance projects. Based in Pune, India —
          happy to work with teams across timezones.
        </motion.p>

        {/* Primary CTA row */}
        <motion.div {...fade(0.2)} style={{
          display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 64,
        }} className="r-contact-cta">
          <motion.a
            href="mailto:parkarharshad11@gmail.com"
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: INK, color: '#fff', border: 'none',
              padding: '16px 26px', borderRadius: 100,
              fontFamily: FD, fontWeight: 600, fontSize: 14,
              textDecoration: 'none',
            }}>
            Start a conversation <ArrowRight size={15} />
          </motion.a>
          <motion.a
            href="/resume.pdf" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: 'transparent', color: INK,
              border: `1px solid ${HAIR_2}`,
              padding: '16px 26px', borderRadius: 100,
              fontFamily: FD, fontWeight: 600, fontSize: 14,
              textDecoration: 'none',
            }}>
            Download résumé <ArrowUpRight size={15} />
          </motion.a>
        </motion.div>

        {/* Contact channels */}
        <motion.div {...fade(0.28)} style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16,
        }} className="r-contact-grid">
          {links.map((l, i) => {
            const Icon = l.icon
            return (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease }}
                style={{
                  position: 'relative',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  gap: 24, padding: 24,
                  background: BG, border: `1px solid ${HAIR_2}`, borderRadius: 18,
                  textDecoration: 'none', minHeight: 160, overflow: 'hidden',
                }}>
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 12,
                    background: ACCENT_SOFT, color: ACCENT,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={18} />
                  </div>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%',
                    background: SURFACE, border: `1px solid ${HAIR_2}`, color: INK,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <ArrowUpRight size={13} />
                  </div>
                </div>
                <div>
                  <div style={{
                    fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
                    textTransform: 'uppercase', color: MUTE, fontWeight: 600,
                    marginBottom: 8,
                  }}>
                    {l.label}
                  </div>
                  <div style={{
                    fontFamily: FD, fontWeight: 600, fontSize: 14,
                    color: INK, letterSpacing: '-0.01em',
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {l.value}
                  </div>
                </div>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Footer */}
        <div style={{
          marginTop: 96, paddingTop: 32, borderTop: `1px solid ${HAIR_2}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 16,
        }}>
          <div style={{
            fontFamily: FM, fontSize: 11, letterSpacing: '.2em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 500,
          }}>
            © 2025 Harshad Parkar · Product Designer
          </div>
          <div style={{
            fontFamily: FM, fontSize: 11, letterSpacing: '.2em',
            textTransform: 'uppercase', color: MUTE, fontWeight: 500,
          }}>
            Pune · India · IST
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) {
          .r-contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .r-contact-cta { flex-direction: column !important; }
          .r-contact-cta > * { width: 100% !important; justify-content: center !important; }
        }
      `}</style>
    </section>
  )
}
