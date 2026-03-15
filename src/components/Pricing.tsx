import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Pricing() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);
  const headerRef = useScrollReveal<HTMLDivElement>();
  const bodyRef = useScrollReveal<HTMLDivElement>();

  const tier = t.pricing.tiers[activeTab];

  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div ref={headerRef} className="pricing-header">
          <span className="section-label reveal">{t.pricing.sectionLabel}</span>
          <h2 className="reveal delay-1">{t.pricing.title}</h2>
          <p className="pricing-subtitle reveal delay-2">{t.pricing.subtitle}</p>
        </div>

        <div ref={bodyRef} className="pricing-body">
          <div className="pricing-tabs reveal delay-1">
            {t.pricing.tiers.map((tier, i) => (
              <button
                key={i}
                className={`pricing-tab${activeTab === i ? ' active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                <span className="pricing-tab-icon">{tier.icon}</span>
                {tier.label}
              </button>
            ))}
          </div>

          <p className="pricing-tier-note reveal delay-2">{tier.note}</p>

          <div className="pricing-plans reveal delay-3">
            {tier.plans.map((plan, i) => (
              <div key={i} className={`pricing-card${plan.badge ? ' pricing-card--featured' : ''}`}>
                {plan.badge && (
                  <span className="pricing-badge">{plan.badge}</span>
                )}
                <div className="pricing-card-duration">{plan.duration}</div>
                <div className="pricing-card-price">{plan.price}</div>
                <div className="pricing-card-per">{plan.perUnit}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
