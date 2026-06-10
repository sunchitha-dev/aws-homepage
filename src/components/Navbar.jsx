import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ClubLogo from './ClubLogo';
import { AUTH_ROUTE } from '../config';

export default function Navbar({ isDarkMode, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple scroll spy to highlight active nav link
      const sections = ['home', 'about', 'events', 'gallery', 'roadmap'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Logo Brand */}
          <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="navbar-logo-link">
            <ClubLogo light={false} />
          </a>

          {/* Desktop Navigation links */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {['home', 'about', 'events', 'gallery', 'roadmap'].map((sec) => (
                <li key={sec} className="nav-item">
                  <a
                    href={`#${sec}`}
                    onClick={(e) => handleNavClick(e, sec)}
                    className={`nav-link ${activeSection === sec ? 'nav-link-active' : ''}`}
                  >
                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Action buttons */}
          <div className="navbar-actions">
            {/* Light/Dark Toggle */}
            <button 
              onClick={toggleTheme} 
              className="theme-toggle-btn"
              aria-label="Toggle Light/Dark Theme"
            >
              {isDarkMode ? <Sun size={20} className="sun-icon" /> : <Moon size={20} className="moon-icon" />}
            </button>

            {/* Login / Sign Up redirect button */}
            <a href={AUTH_ROUTE} className="btn btn-primary btn-nav-login">
              Login / Sign Up <ArrowRight size={16} />
            </a>

            {/* Hamburger Button */}
            <button 
              className="hamburger-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav-menu glass-card"
          >
            <div className="mobile-nav-links">
              {['home', 'about', 'events', 'gallery', 'roadmap'].map((sec) => (
                <a
                  key={sec}
                  href={`#${sec}`}
                  onClick={(e) => handleNavClick(e, sec)}
                  className={`mobile-nav-link ${activeSection === sec ? 'mobile-active' : ''}`}
                >
                  {sec.charAt(0).toUpperCase() + sec.slice(1)}
                </a>
              ))}
              <div className="mobile-menu-divider" />
              <div className="mobile-menu-actions">
                <button onClick={toggleTheme} className="mobile-theme-toggle">
                  {isDarkMode ? (
                    <>
                      <Sun size={20} /> Use Light Mode
                    </>
                  ) : (
                    <>
                      <Moon size={20} /> Use Dark Mode
                    </>
                  )}
                </button>
                <a href={AUTH_ROUTE} className="btn btn-primary mobile-login-btn">
                  Login / Sign Up
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
