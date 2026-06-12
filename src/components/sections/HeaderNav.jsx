import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, LogIn } from 'lucide-react';
import useMediaQuery from '../../hooks/useMediaQuery';
import GooeyNav from '../GooeyNav';
import GlowButton from './GlowButton';
import { FONT, CHARCOAL, GLASS, NEON, NAV_LINKS } from './shared';

export default function HeaderNav({ activeSection, onNavigate }) {
  const isMobile = useMediaQuery('(max-width: 900px)');
  const [mobileOpen, setMobileOpen] = useState(false);

  const gooeyItems = NAV_LINKS.map((link) => ({ id: link.id, label: link.label }));

  return (
    <>
      {!isMobile && (
        <nav
          style={{
            position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)',
            zIndex: 200, display: 'flex', alignItems: 'center', gap: 8,
            padding: '8px 28px 8px 24px', borderRadius: 12,
            background: 'rgba(255,255,255,0.50)',
            backdropFilter: 'blur(48px)', WebkitBackdropFilter: 'blur(48px)',
            border: '1px solid rgba(255,255,255,0.60)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.03)',
            maxWidth: 'calc(100vw - 16px)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer',
              paddingRight: 12, borderRight: '1px solid rgba(229,231,235,0.5)',
              flexShrink: 0,
            }}
            onClick={() => onNavigate('home')}
          >
            <img src="/club-logo.png" alt="AWS SBG REC" style={{ height: 32, width: 'auto', objectFit: 'contain', borderRadius: 8 }} onError={(e) => { e.target.style.display = 'none'; }} />
            <span style={{ fontFamily: FONT, fontSize: 16, fontWeight: 700, color: CHARCOAL, whiteSpace: 'nowrap' }}>
              AWS SBG REC
            </span>
          </div>
          <GooeyNav
            items={gooeyItems}
            onNavigate={onNavigate}
          />
          <div style={{ display: 'flex', gap: 8, paddingLeft: 20, borderLeft: '1px solid rgba(229,231,235,0.5)', flexShrink: 0 }}>
            <GlowButton size="sm" onClick={() => {}}><LogIn size={14} /> Login</GlowButton>
          </div>
        </nav>
      )}

      {isMobile && (
        <header
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
            ...GLASS, padding: '0 20px', height: 60,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => onNavigate('home')}>
            <img src="/club-logo.png" alt="AWS SBG REC" style={{ height: 32, width: 'auto', objectFit: 'contain', borderRadius: 8 }} onError={(e) => { e.target.style.display = 'none'; }} />
            <span style={{ fontFamily: FONT, fontSize: 16, fontWeight: 700, color: CHARCOAL }}>AWS SBG REC</span>
          </div>
          <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: CHARCOAL }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </header>
      )}

      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed', top: 60, left: 12, right: 12, zIndex: 200,
              borderRadius: 20, overflow: 'hidden',
              background: 'rgba(255,255,255,0.70)', backdropFilter: 'blur(48px)', WebkitBackdropFilter: 'blur(48px)',
              border: '1px solid rgba(255,255,255,0.50)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.12)',
            }}
          >
            <div style={{ padding: '16px 20px 20px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { onNavigate(link.id); setMobileOpen(false); }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '12px 14px',
                    background: activeSection === link.id ? NEON : 'transparent', border: 'none',
                    borderRadius: 10, cursor: 'pointer', fontFamily: FONT, fontSize: 16,
                    fontWeight: activeSection === link.id ? 600 : 400,
                    color: activeSection === link.id ? '#fff' : CHARCOAL,
                    transition: 'all 0.3s ease-in-out',
                  }}
                >
                  <link.icon size={17} />{link.label}
                </button>
              ))}
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <GlowButton size="sm" onClick={() => {}} style={{ flex: 1 }}><LogIn size={14} /> Login</GlowButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
