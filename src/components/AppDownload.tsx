import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { APP_URL } from '../config/site';

export default function AppDownload() {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="download" className="app-download">
      <div className="container">
        <div ref={ref} className="download-inner">
          <span className="section-label reveal">{t.appDownload.sectionLabel}</span>
          <h2 className="reveal delay-1">{t.appDownload.title}</h2>
          <p className="reveal delay-2">{t.appDownload.subtitle}</p>
          <div className="download-actions reveal delay-3">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="download-cta-btn"
            >
              {t.appDownload.cta}
              <span className="arrow">→</span>
            </a>
            <p className="download-note">{t.appDownload.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
