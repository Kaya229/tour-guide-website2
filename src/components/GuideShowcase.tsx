import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GuideShowcase() {
  const { t } = useLanguage();
  const headerRef = useScrollReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' });
  };

  return (
    <section id="showcase" className="guide-showcase">
      <div className="container">
        <div ref={headerRef} className="showcase-header">
          <div className="showcase-header-inner">
            <div>
              <span className="section-label reveal">{t.guideShowcase.sectionLabel}</span>
              <h2 className="reveal delay-1">{t.guideShowcase.title}</h2>
            </div>
            <p className="reveal delay-2">{t.guideShowcase.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="showcase-track-wrap">
          <div ref={trackRef} className="showcase-track">
            {t.guideShowcase.cards.map((card, i) => (
              <div key={i} className="showcase-card">
                <div className="showcase-card-image">
                  <img src={card.image} alt={card.title} loading="lazy" />
                </div>
                <div className="showcase-card-body">
                  <div className="showcase-card-cat">{card.tag}</div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="showcase-nav">
          <button className="showcase-nav-btn" onClick={() => scroll('left')} aria-label="Previous">
            ←
          </button>
          <button className="showcase-nav-btn" onClick={() => scroll('right')} aria-label="Next">
            →
          </button>
        </div>
      </div>
    </section>
  );
}
