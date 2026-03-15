import { useScrollProgress } from '../hooks/useScrollProgress';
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
  return (
    <>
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
