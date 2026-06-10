import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { AUTH_ROUTE, upcomingEvents } from '../config';

export default function Events({ onViewDetails }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 70, 
        damping: 15 
      } 
    }
  };

  // Helper to determine badge styling based on event type
  const getBadgeClass = (type) => {
    switch (type.toLowerCase()) {
      case 'workshop':
        return 'badge-teal';
      case 'hackathon':
        return 'badge-beige';
      case 'tech talk':
        return 'badge-mint';
      default:
        return 'badge-teal';
    }
  };

  return (
    <section id="events" className="events-section section-padding">
      <div className="container">
        
        {/* Section Header */}
        <div className="events-header">
          <span className="badge badge-teal">Get Involved</span>
          <h2 className="section-heading mt-2">Upcoming Events</h2>
          <p className="body-large section-subdesc">
            Secure your spot in our upcoming sessions. Grow your skills, connect with industry experts, 
            and build cool things on AWS.
          </p>
        </div>

        {/* Events Cards Grid */}
        <motion.div 
          className="events-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {upcomingEvents.map((event) => (
            <motion.div 
              key={event.id}
              className="event-card glass-card"
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                boxShadow: "var(--shadow-lg)",
                borderColor: "var(--primary-teal)"
              }}
            >
              {/* Cover Image at the top with overlay badge */}
              <div className="event-card-image-wrapper">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="event-card-img" 
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80`;
                  }}
                />
                <span className={`badge ${getBadgeClass(event.type)} event-card-badge-overlay`}>
                  {event.type}
                </span>
                <span className="badge badge-mint event-card-seats-overlay">
                  {event.seatsLeft} Seats Left
                </span>
              </div>

              {/* Card Body */}
              <div className="event-card-body">
                <h3 className="card-title event-title">{event.title}</h3>
                
                {/* Event details (Date / Location) */}
                <div className="event-meta">
                  <div className="meta-item">
                    <Calendar size={16} className="meta-icon" />
                    <span>{event.date} • {event.time}</span>
                  </div>
                  <div className="meta-item">
                    <MapPin size={16} className="meta-icon" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <p className="body-text event-desc">{event.description}</p>
              </div>

              {/* Dual CTA Buttons */}
              <div className="event-card-footer">
                <a href={AUTH_ROUTE} className="btn btn-primary event-cta-primary">
                  Register Now
                </a>
                <button 
                  onClick={() => onViewDetails(event)} 
                  className="btn btn-outline event-cta-secondary"
                >
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
