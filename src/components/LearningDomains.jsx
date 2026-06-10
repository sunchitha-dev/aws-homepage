import React from 'react';
import { learningDomainsData } from '../config';

export default function LearningDomains() {
  // Split domains into two rows for a more dynamic dual-track marquee experience
  const halfLength = Math.ceil(learningDomainsData.length / 2);
  const row1 = learningDomainsData.slice(0, halfLength);
  const row2 = learningDomainsData.slice(halfLength);

  // Duplicate arrays to ensure seamless infinite looping scroll
  const row1Doubled = [...row1, ...row1, ...row1];
  const row2Doubled = [...row2, ...row2, ...row2];

  // Helper to assign brand colors strictly from the approved palette
  // 1: Primary Teal outline
  // 2: Mint background with Teal text
  // 3: Beige background with Charcoal text
  // 4: Subtle Teal solid background with White text
  const getTagStyleClass = (index) => {
    const styles = [
      'domain-tag-teal-outline',
      'domain-tag-mint-bg',
      'domain-tag-beige-bg',
      'domain-tag-teal-solid'
    ];
    return styles[index % styles.length];
  };

  return (
    <section className="domains-section section-padding">
      <div className="container">
        {/* Section Header */}
        <div className="domains-header">
          <span className="badge badge-teal">Learning Scope</span>
          <h2 className="section-heading mt-2">Cloud Learning Domains</h2>
          <p className="body-large section-subdesc">
            Explore the diverse range of cloud technologies and domains you can master through the 
            activities and resources hosted on the Cloud Ascend platform.
          </p>
        </div>
      </div>

      {/* Marquee Scroller Containers */}
      <div className="marquee-wrapper">
        {/* Row 1: Leftward Scrolling Track */}
        <div className="marquee-track-container track-left">
          <div className="marquee-track">
            {row1Doubled.map((domain, index) => (
              <div 
                key={`r1-${index}`} 
                className={`domain-tag ${getTagStyleClass(index)}`}
              >
                {domain}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Scrolling Track */}
        <div className="marquee-track-container track-right mt-4">
          <div className="marquee-track">
            {row2Doubled.map((domain, index) => (
              <div 
                key={`r2-${index}`} 
                className={`domain-tag ${getTagStyleClass(index + 2)}`}
              >
                {domain}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
