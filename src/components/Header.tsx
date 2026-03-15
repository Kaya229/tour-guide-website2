import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Language } from '../translations';
import { APP_URL } from '../config/site';

export default function Header() {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <div className="header-logo">
            <span>Tour</span> Guide for ALL
          </div>

          <nav className="header-nav">
            <a href="#features" onClick={(e) => { e.preventDefault(); scrollTo('features'); }}>
              {t.nav.features}
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo('how-it-works'); }}>
              {t.nav.howItWorks}
            </a>
            <a href="#showcase" onClick={(e) => { e.preventDefault(); scrollTo('showcase'); }}>
              {t.nav.download}
            </a>
            <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollTo('pricing'); }}>
              {t.nav.pricing}
            </a>
          </nav>

          <div className="header-actions">
            <div className="lang-switcher">
              {(['jp', 'en'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  className={`lang-btn${language === lang ? ' active' : ''}`}
                  onClick={() => setLanguage(lang)}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary header-cta"
            >
              {t.nav.tryApp}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
