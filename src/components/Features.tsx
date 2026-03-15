import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SERVICE_IDS = ['vision', 'audio', 'chat', 'multilingual'];

function ServiceCard({ item, num, delay, serviceId }: {
  item: ReturnType<typeof useLanguage>['t']['services']['items'][0];
  num: string;
  delay: number;
  serviceId: string;
}) {
  const ref = useScrollReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`service-card reveal delay-${delay}`}>
      <div className="service-card-num">{num}</div>
      <div className="service-card-icon">{item.icon}</div>
      <div className="service-card-cat">{item.tag}</div>
      <h3 className="service-card-title">{item.title}</h3>
      <p className="service-card-desc">{item.description}</p>
      <Link to={`/service/${serviceId}`} className="service-card-link">
        {item.cta}
      </Link>
    </div>
  );
}

export default function Features() {
  const { t } = useLanguage();
  const headerRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="features" className="services">
      <div className="container">
        <div ref={headerRef} className="services-header">
          <div className="services-header-left">
            <span className="section-label reveal">{t.services.sectionLabel}</span>
            <h2 className="reveal delay-1">{t.services.title}</h2>
          </div>
          <p className="services-header-right reveal delay-2">{t.services.subtitle}</p>
        </div>
        <div className="services-grid">
          {t.services.items.map((item, i) => (
            <ServiceCard
              key={i}
              item={item}
              num={`0${i + 1}`}
              delay={i + 1}
              serviceId={SERVICE_IDS[i]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
