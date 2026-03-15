import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HowItWorks() {
  const { t } = useLanguage();
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="how-it-works" className="how-it-works">
      <div className="container">
        <div ref={headerRef} className="how-header">
          <span className="section-label reveal">{t.howItWorks.sectionLabel}</span>
          <h2 className="reveal delay-1">{t.howItWorks.title}</h2>
          <p className="reveal delay-2">{t.howItWorks.subtitle}</p>
        </div>
        <div ref={gridRef} className="steps-grid">
          {t.howItWorks.steps.map((step, i) => (
            <div key={i} className={`step-card reveal delay-${i + 1}`}>
              <div className="step-icon">{step.icon}</div>
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
