import { motion } from 'motion/react'

const INK = '#0a0a0a'
const HAIR = 'rgba(10,10,10,0.06)'
const ACCENT = '#6366f1'
const FD = "'Plus Jakarta Sans','Inter',sans-serif"

interface Props {
  words?: string[]
  speed?: number
  background?: string
}

const DEFAULT_WORDS = [
  'Dashboards', 'IoT Tools', 'Logistics Platforms', 'Design Systems',
  'B2B SaaS', 'Mobile Apps', 'Enterprise Software', 'Field Operations',
  'Data Visualization', 'Workflow Engines',
]

export function MarqueeRibbon({ words = DEFAULT_WORDS, speed = 42, background = '#ffffff' }: Props) {
  const loop = [...words, ...words]
  return (
    <section style={{
      padding: '32px 0', background,
      borderTop: `1px solid ${HAIR}`, borderBottom: `1px solid ${HAIR}`,
      overflow: 'hidden', position: 'relative',
    }}>
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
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
