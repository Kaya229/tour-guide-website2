import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';
import { APP_URL } from '../config/site';

export default function Footer() {
  const { t } = useLanguage();
  const { showBanner } = useCookieConsent();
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
              {t.footer.productLinks.map((link, i) => {
                const href = link.useAppUrl ? APP_URL : (link.href.startsWith('#') ? `/${link.href}` : link.href);
                const isExternal = link.useAppUrl || link.href.startsWith('http');
                return (
                <li key={i}>
                  <a
                    href={href}
                    {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              );
              })}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.legalTitle}</h4>
            <ul className="footer-links">
              {t.footer.legalLinks.map((link, i) => (
                <li key={i}>
                  {link.internal ? (
                    <Link to={link.href}>{link.label}</Link>
                  ) : (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  )}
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
          <button type="button" className="footer-cookie-link" onClick={showBanner}>
            {t.footer.cookieSettings}
          </button>
          <span className="footer-badge">Tour Guide for ALL</span>
        </div>
      </div>
    </footer>
  );
}
