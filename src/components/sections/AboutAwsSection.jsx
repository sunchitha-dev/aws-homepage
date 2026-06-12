import { Globe, Shield, Database } from 'lucide-react';
import { FONT, FONT_DISPLAY, CHARCOAL, GREY, ORANGE, GLASS, WRAP } from './shared';

export default function AboutAwsSection() {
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
