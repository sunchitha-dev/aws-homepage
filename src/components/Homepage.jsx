import React from 'react';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Cloud, Building2, CalendarDays, Image as ImageIcon,
  LogIn, UserPlus, Server, Database, Globe, Shield, Cpu,
  MapPin, Clock, Users, Award,
  Menu, X, ArrowRight, Target,
  Lightbulb, GraduationCap, Briefcase, BadgeCheck, Rocket,
} from 'lucide-react';
import GooeyNav from './GooeyNav';
import BorderGlow from './BorderGlow';

function useMediaQuery(q) {
  const [m, setM] = useState(() => {
    if (typeof window !== 'undefined') return window.matchMedia(q).matches;
    return false;
  });
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = (e) => setM(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, [q]);
  return m;
}

const FONT = "'Inter', system-ui, sans-serif";
const FONT_DISPLAY = "'Outfit', sans-serif";
const DARK = '#161d26';
const CHARCOAL = '#232F3E';
const GREY = '#5A6577';
const GREY_DARK = '#4A5568';
const NEON = 'linear-gradient(to right, #FF007F, #FFDD00)';
const ORANGE = '#FF9900';

const CARD_GRADIENTS = [
  'linear-gradient(135deg, rgba(0, 115, 187, 0.004), rgba(255, 153, 0, 0.005))',
  'linear-gradient(135deg, rgba(0, 115, 187, 0.004), rgba(29, 129, 2, 0.005))',
  'linear-gradient(135deg, rgba(255, 153, 0, 0.004), rgba(35, 47, 62, 0.005))',
  'linear-gradient(135deg, rgba(29, 129, 2, 0.004), rgba(0, 115, 187, 0.005))',
];

const FULL_GRADIENTS = [
  'linear-gradient(135deg, rgba(0, 115, 187, 0.1), rgba(255, 153, 0, 0.15))',
  'linear-gradient(135deg, rgba(0, 115, 187, 0.1), rgba(29, 129, 2, 0.15))',
  'linear-gradient(135deg, rgba(255, 153, 0, 0.1), rgba(35, 47, 62, 0.15))',
  'linear-gradient(135deg, rgba(29, 129, 2, 0.1), rgba(0, 115, 187, 0.15))',
];

const GLASS = {
  background: 'rgba(255,255,255,0.40)',
  backdropFilter: 'blur(48px)',
  WebkitBackdropFilter: 'blur(48px)',
  border: '1px solid rgba(255,255,255,0.60)',
  boxShadow: '0 16px 48px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.03)',
};

const WRAP = { maxWidth: 1200, margin: '0 auto', padding: '0 32px' };

const NAV_LINKS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about-aws', label: 'About AWS', icon: Cloud },
  { id: 'about-sdg', label: 'About AWS SBG REC', icon: Building2 },
  { id: 'events', label: 'Events', icon: CalendarDays },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
];

const JOURNEY_STAGES = [
  { id: 'home', icon: UserPlus, label: 'Beginner', sub: 'Cloud Basics', color: '#06B6D4' },
  { id: 'about-aws', icon: GraduationCap, label: 'Learner', sub: 'AWS Services', color: '#22C55E' },
  { id: 'about-sdg', icon: Briefcase, label: 'Builder', sub: 'Real Projects', color: '#F59E0B' },
  { id: 'events', icon: BadgeCheck, label: 'Certified', sub: 'AWS Credentials', color: '#8B5CF6' },
  { id: 'gallery', icon: Rocket, label: 'Expert', sub: 'Cloud Leader', color: '#F43F5E' },
];

