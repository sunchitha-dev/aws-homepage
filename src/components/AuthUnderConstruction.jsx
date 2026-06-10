import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Shield, Lock, Cpu, Cloud } from 'lucide-react';
import ClubLogo from './ClubLogo';

export default function AuthUnderConstruction({ onNavigateHome }) {
  // Go back action
  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      onNavigateHome();
    }
  };

  return (
    <div className="auth-under-construction-page">
      {/* Top Navbar Header (Branding only for premium feel) */}
      <header className="auth-header-bar">
        <div className="container auth-header-container">
          <a href="#home" onClick={(e) => { e.preventDefault(); onNavigateHome(); }} className="navbar-logo-link">
            <ClubLogo light={false} />
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="auth-main-content">
        <div className="container auth-content-container">
          
          {/* Left Side: Modern illustration & Brand Highlights */}
          <motion.div 
            className="auth-visual-section"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="illustration-wrapper glass-card">
              {/* Premium Vector SVG Illustration with subtle animations */}
              <svg 
                viewBox="0 0 400 320" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="vector-illustration"
              >
                {/* Defs for gradients */}
                <defs>
                  <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent-mint)" />
                    <stop offset="100%" stopColor="var(--primary-teal)" stopOpacity="0.4" />
                  </linearGradient>
                  <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--primary-teal)" />
                    <stop offset="100%" stopColor="#00737A" />
                  </linearGradient>
                </defs>

                {/* Background grid dots representing network connections */}
                <g opacity="0.25">
                  <circle cx="50" cy="50" r="2" fill="var(--primary-teal)" />
                  <circle cx="150" cy="50" r="2" fill="var(--primary-teal)" />
                  <circle cx="250" cy="50" r="2" fill="var(--primary-teal)" />
                  <circle cx="350" cy="50" r="2" fill="var(--primary-teal)" />
                  <circle cx="100" cy="150" r="2" fill="var(--primary-teal)" />
                  <circle cx="200" cy="150" r="2" fill="var(--primary-teal)" />
                  <circle cx="300" cy="150" r="2" fill="var(--primary-teal)" />
                  <circle cx="150" cy="250" r="2" fill="var(--primary-teal)" />
                  <circle cx="250" cy="250" r="2" fill="var(--primary-teal)" />
                </g>

                {/* Animated connecting circuit lines */}
                <path d="M 120,160 L 200,160 L 200,220" stroke="var(--primary-teal)" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
                <path d="M 280,160 L 200,160" stroke="var(--primary-teal)" strokeWidth="2" strokeDasharray="4 4" opacity="0.4" />
                
                {/* Central Base Shield Circle */}
                <circle cx="200" cy="160" r="90" fill="var(--color-bg-sec)" stroke="var(--color-border)" strokeWidth="1" />

                {/* Cloud Node representing AWS (top-left) */}
                <g className="float-animation">
                  <rect x="70" y="80" width="80" height="48" rx="12" fill="var(--glass-bg)" stroke="var(--color-border)" strokeWidth="1" />
                  <Cloud x="95" y="92" size={24} color="var(--primary-teal)" />
                </g>

                {/* Tech chip node (bottom-right) */}
                <g className="float-animation-delayed">
                  <rect x="250" y="200" width="80" height="48" rx="12" fill="var(--glass-bg)" stroke="var(--color-border)" strokeWidth="1" />
                  <Cpu x="278" y="212" size={24} color="var(--primary-teal)" />
                </g>

                {/* Core Security Lock node (center) */}
                <g className="float-animation">
                  <circle cx="200" cy="160" r="36" fill="url(#shieldGrad)" />
                  <Lock x="188" y="148" size={24} color="#FFFFFF" />
                </g>

                {/* Surrounding concentric orbit lines */}
                <circle cx="200" cy="160" r="105" stroke="var(--primary-teal)" strokeWidth="1" strokeDasharray="6 8" opacity="0.2" />
              </svg>
            </div>
          </motion.div>

          {/* Right Side: Message & CTAs */}
          <motion.div 
            className="auth-text-section"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="auth-badge-row">
              <span className="badge badge-mint">Upcoming Feature</span>
              <span className="badge badge-teal">Secure Access</span>
            </div>

            <h1 className="auth-title">Authentication Portal Under Development</h1>
            
            <p className="body-large auth-message">
              We're polishing the final stages of the Cloud Ascend student portal, including encrypted authentication, 
              personalized roadmap progress trackers, and direct workshop registration systems.
            </p>

            {/* Feature highlights list */}
            <div className="auth-feature-list">
              <div className="auth-feature-item">
                <div className="feature-bullet">
                  <Shield size={16} />
                </div>
                <div>
                  <h4 className="feature-bullet-title">REC Institutional Login</h4>
                  <p className="body-text">Seamless onboarding using university credentials.</p>
                </div>
              </div>

              <div className="auth-feature-item">
                <div className="feature-bullet">
                  <Cpu size={16} />
                </div>
                <div>
                  <h4 className="feature-bullet-title">Personalized Student Workspace</h4>
                  <p className="body-text">Track your AWS cloud quests, scores, and workshop sign-ups.</p>
                </div>
              </div>
            </div>

            {/* Action Buttons Row */}
            <div className="auth-action-row">
              <button onClick={handleGoBack} className="btn btn-outline auth-btn-secondary">
                <ArrowLeft size={18} /> Go Back
              </button>
              
              <button onClick={onNavigateHome} className="btn btn-primary auth-btn-primary">
                <Home size={18} /> Return Home
              </button>
            </div>

          </motion.div>

        </div>
      </main>

      {/* Footer Branding placeholder */}
      <footer className="auth-footer-bar">
        <div className="container">
          <p className="body-text text-center">
            &copy; {new Date().getFullYear()} AWS Student Builder Group REC. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
