import { ReactNode, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { GlowingEffect } from "./glowing-effect";

export const BentoGrid = ({ children, style }: { children?: ReactNode; style?: React.CSSProperties }) => (
  <div className="bento-grid" style={style}>
    {children}
  </div>
);

export const BentoGridItem = ({
  title, description, header, icon, onClick, colSpan = 1,
}: {
  title?: string | ReactNode;
  description?: string | ReactNode;
  header?: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
  colSpan?: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springCfg = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), springCfg);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), springCfg);
  const lightX = useTransform(mx, [-0.5, 0.5], ['0%', '100%']);
  const lightY = useTransform(my, [-0.5, 0.5], ['0%', '100%']);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      data-col={colSpan}
      style={{
        gridColumn: `span ${colSpan}`,
        position: 'relative',
        borderRadius: 16,
        padding: 2,
        perspective: 1200,
      }}
    >
      <GlowingEffect borderWidth={2} spread={80} proximity={100} color="rgba(99,102,241,1)" />

      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = 'var(--border)';
          el.style.background = 'var(--bg1)';
          reset();
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = 'var(--border2)';
          el.style.background = 'var(--bg2)';
        }}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 14,
          border: '1px solid var(--border)',
          background: 'var(--bg1)',
          overflow: 'hidden',
          height: '100%',
          transition: 'border-color 0.3s, background 0.3s',
          zIndex: 2,
          rotateX: rotX,
          rotateY: rotY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {/* Cursor-tracking sheen */}
        <motion.div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: useTransform(
              [lightX, lightY],
              ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(99,102,241,0.10), transparent 60%)`
            ),
            mixBlendMode: 'screen',
            zIndex: 3,
          }}
        />

        {header && <div style={{ width: '100%', transform: 'translateZ(24px)' }}>{header}</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '20px 24px', flex: 1, transform: 'translateZ(30px)' }}>
          {icon && <div>{icon}</div>}
          {title && (
            <div style={{ fontFamily: "'Plus Jakarta Sans','Inter',sans-serif", fontWeight: 700, fontSize: 18, color: 'var(--text)', letterSpacing: '-0.01em', lineHeight: 1.3 }}>
              {title}
            </div>
          )}
          {description && (
            <div className="portfolio-desc" style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 300, color: '#71717a', lineHeight: 1.7 }}>
              {description}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