const JOURNEY_CONTENT = [
  { title: 'Beginner', description: 'Start your cloud journey with AWS fundamentals. Learn core concepts, explore the AWS console, and build a solid foundation in cloud computing basics.' },
  { title: 'Learner', description: 'Dive deeper into AWS services. Master compute, storage, database, and networking services through hands-on labs and real-world scenarios.' },
  { title: 'Builder', description: 'Apply your knowledge to build real projects. Design and deploy cloud solutions, work with infrastructure as code, and develop serverless applications.' },
  { title: 'Certified', description: 'Validate your skills with industry-recognized AWS certifications. Prepare for and earn credentials that demonstrate your cloud expertise to employers.' },
  { title: 'Expert', description: 'Mentor others, lead projects and launch your cloud career with confidence. Guide the next generation of cloud practitioners.' },
];

const SDG_CARDS = [
  { id: 'aim', title: 'Aim of AWS SBG REC', description: 'To cultivate a vibrant ecosystem of student cloud practitioners at Rajalakshmi Engineering College by providing structured learning pathways, hands-on labs, and industry mentorship.', icon: Target },
  { id: 'purpose', title: 'Purpose', description: 'Bridge the gap between academic curriculum and industry demands by equipping students with real-world cloud skills, fostering innovation, and building a talent pipeline for the cloud-first future.', icon: Lightbulb },
  { id: 'cert-1', title: 'AWS Cloud Practitioner', description: 'Guided preparation for the AWS Cloud Practitioner certification \u2014 the foundational credential validating cloud fluency and core AWS service knowledge for REC students.', icon: Award },
  { id: 'cert-2', title: 'AWS Solutions Architect', description: 'Advanced certification pathway enabling students to design distributed systems on AWS with hands-on labs, architecture workshops, and practice examinations.', icon: Server },
  { id: 'cert-3', title: 'AWS Developer Associate', description: 'Specialized track focusing on developing, deploying, and debugging cloud-native applications on AWS. Students gain proficiency in SDKs, CI/CD, and serverless architectures.', icon: Cpu },
];

const EVENTS_DATA = [
  { id: 1, title: 'Cloud Foundations Workshop', date: 'March 15, 2026', time: '10:00 AM \u2014 1:00 PM', location: 'Seminar Hall A', attendees: 120, description: 'An introductory deep-dive into AWS core services, cloud architecture principles, and hands-on console navigation for beginners.', tag: 'Workshops', poster: '/poster 1.jpeg' },
  { id: 2, title: 'Community Day: Build-a-Thon', date: 'March 28, 2026', time: '9:00 AM \u2014 5:00 PM', location: 'Innovation Lab', attendees: 200, description: 'Full-day collaborative building event where teams prototype cloud solutions addressing real campus challenges using AWS services.', tag: 'Community Day', poster: '/poster 2.jpeg' },
  { id: 3, title: 'Serverless Architecture Masterclass', date: 'April 5, 2026', time: '2:00 PM \u2014 5:00 PM', location: 'Computer Lab 3', attendees: 80, description: 'Advanced session covering AWS Lambda, API Gateway, DynamoDB, and Step Functions for building scalable serverless applications.', tag: 'Workshops', poster: '/poster 3.jpeg' },
  { id: 4, title: 'Certification Bootcamp', date: 'April 12, 2026', time: '10:00 AM \u2014 4:00 PM', location: 'Auditorium', attendees: 150, description: 'Intensive exam preparation workshop for AWS Cloud Practitioner and Solutions Architect Associate certifications.', tag: 'Community Day', poster: '/poster 4.jpeg' },
];

const GALLERY_ITEMS = [
  { id: 1, src: '/pic 1 aws.jpeg', alt: 'Cloud Workshop Session', category: 'Workshops' },
  { id: 2, src: '/pic 2 aws.jpeg', alt: 'Hackathon Build Session', category: 'Workshops' },
  { id: 3, src: '/pic 3 aws.jpeg', alt: 'Community Meetup', category: 'Community Day' },
  { id: 4, src: '/pic 4 aws.jpeg', alt: 'Hands-on Lab', category: 'Community Day' },
  { id: 6, src: '/pic 6 aws.jpeg', alt: 'Panel Discussion', category: 'Community Day' },
  { id: 7, src: '/pic 7 aws.jpeg', alt: 'Community Event', category: 'Community Day' },
];

