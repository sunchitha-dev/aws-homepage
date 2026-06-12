import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useMediaQuery from '../../hooks/useMediaQuery';
import BorderGlow from '../BorderGlow';
import { FONT, FONT_DISPLAY, CHARCOAL, GREY, NEON, WRAP, JOURNEY_STAGES, JOURNEY_CONTENT } from './shared';

export default function JourneySection() {
  const [idx, setIdx] = useState(0);
  const [hovNode, setHovNode] = useState(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const stage = JOURNEY_STAGES[idx];
  const content = JOURNEY_CONTENT[idx];
  const StageIcon = stage.icon;

  return (
    <section id="journey" style={{ paddingTop: 110, paddingBottom: 80 }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: CHARCOAL, marginBottom: 10, letterSpacing: '-0.02em' }}>
            Your Journey with AWS SBG REC
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY }}>From beginner to cloud professional</p>
        </div>

        <div style={{
          display: 'flex', flexDirection: isMobile ? 'column' : 'row',
          gap: 32, alignItems: isMobile ? 'stretch' : 'stretch',
        }}>
          <BorderGlow
            backgroundColor="transparent"
            glowColor="330 100 60"
            glowIntensity={0.8}
            glowRadius={30}
            edgeSensitivity={20}
            coneSpread={30}
            borderRadius={24}
            colors={['rgb(80, 201, 153)', 'rgba(243, 179, 68, 0.974)', 'rgb(143, 255, 248)']}
            fillOpacity={0.15}
            style={{
              flex: isMobile ? 'none' : '1 1 78%',
              minWidth: isMobile ? 'auto' : 0,
              borderRadius: 24,
            }}
          >
            <div style={{
              background: '#FFFFFF', borderRadius: 24,
              border: '1px solid rgba(229,231,235,0.6)',
              padding: isMobile ? '40px 28px' : '52px 48px',
              position: 'relative', overflow: 'hidden',
            }}>
            <div style={{
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
              position: 'relative', marginBottom: 8,
            }}>
              {!isMobile && (
                <div style={{
                  position: 'absolute', top: 32, left: '4%', right: '4%',
                  display: 'flex', alignItems: 'center', pointerEvents: 'none', zIndex: 0,
                }}>
                  {JOURNEY_STAGES.slice(0, -1).map((_, i) => (
                    <div
                      key={`line-${i}`}
                      style={{
                        flex: 1, height: 2, borderRadius: 1,
                        background: i < idx
                          ? `linear-gradient(to right, ${JOURNEY_STAGES[i].color}88, ${JOURNEY_STAGES[i + 1].color}88)`
                          : 'rgba(229,231,235,0.8)',
                        transition: 'background 0.4s ease-in-out',
                      }}
                    />
                  ))}
                </div>
              )}
              {isMobile && (
                <div style={{
                  position: 'absolute', top: 32, left: 40, right: 40,
                  height: 2, borderRadius: 1, background: 'rgba(229,231,235,0.8)',
                  pointerEvents: 'none', zIndex: 0,
                }} />
              )}

              {JOURNEY_STAGES.map((s, i) => {
                const SIcon = s.icon;
                const isActive = idx === i;
                const isHov = hovNode === i;
                const showGlow = isActive || isHov;
                return (
                  <React.Fragment key={s.id}>
                    <button
                      onClick={() => setIdx(i)}
                      onMouseEnter={() => setHovNode(i)}
                      onMouseLeave={() => setHovNode(null)}
                      style={{
                        position: 'relative', display: 'flex', flexDirection: 'column',
                        alignItems: 'center', gap: 8, background: 'none', border: 'none',
                        cursor: 'pointer', padding: 0, zIndex: 2, flex: '0 0 auto',
                      }}
                    >
                      <div style={{ position: 'relative' }}>
                        <div
                          style={{
                            position: 'absolute', inset: -6, borderRadius: '50%',
                            background: NEON, opacity: showGlow ? 1 : 0,
                            transition: 'opacity 0.3s ease-in-out', zIndex: 0,
                            filter: 'blur(8px)',
                          }}
                        />
                        <div
                          style={{
                            position: 'relative', zIndex: 1, width: 64, height: 64,
                            borderRadius: '50%',
                            background: isActive ? s.color : 'rgba(255,255,255,1)',
                            border: isActive ? 'none' : '2px solid rgba(229,231,235,0.8)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.35s ease-in-out',
                            boxShadow: isActive ? `0 8px 24px ${s.color}30` : '0 2px 8px rgba(0,0,0,0.04)',
                          }}
                        >
                          {isActive && (
                            <div style={{
                              position: 'absolute', inset: -7, borderRadius: '50%',
                              border: `3px solid ${s.color}25`,
                              animation: 'pulse-ring 2s ease-in-out infinite',
                            }} />
                          )}
                          <SIcon size={26} color={isActive ? '#fff' : s.color} strokeWidth={isActive ? 2 : 1.8} />
                        </div>
                      </div>
                      <span style={{
                        fontFamily: FONT, fontSize: 14, fontWeight: isActive ? 700 : 500,
                        color: isActive ? CHARCOAL : GREY,
                        transition: 'color 0.3s ease-in-out', display: 'block', whiteSpace: 'nowrap',
                      }}>
                        {s.label}
                      </span>
                    </button>
                    {i < JOURNEY_STAGES.length - 1 && (
                      <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flex: '1 1 auto', paddingTop: 0, zIndex: 1,
                        margin: '0 6px',
                      }}>
                        <ArrowRight
                          size={18}
                          color={i < idx ? JOURNEY_STAGES[i + 1].color : 'rgba(229,231,235,0.8)'}
                          style={{ transition: 'color 0.3s ease-in-out', flexShrink: 0 }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div style={{
              display: 'flex', justifyContent: 'space-between',
              marginTop: 4, padding: '0 2%',
            }}>
              {JOURNEY_STAGES.map((s) => (
                <span key={s.id} style={{
                  fontFamily: FONT, fontSize: 12, textAlign: 'center',
                  color: GREY, flex: '0 0 auto', width: 64,
                }}>
                  {s.sub}
                </span>
              ))}
            </div>
          </div>
          </BorderGlow>

          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column',
            justifyContent: 'center',
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                style={{
                  background: `linear-gradient(135deg, ${stage.color}18, ${stage.color}30)`,
                  borderRadius: 24, padding: isMobile ? '28px 24px' : '36px 32px',
                  border: `2px solid ${stage.color}30`,
                  boxShadow: `0 12px 30px -4px ${stage.color}15, 0 4px 12px -2px ${stage.color}10`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                    background: `${stage.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <StageIcon size={26} color={stage.color} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: 22, fontWeight: 700, color: CHARCOAL, margin: 0 }}>
                      {content.title}
                    </h3>
                    <span style={{ fontFamily: FONT, fontSize: 13, color: GREY }}>
                      Step {idx + 1} of {JOURNEY_STAGES.length}
                    </span>
                  </div>
                </div>
                <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.8, color: CHARCOAL, margin: 0 }}>
                  {content.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 36 }}>
          {JOURNEY_STAGES.map((s, i) => (
            <div
              key={s.id} onClick={() => setIdx(i)}
              style={{
                height: 10, borderRadius: 5, cursor: 'pointer',
                transition: 'all 0.3s ease-in-out',
                width: idx === i ? 32 : 10,
                background: idx === i ? s.color : 'rgba(229,231,235,0.45)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
