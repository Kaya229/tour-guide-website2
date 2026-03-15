import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <span>Tour</span> Guide for ALL
            </div>
            <p className="footer-desc">{t.footer.description}</p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.productTitle}</h4>
            <ul className="footer-links">
              {t.footer.productLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.techTitle}</h4>
            <ul className="footer-tech-list">
              {t.footer.techItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright.replace('2025', String(year))}</span>
          <span className="footer-badge">Tour Guide for ALL</span>
        </div>
      </div>
    </footer>
  );
}
