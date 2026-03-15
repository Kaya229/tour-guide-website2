import { useLanguage } from '../context/LanguageContext';
import { useCookieConsent } from '../context/CookieConsentContext';

const messages = {
  jp: {
    title: 'Cookieの使用について',
    description: '当サイトでは、サービス改善のためGoogle Analyticsを使用しています。利用状況の分析にはCookieを使用します。',
    accept: '同意する',
    reject: '拒否する',
    settings: 'Cookie設定',
  },
  en: {
    title: 'About Cookies',
    description: 'We use Google Analytics to improve our service. Cookies are used for usage analysis.',
    accept: 'Accept',
    reject: 'Reject',
    settings: 'Cookie Settings',
  },
};

export default function CookieConsentBanner() {
  const { language } = useLanguage();
  const { accept, reject, bannerVisible } = useCookieConsent();
  const t = messages[language === 'jp' ? 'jp' : 'en'];

  if (!bannerVisible) return null;

  return (
    <div className="cookie-banner" role="dialog" aria-label={t.title}>
      <div className="cookie-banner-inner">
        <div className="cookie-banner-content">
          <h3 className="cookie-banner-title">{t.title}</h3>
          <p className="cookie-banner-desc">{t.description}</p>
        </div>
        <div className="cookie-banner-actions">
          <button type="button" className="cookie-btn cookie-btn-reject" onClick={reject}>
            {t.reject}
          </button>
          <button type="button" className="cookie-btn cookie-btn-accept" onClick={accept}>
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
