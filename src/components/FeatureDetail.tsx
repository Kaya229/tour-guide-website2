import { useLanguage } from '../context/LanguageContext';
import { useScrollReveal } from '../hooks/useScrollReveal';

function FDRow({ item, index }: {
  item: ReturnType<typeof useLanguage>['t']['featureDetail']['items'][0];
  index: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>();
  const isReverse = index % 2 !== 0;

  return (
    <div ref={ref} className={`fd-row${isReverse ? ' reverse' : ''}`}>
      <div className="fd-image reveal-clip">
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>
      <div className={`fd-content ${isReverse ? 'reveal-right' : 'reveal-left'}`}>
        <div className="fd-category">{item.category}</div>
        <span className="section-label">{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <ul className="fd-points">
          {item.points.map((pt, i) => (
            <li key={i}>{pt}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function FeatureDetail() {
  const { t } = useLanguage();

  return (
    <section className="feature-detail">
      {t.featureDetail.items.map((item, i) => (
        <FDRow key={i} item={item} index={i} />
      ))}
    </section>
  );
}
