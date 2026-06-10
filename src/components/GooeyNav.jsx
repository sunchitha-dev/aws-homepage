import { useRef, useState, useCallback, useEffect } from 'react';
import './GooeyNav.css';

const GooeyNav = ({
  items,
  onNavigate,
}) => {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const getActiveIndex = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let closest = 0;
      let closestDist = Infinity;
      items.forEach((item, index) => {
        const id = item.id === 'home' ? 'journey' : item.id;
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elTop = rect.top + window.scrollY;
        const dist = Math.abs(elTop - scrollMid);
        if (dist < closestDist) {
          closestDist = dist;
          closest = index;
        }
      });
      return closest;
    };

    const onScroll = () => {
      const idx = getActiveIndex();
      setActiveIndex(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  const handleClick = useCallback((e, index) => {
    e.preventDefault();
    setActiveIndex(index);
    const targetId = items[index].id === 'home' ? 'journey' : items[index].id;
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (onNavigate) onNavigate(items[index].id);
  }, [onNavigate, items]);

  return (
    <div className="gooey-nav-container" ref={containerRef}>
      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li
              key={item.id || index}
              className={`nav-item${activeIndex === index ? ' active' : ''}`}
            >
              <a href={`#${item.id}`} onClick={(e) => handleClick(e, index)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default GooeyNav;
