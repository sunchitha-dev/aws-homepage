import { useMemo } from 'react';
import { FONT, FONT_DISPLAY, CHARCOAL, GREY, WRAP, GALLERY_ITEMS } from './shared';
import CircularGallery from '../CircularGallery';

export default function GallerySection() {
  const galleryItems = useMemo(() => (
    GALLERY_ITEMS.map((item) => ({
      image: item.src,
      text: {
        category: item.category,
        title: item.title,
        date: item.date,
      },
    }))
  ), []);

  return (
    <section id="gallery" style={{ padding: '80px 0 40px' }}>
      <div style={WRAP}>
        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontSize: 44, fontWeight: 800, color: CHARCOAL, letterSpacing: '-0.02em', marginBottom: 10 }}>
            GALLERY
          </h2>
          <p style={{ fontFamily: FONT, fontSize: 20, color: GREY, maxWidth: 460, margin: '0 auto' }}>
            Moments from our workshops, community days, and collaborative sessions
          </p>
        </div>
      </div>
      <CircularGallery
        items={galleryItems}
        bend={2.5}
        textColor="#ffffff"
        borderRadius={0.035}
        autoScrollSpeed={0.8}
      />
    </section>
  );
}
