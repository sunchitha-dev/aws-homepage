import React from 'react';
import { Mail, MapPin, ArrowUp } from 'lucide-react';
import ClubLogo from './ClubLogo';

// Local SVG brand icon definitions to bypass package export limitations
const LinkedinIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GithubIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Footer() {
  // Configurable contact information placeholders
  const contactInfo = {
    email: "info@cloudascend.edu",
    location: "Center for Innovation, Tech Campus",
    linkedin: "https://linkedin.com/company/cloud-ascend",
    instagram: "https://instagram.com/cloud-ascend",
    github: "https://github.com/cloud-ascend",
    copyrightYear: new Date().getFullYear(),
    clubName: "Cloud Ascend"
  };

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* Top Footer Section */}
        <div className="footer-top-grid">
          
          {/* Column 1: Brand & Desc */}
          <div className="footer-col brand-col">
            <ClubLogo light={true} className="footer-logo" />
            <p className="footer-desc mt-3">
              Inspiring the next generation of cloud developers. Build, test, and deploy on AWS 
              with a supportive peer community of student engineers.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col links-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#events">Upcoming Events</a></li>
              <li><a href="#gallery">Community Gallery</a></li>
              <li><a href="#roadmap">Cloud Promotion</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Info placeholders */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Contact Us</h4>
            <ul className="footer-contact-list">
              <li className="contact-item">
                <Mail size={18} className="contact-icon" />
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li className="contact-item">
                <MapPin size={18} className="contact-icon" />
                <span>{contactInfo.location}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social media & links */}
          <div className="footer-col social-col">
            <h4 className="footer-col-title">Connect</h4>
            <p className="footer-social-desc">
              Follow our social channels to get instant updates about bootcamps, workshops, and cloud credits.
            </p>
            <div className="footer-social-row">
              <a 
                href={contactInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon-btn"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
              <a 
                href={contactInfo.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon-btn"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a 
                href={contactInfo.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-icon-btn"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="footer-bottom-divider" />

        {/* Bottom Footer Section */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            &copy; {contactInfo.copyrightYear} Cloud Ascend. Powered by AWS Student Builder Group REC. All rights reserved. 
            AWS and the AWS Logo are trademarks of Amazon.com, Inc. or its affiliates.
          </p>
          
          {/* Scroll to Top */}
          <a href="#top" onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll to Top">
            <ArrowUp size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