const GALLERY_FILTERS = ['All', 'Workshops', 'Community Day'];

function GlowButton({ children, active = false, onClick, size = 'md', style = {}, disabled = false }) {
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

function HeaderNav({ activeSection, onNavigate }) {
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

function JourneySection() {
  const [idx, setIdx] = useState(0);
  const [hovNode, setHovNode] = useState(null);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const stage = JOURNEY_STAGES[idx];
  const content = JOURNEY_CONTENT[idx];
  const StageIcon = stage.icon;

  return (
    <section id="journey" style={{ paddingTop: 110, paddingBottom: 80 }}>
      <div style={WRAP}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 40, fontWeight: 800, color: CHARCOAL, marginBottom: 10, letterSpacing: '-0.02em' }}>
            Your Journey with AWS SBG REC
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY }}>From beginner to cloud professional</p>
        </div>

        {/* Side-by-Side Dashboard Layout */}
        <div style={{
          display: 'flex', flexDirection: isMobile ? 'column' : 'row',
          gap: 32, alignItems: isMobile ? 'stretch' : 'stretch',
        }}>
          {/* Left Column — Solid White Timeline Card */}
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
            {/* Timeline Track */}
            <div style={{
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
              position: 'relative', marginBottom: 8,
            }}>
              {/* Connecting path line (desktop) */}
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

              {/* Milestone Nodes */}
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

            {/* Sub-labels below track */}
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

          {/* Right Column — Interactive Explanation Panel */}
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

        {/* Dot Indicators */}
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

function AboutAwsSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  return (
    <section id="about-aws" style={{ padding: '80px 0' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 52, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'center' }}>
            <img
              src="/aws-logo.png" alt="AWS Logo"
              style={{ height: 56, width: 'auto', objectFit: 'contain', borderRadius: 10 }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: CHARCOAL, letterSpacing: '-0.02em' }}>
              ABOUT AWS
            </h2>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY, maxWidth: 560 }}>
            The world's most comprehensive cloud platform powering millions of businesses worldwide
          </p>
        </div>
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 40,
          alignItems: 'center',
        }}>
          <div style={{
            width: '100%', maxWidth: 1140, padding: '44px 48px', borderRadius: 24,
            background: 'linear-gradient(135deg, rgba(0, 115, 187, 0.1), rgba(255, 153, 0, 0.15))',
            border: '2px solid rgba(0,95,102,0.15)',
            boxShadow: '0 12px 30px -4px rgba(0,95,102,0.05), 0 4px 12px -2px rgba(0,95,102,0.03)',
          }}>
            <p style={{ fontFamily: FONT, fontSize: 17, lineHeight: 1.9, color: CHARCOAL }}>
              Amazon Web Services (AWS) is the world's most comprehensive and broadly adopted cloud platform, offering over 200 fully featured services from data centers globally. Organizations of every size and across every industry — from fast-growing startups to large enterprises and leading government agencies — are using AWS to lower costs, increase agility, and accelerate innovation at unprecedented scale.
            </p>
            <p style={{ fontFamily: FONT, fontSize: 17, lineHeight: 1.9, color: CHARCOAL, marginTop: 20 }}>
              AWS provides a massive portfolio of compute, storage, database, analytics, networking, machine learning, artificial intelligence, Internet of Things, security, and application services that enable students, developers, and enterprises to move faster, lower IT costs, and scale applications effortlessly. From virtual servers and containers to fully managed serverless functions, AWS offers the flexibility to build virtually anything imaginable.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 36, flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { icon: Globe, label: 'Global Infrastructure' },
                { icon: Shield, label: 'Enterprise Security' },
                { icon: Database, label: '200+ Services' },
              ].map(({ icon: Ic, label }) => (
                <div key={label} style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '10px 18px',
                  borderRadius: 12, ...GLASS,
                }}>
                  <Ic size={16} color={ORANGE} />
                  <span style={{ fontFamily: FONT, fontSize: 15, fontWeight: 600, color: CHARCOAL }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSdgRecSection() {
  const [active, setActive] = useState(0);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const total = SDG_CARDS.length;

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

  const handlePrev = () => setActive((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActive((prev) => (prev + 1) % total);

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
            {/* Left Arrow */}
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

            {/* Cards Container */}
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
                    onClick={() => setActive(idx)}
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

            {/* Right Arrow */}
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

          {/* Dot Indicators */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            {SDG_CARDS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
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

function EventsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | exiting | entering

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
          {/* LEFT: Stacked Poster Cards */}
          <div style={{ position: 'relative', width: 300, height: 380, flexShrink: 0 }}>
            {EVENTS_DATA.map((event, i) => {
              let relativeIndex = (i - activeIdx + total) % total;
              const isFront = relativeIndex === 0;

              const yOffset = isFront ? 0 : -relativeIndex * 8;
              const xOffset = isFront ? 0 : relativeIndex * 3;
              const scaleBehind = isFront ? 1 : 1 - relativeIndex * 0.02;
              const zIndex = total - relativeIndex;

              let transform = '';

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

          {/* RIGHT: Content Card */}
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
            <span style={{
              display: 'inline-block', padding: '5px 14px', borderRadius: 9999,
              background: '#232F3E', color: '#fff',
              fontFamily: FONT, fontSize: 13, fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.06em',
              marginBottom: 18, alignSelf: 'flex-start',
            }}>
              {activeEvent.tag}
            </span>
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

        {/* Dot indicators */}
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

function GallerySection() {
  const [filter, setFilter] = useState('All');
  const items = useMemo(() => (
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter)
  ), [filter]);

  return (
    <section id="gallery" style={{ padding: '80px 0 140px' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: CHARCOAL, letterSpacing: '-0.02em', marginBottom: 10 }}>
            GALLERY
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY, maxWidth: 460, margin: '0 auto' }}>
            Moments from our workshops, community days, and collaborative sessions
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 44 }}>
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '10px 22px', fontSize: 15, fontWeight: 600,
                fontFamily: FONT, borderRadius: 12, cursor: 'pointer',
                background: filter === f ? '#232F3E' : 'rgba(35,47,62,0.85)',
                color: '#fff',
                border: 'none',
                transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), background 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
              onTouchStart={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; }}
              onTouchEnd={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              {f}
            </button>
          ))}
        </div>
        <div
          key={filter}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 22, animation: 'fadeIn 0.4s ease-in-out',
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              style={{
                borderRadius: 18, overflow: 'hidden', ...GLASS,
                cursor: 'pointer', aspectRatio: '4 / 3', position: 'relative',
                transition: 'transform 0.3s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
              onTouchStart={(e) => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.2)'; }}
              onTouchEnd={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <img
                src={item.src} alt={item.alt} loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

export default function Homepage() {
  const [activeSection, setActiveSection] = useState('home');
  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId === 'home' ? 'journey' : sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    const map = { journey: 'home', 'about-aws': 'about-aws', 'about-sdg': 'about-sdg', events: 'events', gallery: 'gallery' };
    const obs = [];
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const o = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(map[id]); },
        { threshold: 0.15, rootMargin: '-68px 0px -45% 0px' }
      );
      o.observe(el);
      obs.push(o);
    });
    return () => obs.forEach((o) => o.disconnect());
  }, []);

  return (
    <div style={{ position: 'relative', background: '#FFFFFF', minHeight: '100vh', fontFamily: FONT, overflow: 'hidden' }}>
      {/* Animated Hero Gradient Background */}
      <div className="gradient-container" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', borderRadius: 0, opacity: 0.3 }}>
        <div className="gradient-overlay" />
      </div>
      {/* Content above spectral canvas */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <HeaderNav activeSection={activeSection} onNavigate={handleNavigate} />
        <JourneySection />
        <AboutAwsSection />
        <AboutSdgRecSection />
        <EventsSection />
        <GallerySection />
      </div>
    </div>
  );
}
