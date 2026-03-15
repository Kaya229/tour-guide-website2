import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { servicePages } from '../translations';
import type { Language } from '../translations';
import PageSEO from '../components/PageSEO';
import { ServiceStructuredData } from '../components/StructuredData';
import Footer from '../components/Footer';
import type { ServicePageT } from '../translations';
import { SITE_URL, APP_URL } from '../config/site';

function ServiceNotFound({ language }: { language: Language }) {
  const isJp = language === 'jp';
  return (
    <div className="detail-not-found">
      <h1>{isJp ? 'ページが見つかりません' : 'Page not found'}</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        {isJp ? '指定されたサービスは存在しません。' : 'The requested service does not exist.'}
      </p>
      <Link to="/">{isJp ? '← TOPに戻る' : '← Back to Top'}</Link>
    </div>
  );
}

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { language } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // 空のIDや不正なパスはTOPへリダイレクト
  if (!id || id.trim() === '') {
    return <Navigate to="/" replace />;
  }

  const data: ServicePageT | undefined = servicePages[language as Language]?.[id];
  if (!data) return <ServiceNotFound language={language as Language} />;

  const serviceUrl = `${SITE_URL}/service/${id}`;

  return (
    <div className="detail-page">
      <PageSEO
        title={data.heroTitle.replace(/\n/g, ' ')}
        description={data.heroDesc}
        image={data.heroImage}
        path={`/service/${id}`}
      />
      <ServiceStructuredData
        name={data.heroTitle.replace(/\n/g, ' ')}
        description={data.heroDesc}
        image={data.heroImage}
        url={serviceUrl}
      />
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
              href={APP_URL}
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
              href={APP_URL}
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
