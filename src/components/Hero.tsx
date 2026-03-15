import { useLanguage } from '../context/LanguageContext';
import { ChevronDown } from 'lucide-react';
import { APP_URL } from '../config/site';

export default function Hero() {
  const { t } = useLanguage();

  const scrollDown = () => {
    document.getElementById('statement')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="container">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-line" />
              <span>{t.hero.subtitle}</span>
            </div>
            <h1 className="hero-title">
              {t.hero.title}
              <span className="accent">{t.hero.titleAccent}</span>
            </h1>
            <p className="hero-desc">{t.hero.description}</p>
            <div className="hero-actions">
              <a
                href={APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t.hero.cta1}
              </a>
              <button className="btn btn-outline" onClick={scrollDown}>
                {t.hero.cta2}
              </button>
            </div>
          </div>

          <div className="hero-phone-wrap">
            <div className="hero-phone">
              <img src="/images/feature_vision.png" alt="Tour Guide for ALL app" />
            </div>
          </div>
        </div>
      </div>

      <button className="hero-scroll-indicator" onClick={scrollDown} aria-label="Scroll down">
        <div className="hero-scroll-line" />
        <ChevronDown size={16} color="rgba(255,255,255,0.35)" />
      </button>
    </section>
  );
}
