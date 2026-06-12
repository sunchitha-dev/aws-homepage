import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';

const HeaderNav = lazy(() => import('./sections/HeaderNav'));
const JourneySection = lazy(() => import('./sections/JourneySection'));
const AboutAwsSection = lazy(() => import('./sections/AboutAwsSection'));
const AboutSdgRecSection = lazy(() => import('./sections/AboutSdgRecSection'));
const EventsSection = lazy(() => import('./sections/EventsSection'));
const GallerySection = lazy(() => import('./sections/GallerySection'));

const FONT = "'Inter', system-ui, sans-serif";

function SectionLoader() {
  return (
    <div style={{
      minHeight: 200,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: FONT,
      color: '#5A6577',
      fontSize: 14,
    }}>
      Loading...
    </div>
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
      <div className="gradient-container" style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', borderRadius: 0, opacity: 0.3 }}>
        <div className="gradient-overlay" />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="Navigation">
            <HeaderNav activeSection={activeSection} onNavigate={handleNavigate} />
          </ErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="Journey">
            <JourneySection />
          </ErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="About AWS">
            <AboutAwsSection />
          </ErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="About AWS SBG REC">
            <AboutSdgRecSection />
          </ErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="Events">
            <EventsSection />
          </ErrorBoundary>
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
          <ErrorBoundary sectionName="Gallery">
            <GallerySection />
          </ErrorBoundary>
        </Suspense>
      </div>
    </div>
  );
}
