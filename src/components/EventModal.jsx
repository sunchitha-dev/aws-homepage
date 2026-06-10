import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, X } from 'lucide-react';
import { AUTH_ROUTE } from '../config';

export default function EventModal({ event, isOpen, onClose }) {
  if (!isOpen || !event) return null;

  // Backdrop animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  // Modal content animation variants
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9, 
      y: 20,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div
      className="modal-backdrop"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
    >
      <motion.div
        className="modal-content glass-card"
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
      >
        {/* Close Icon Top-Right (Optional utility, we'll include it for good UX) */}
        <button className="modal-close-icon-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* 1. Event Cover Image */}
        <div className="modal-cover-wrapper">
          <img 
            src={event.image} 
            alt={event.title} 
            className="modal-cover-img"
            onError={(e) => {
              e.target.src = `https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80`;
            }}
          />
          <span className="modal-badge-overlay badge badge-mint">
            {event.type}
          </span>
        </div>

        <div className="modal-body">
          {/* 2. Event Title */}
          <h3 className="modal-title">{event.title}</h3>

          {/* 3. Short Description */}
          <p className="modal-description">{event.description}</p>

          {/* 4. Event Information Section */}
          <div className="modal-info-section">
            <h4 className="modal-info-title">Event Details</h4>
            <div className="modal-info-grid">
              <div className="modal-info-item">
                <Calendar size={18} className="modal-info-icon" />
                <div>
                  <span className="modal-info-label">Date</span>
                  <span className="modal-info-value">{event.date}</span>
                </div>
              </div>

              <div className="modal-info-item">
                <Clock size={18} className="modal-info-icon" />
                <div>
                  <span className="modal-info-label">Time</span>
                  <span className="modal-info-value">{event.time}</span>
                </div>
              </div>

              <div className="modal-info-item">
                <MapPin size={18} className="modal-info-icon" />
                <div>
                  <span className="modal-info-label">Venue</span>
                  <span className="modal-info-value">{event.venue}</span>
                </div>
              </div>

              <div className="modal-info-item">
                <Users size={18} className="modal-info-icon" />
                <div>
                  <span className="modal-info-label">Seats Available</span>
                  <span className="modal-info-value">{event.seatsLeft} spots left</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Action Section */}
        <div className="modal-action-section">
          <a href={AUTH_ROUTE} className="btn btn-primary modal-action-btn-primary" onClick={onClose}>
            Register Now
          </a>
          <button className="btn btn-outline modal-action-btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
