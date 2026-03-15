import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLanguage } from '../context/LanguageContext';

export default function Statement() {
  const { t } = useLanguage();
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="statement" className="statement">
      <div className="container">
        <div ref={ref} className="statement-inner">
          <p className="statement-label reveal">{t.statement.label}</p>
          <h2 className="statement-text reveal delay-1">
            {t.statement.text}
            <span className="highlight">{t.statement.highlight}</span>
          </h2>
          <p className="statement-sub reveal delay-2">{t.statement.sub}</p>
        </div>
      </div>
    </section>
  );
}
