import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { servicePages } from '../translations';
import type { Language } from '../translations';
import Footer from '../components/Footer';
import type { ServicePageT } from '../translations';

function NotFound() {
  return (
    <div className="detail-not-found">
      <h1>Page not found</h1>
      <Link to="/">← Back to Top</Link>
    </div>
  );
}

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  const data: ServicePageT | undefined = id ? servicePages[language as Language]?.[id] : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) return <NotFound />;

  return (
    <div className="detail-page">
      {/* ── Header ── */}
      <header className="detail-header">
        <div className="container">
          <div className="detail-header-inner">
            <Link to="/" className="detail-back">
              ← {data.backLabel}
            </Link>
            <div className="detail-header-logo">
              <span>Tour</span> Guide for ALL
            </div>
            <a
              href="https://tour-guide-app-ten.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-red detail-header-cta"
            >
              {data.ctaBtn}
            </a>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="detail-hero">
        <div className="detail-hero-bg" style={{ backgroundImage: `url(${data.heroImage})` }} />
        <div className="detail-hero-overlay" />
        <div className="container">
          <div className="detail-hero-content">
            <div className="detail-hero-tag">
              <span className="detail-hero-icon">{data.icon}</span>
              <span>{data.tag}</span>
            </div>
            <h1 className="detail-hero-title">
              {data.heroTitle.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </h1>
            <p className="detail-hero-desc">{data.heroDesc}</p>
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="detail-about">
        <div className="container">
          <div className="detail-about-inner">
            <p className="detail-section-label">{data.aboutLabel}</p>
            <h2 className="detail-about-title">{data.aboutTitle}</h2>
            <p className="detail-about-body">{data.aboutBody}</p>
          </div>
        </div>
      </section>

      {/* ── Key Features ── */}
      <section className="detail-features">
        <div className="container">
          <p className="detail-section-label">{data.featuresLabel}</p>
          <h2 className="detail-features-title">{data.featuresTitle}</h2>
          <div className="detail-features-grid">
            {data.features.map((f, i) => (
              <div key={i} className="detail-feature-card">
                <div className="detail-feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="detail-steps">
        <div className="container">
          <p className="detail-section-label">{data.stepsLabel}</p>
          <h2 className="detail-steps-title">{data.stepsTitle}</h2>
          <div className="detail-steps-grid">
            {data.steps.map((step, i) => (
              <div key={i} className="detail-step">
                <div className="detail-step-num">{step.num}</div>
                <div className="detail-step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="detail-cta">
        <div className="container">
          <div className="detail-cta-inner">
            <h2>{data.ctaTitle}</h2>
            <p>{data.ctaDesc}</p>
            <a
              href="https://tour-guide-app-ten.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="download-cta-btn"
            >
              {data.ctaBtn} <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
