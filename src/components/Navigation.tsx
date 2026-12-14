import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

interface Props { theme?: 'dark' | 'light'; onToggleTheme?: () => void }

const links = [
  { label: 'Work',         href: '#portfolio'  },
  { label: 'Principles',   href: '#principles' },
  { label: 'Career',       href: '#experience' },
  { label: 'Testimonials', href: '#about'      },
  { label: 'Contact',      href: '#contact'    },
]

const INK = '#0a0a0a'
const BODY = '#404040'
const MUTE = '#737373'
const HAIR = 'rgba(10,10,10,0.06)'
const HAIR_2 = 'rgba(10,10,10,0.10)'
const ACCENT = '#6366f1'
const FD = "'Plus Jakarta Sans','Inter',sans-serif"
const FM = "'Geist Mono','Space Mono',monospace"

export function Navigation(_props: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    const fn = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('resize', fn)
    return () => window.removeEventListener('resize', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, open ? 300 : 0)
  }

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          background: scrolled ? 'rgba(255,255,255,0.78)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
          borderBottom: scrolled ? `1px solid ${HAIR}` : '1px solid transparent',
          transition: 'background 0.3s, border-color 0.3s',
          paddingLeft: 'clamp(16px,4vw,32px)',
          paddingRight: 'clamp(16px,4vw,32px)',
        }}
      >
        <div style={{
          maxWidth: 1280, margin: '0 auto',
          paddingTop: scrolled ? 14 : 20,
          paddingBottom: scrolled ? 14 : 20,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'padding 0.3s',
        }}>
          {/* Logo */}
          <button
            onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
          >
            <img
              src="/Color logo.svg"
              alt="Harshad Parkar"
              style={{ height: scrolled ? 28 : 32, width: 'auto', display: 'block', transition: 'height 0.3s', flexShrink: 0 }}
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex" style={{ alignItems: 'center', gap: 4 }}>
            {links.map(l => (
              <button
                key={l.label}
                onClick={() => go(l.href)}
                style={{
                  padding: '8px 14px',
                  fontFamily: FM, fontSize: 10, letterSpacing: '.22em',
                  textTransform: 'uppercase', color: BODY, fontWeight: 600,
                  background: 'none', border: 'none', cursor: 'pointer',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = INK }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = BODY }}
              >
                {l.label}
              </button>
            ))}

            <motion.button
              onClick={() => go('#contact')}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              style={{
                marginLeft: 12,
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '10px 18px', borderRadius: 100,
                background: INK, color: '#fff', border: 'none',
                fontFamily: FD, fontWeight: 600, fontSize: 12, cursor: 'pointer',
              }}>
              Let's connect <ArrowUpRight size={12} />
            </motion.button>
          </nav>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(v => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex md:hidden"
            style={{
              width: 44, height: 44, borderRadius: 8,
              background: open ? INK : 'transparent',
              color: open ? '#fff' : INK,
              border: `1px solid ${HAIR_2}`,
              alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}>
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: 'rgba(255,255,255,0.96)',
              backdropFilter: 'blur(20px)',
              display: 'flex', flexDirection: 'column',
              padding: '100px clamp(16px,5vw,32px) 40px',
            }}>
            {links.map((l, i) => (
              <motion.button
                key={l.label}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.06 }}
                onClick={() => go(l.href)}
                style={{
                  textAlign: 'left',
                  padding: '20px 0', borderBottom: `1px solid ${HAIR}`,
                  fontFamily: FD, fontWeight: 700, fontSize: 'clamp(24px,7vw,32px)' as any,
                  color: INK, letterSpacing: '-0.02em',
                  background: 'none', border: 'none', cursor: 'pointer',
                }}>
                {l.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              onClick={() => go('#contact')}
              style={{
                marginTop: 32,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '16px 24px', borderRadius: 100,
                background: INK, color: '#fff', border: 'none',
                fontFamily: FD, fontWeight: 600, fontSize: 14, cursor: 'pointer',
              }}>
              Let's connect <ArrowUpRight size={14} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
