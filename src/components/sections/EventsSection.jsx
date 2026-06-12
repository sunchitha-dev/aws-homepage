import { useState } from 'react';
import { CalendarDays, Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { FONT, FONT_DISPLAY, CHARCOAL, GREY, GREY_DARK, ORANGE, FULL_GRADIENTS, WRAP, EVENTS_DATA } from './shared';

export default function EventsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [phase, setPhase] = useState('idle');

  const cycleTo = (targetIdx) => {
    if (phase !== 'idle') return;
    setPhase('exiting');
    setTimeout(() => {
      setActiveIdx(targetIdx);
      setPhase('entering');
      setTimeout(() => setPhase('idle'), 400);
    }, 400);
  };

  const handleFrontClick = () => {
    cycleTo((activeIdx + 1) % EVENTS_DATA.length);
  };

  const handleBackClick = (targetIdx) => {
    cycleTo(targetIdx);
  };

  const activeEvent = EVENTS_DATA[activeIdx];
  const total = EVENTS_DATA.length;

  return (
    <section id="events" style={{ padding: '60px 0 80px' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: CHARCOAL, letterSpacing: '-0.02em', marginBottom: 10 }}>
            EVENTS
          </h2>
          <div style={{ width: 60, height: 3, background: 'linear-gradient(to right, #FF9900, #232F3E)', borderRadius: 2, margin: '0 auto 10px' }} />
          <p style={{ fontFamily: FONT, fontSize: 18, color: GREY, maxWidth: 440, margin: '0 auto' }}>
            Join our workshops, community days, and certification bootcamps
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 300, height: 380, flexShrink: 0 }}>
            {EVENTS_DATA.map((event, i) => {
              let relativeIndex = (i - activeIdx + total) % total;
              const isFront = relativeIndex === 0;

              const yOffset = isFront ? 0 : -relativeIndex * 8;
              const xOffset = isFront ? 0 : relativeIndex * 3;
              const scaleBehind = isFront ? 1 : 1 - relativeIndex * 0.02;
              const zIndex = total - relativeIndex;

              let transform;
              if (isFront && phase === 'exiting') {
                transform = 'translateX(-360px) scale(0.8) rotate(-8deg)';
              } else if (isFront && phase === 'entering') {
                transform = 'translateX(40px) scale(0.92)';
              } else if (isFront) {
                transform = 'translateX(0) scale(1)';
              } else {
                transform = `translateY(${yOffset}px) translateX(${xOffset}px) scale(${scaleBehind})`;
              }

              return (
                <div
                  key={event.id}
                  onClick={() => {
                    if (isFront) {
                      handleFrontClick();
                    } else {
                      handleBackClick(i);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    borderRadius: 18,
                    overflow: 'hidden',
                    background: '#fff',
                    border: isFront ? '2px solid rgba(255,153,0,0.3)' : '1px solid rgba(229,231,235,0.6)',
                    boxShadow: isFront
                      ? '0 25px 60px rgba(0,0,0,0.15), 0 8px 20px rgba(0,0,0,0.08)'
                      : '0 4px 12px rgba(0,0,0,0.06)',
                    transform,
                    transition: 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)',
                    zIndex,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <img
                    src={event.poster}
                    alt={event.title}
                    draggable={false}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div style={{
            flex: '1 1 340px',
            maxWidth: 440,
            background: FULL_GRADIENTS[activeIdx % 4],
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: 22,
            border: '2px solid rgba(0,95,102,0.15)',
            boxShadow: '0 16px 48px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.03)',
            padding: '36px 32px',
            display: 'flex',
            flexDirection: 'column',
            transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
          }}>

            <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 24, fontWeight: 700, color: CHARCOAL, marginBottom: 14 }}>
              {activeEvent.title}
            </h3>
            <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.7, color: GREY_DARK, marginBottom: 22, flex: 1 }}>
              {activeEvent.description}
            </p>
            <div style={{
              display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 18,
              borderTop: '1px solid rgba(229,231,235,0.35)', marginBottom: 24,
            }}>
              {[
                { icon: CalendarDays, text: activeEvent.date },
                { icon: Clock, text: activeEvent.time },
                { icon: MapPin, text: activeEvent.location },
                { icon: Users, text: `${activeEvent.attendees} attendees` },
              ].map(({ icon: Ic, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: GREY_DARK }}>
                  <Ic size={16} color={ORANGE} />
                  <span style={{ fontFamily: FONT }}>{text}</span>
                </div>
              ))}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); }}
              style={{
                width: '100%', padding: '12px 22px', fontSize: 15, fontWeight: 600,
                fontFamily: FONT, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: '#232F3E', color: '#fff', display: 'inline-flex', alignItems: 'center',
                justifyContent: 'center', gap: 8,
                transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), background 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              onTouchStart={(e) => { e.currentTarget.style.transform = 'scale(1.03)'; }}
              onTouchEnd={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              Register Now <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 28 }}>
          {EVENTS_DATA.map((_, i) => (
            <button
              key={i}
              onClick={() => cycleTo(i)}
              style={{
                width: i === activeIdx ? 28 : 10,
                height: 10,
                borderRadius: 5,
                border: 'none',
                cursor: 'pointer',
                background: i === activeIdx ? '#FF9900' : 'rgba(35,47,62,0.2)',
                transition: 'all 0.35s cubic-bezier(0.23, 1, 0.32, 1)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
