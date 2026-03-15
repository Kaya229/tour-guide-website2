import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollProgress } from '../hooks/useScrollProgress';
import PageSEO from '../components/PageSEO';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Statement from '../components/Statement';
import Features from '../components/Features';
import FeatureDetail from '../components/FeatureDetail';
import HowItWorks from '../components/HowItWorks';
import GuideShowcase from '../components/GuideShowcase';
import Pricing from '../components/Pricing';
import AppDownload from '../components/AppDownload';
import Footer from '../components/Footer';

export default function HomePage() {
  const progress = useScrollProgress();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <PageSEO
        title="AIカメラで世界を解き明かす旅のコンパニオン"
        description="カメラをかざすだけで、目の前の建物・景色・看板をAIがリアルタイムで解説。プロのガイドが隣にいるような旅体験を、すべての人に。"
        path="/"
      />
      <div id="scroll-progress" style={{ width: `${progress}%` }} />
      <Header />
      <main>
        <Hero />
        <Statement />
        <Features />
        <FeatureDetail />
        <HowItWorks />
        <GuideShowcase />
        <Pricing />
        <AppDownload />
      </main>
      <Footer />
    </>
  );
}
