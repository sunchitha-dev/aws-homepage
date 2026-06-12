import { useState, useEffect, useRef } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery';
import { FONT, FONT_DISPLAY, CHARCOAL, GREY, FULL_GRADIENTS, WRAP, SDG_CARDS } from './shared';

export default function AboutSdgRecSection() {
  const [active, setActive] = useState(0);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const total = SDG_CARDS.length;
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, [total]);

  const getCardStyle = (idx) => {
    const diff = ((idx - active + total) % total);
    const normalized = diff > total / 2 ? diff - total : diff;
    const abs = Math.abs(normalized);
    const zIndex = total - abs;

    if (isMobile) {
      if (abs === 0) return { translateX: 0, translateZ: 40, rotateY: 0, opacity: 1, zIndex, scale: 1.08 };
      if (abs === 1) return {
        translateX: normalized > 0 ? 220 : -220, translateZ: -160,
        rotateY: normalized > 0 ? -15 : 15, opacity: 0.5, zIndex, scale: 0.85,
      };
      return { translateX: 0, translateZ: 0, rotateY: 0, opacity: 0, zIndex, scale: 0.7 };
    }

    if (abs === 0) return { translateX: 0, translateZ: 80, rotateY: 0, opacity: 1, zIndex, scale: 1.08 };
    if (abs === 1) return {
      translateX: normalized > 0 ? 400 : -400, translateZ: -200,
      rotateY: normalized > 0 ? -15 : 15, opacity: 0.7, zIndex, scale: 0.88,
    };
    if (abs === 2) return {
      translateX: normalized > 0 ? 720 : -720, translateZ: -400,
      rotateY: normalized > 0 ? -25 : 25, opacity: 0.35, zIndex, scale: 0.78,
    };
    return {
      translateX: normalized > 0 ? 1000 : -1000, translateZ: -600,
      rotateY: normalized > 0 ? -35 : 35, opacity: 0, zIndex, scale: 0.7,
    };
  };

  const handlePrev = () => { setActive((prev) => (prev - 1 + total) % total); };
  const handleNext = () => { setActive((prev) => (prev + 1) % total); };

  return (
    <section id="about-sdg" style={{ padding: '80px 0' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 52, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center' }}>
            <img
              src="/club-logo.png" alt="AWS SBG REC Logo"
              style={{ height: 56, width: 'auto', objectFit: 'contain', borderRadius: 10 }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: CHARCOAL, letterSpacing: '-0.02em' }}>
              ABOUT AWS SBG REC
            </h2>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY, maxWidth: 560 }}>
            Empowering the next generation of cloud innovators at Rajalakshmi Engineering College
          </p>
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 24,
          alignItems: 'center',
        }}>
          <div style={{
            position: 'relative',
            width: '100%', maxWidth: 1140,
            height: isMobile ? 420 : 460,
            perspective: isMobile ? 800 : 1200,
            overflow: 'visible',
          }}>
            <button
              onClick={handlePrev}
              aria-label="Previous card"
              style={{
                position: 'absolute', left: isMobile ? -16 : -56, top: '50%', transform: 'translateY(-50%)',
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(229,231,235,0.6)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 100, transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = CHARCOAL; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.8)'; e.currentTarget.style.color = CHARCOAL; }}
            >
              <span style={{ fontSize: 20, fontWeight: 700, color: 'inherit' }}>{"\u2039"}</span>
            </button>

            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              borderRadius: 24,
            }}>
              {SDG_CARDS.map((card, idx) => {
                const pos = getCardStyle(idx);
                const CardIcon = card.icon;
                const isActive = idx === active;

                return (
                  <div
                    key={card.id}
                    onClick={() => { setActive(idx); }}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: isMobile ? 280 : 380,
                      height: isMobile ? 340 : 400,
                      marginLeft: isMobile ? -140 : -190,
                      marginTop: isMobile ? -170 : -200,
                      borderRadius: 24,
                      cursor: 'pointer',
                      transformStyle: 'preserve-3d',
                      transform: `translateX(${pos.translateX}px) translateZ(${pos.translateZ}px) rotateY(${pos.rotateY}deg) scale(${pos.scale})`,
                      opacity: pos.opacity,
                      zIndex: pos.zIndex,
                      transition: 'transform 0.5s cubic-bezier(0.23,1,0.32,1), opacity 0.5s ease, scale 0.5s cubic-bezier(0.23,1,0.32,1)',
                      pointerEvents: pos.opacity === 0 ? 'none' : 'auto',
                      boxShadow: isActive ? '0 20px 60px rgba(0,0,0,0.15)' : '0 8px 24px rgba(0,0,0,0.06)',
                    }}
                  >
                    <div style={{
                      borderRadius: 24,
                      background: FULL_GRADIENTS[idx % 4],
                      border: isActive ? '2px solid rgba(0,95,102,0.3)' : '2px solid rgba(0,95,102,0.15)',
                      display: 'flex', flexDirection: 'column',
                      padding: '32px 28px', minHeight: '100%',
                    }}>
                      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                          <div style={{
                            width: 46, height: 46, borderRadius: 12,
                            background: FULL_GRADIENTS[idx % 4],
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            border: '1px solid rgba(229,231,235,0.4)',
                          }}>
                            <CardIcon size={22} color={CHARCOAL} />
                          </div>
                          <div>
                            <h4 style={{ fontFamily: FONT_DISPLAY, fontSize: 20, fontWeight: 700, color: CHARCOAL, margin: 0, lineHeight: 1.2 }}>
                              {card.title}
                            </h4>
                            <span style={{ fontFamily: FONT, fontSize: 13, color: GREY, fontWeight: 500 }}>
                              {idx + 1} of {total}
                            </span>
                          </div>
                        </div>
                        <p style={{ fontFamily: FONT, fontSize: 15, lineHeight: 1.7, color: CHARCOAL, margin: 0, flex: 1 }}>
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleNext}
              aria-label="Next card"
              style={{
                position: 'absolute', right: isMobile ? -16 : -56, top: '50%', transform: 'translateY(-50%)',
                width: 44, height: 44, borderRadius: '50%',
                background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(229,231,235,0.6)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 100, transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = CHARCOAL; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.8)'; e.currentTarget.style.color = CHARCOAL; }}
            >
              <span style={{ fontSize: 20, fontWeight: 700, color: 'inherit' }}>{"\u203A"}</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {SDG_CARDS.map((_, i) => (
              <button
                key={i}
                onClick={() => { setActive(i); }}
                style={{
                  width: i === active ? 28 : 10, height: 10, borderRadius: 9999,
                  background: i === active ? CHARCOAL : 'rgba(35,47,62,0.2)',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 0.3s ease-in-out',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
