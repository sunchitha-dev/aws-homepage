import { useState } from 'react';
import { motion } from 'framer-motion';
import { FONT, DARK, NEON } from './shared';

export default function GlowButton({ children, active = false, onClick, size = 'md', style = {}, disabled = false }) {
  const [h, setH] = useState(false);
  const glow = active || h;
  const fs = size === 'sm' ? 13 : size === 'lg' ? 16 : 16;
  const btnPad = size === 'sm' ? '8px 18px' : size === 'lg' ? '16px 36px' : '12px 28px';

  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <div
        style={{
          position: 'absolute', inset: -6, borderRadius: 16, background: NEON,
          filter: 'blur(18px)', zIndex: 0, pointerEvents: 'none',
          opacity: glow ? 1 : 0, transform: glow ? 'scale(1)' : 'scale(0.82)',
          transition: 'opacity 0.3s ease-out, transform 0.3s ease-out',
        }}
      />
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onMouseEnter={() => setH(true)}
        onMouseLeave={() => setH(false)}
        onClick={onClick}
        disabled={disabled}
        style={{
          position: 'relative', zIndex: 1, background: DARK, color: '#fff',
          border: 'none', borderRadius: 12, padding: btnPad, fontFamily: FONT,
          fontSize: fs, fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'all 0.3s ease-in-out', opacity: disabled ? 0.5 : 1, ...style,
        }}
      >
        {children}
      </motion.button>
    </div>
  );
}
