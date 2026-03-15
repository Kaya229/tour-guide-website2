import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { CookieConsentProvider } from './context/CookieConsentContext';
import CookieConsentBanner from './components/CookieConsentBanner';
import StructuredData from './components/StructuredData';
import HomePage from './pages/HomePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import TokushoPage from './pages/TokushoPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPage from './pages/RefundPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <LanguageProvider>
      <CookieConsentProvider>
        <StructuredData />
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/service/:id" element={<ServiceDetailPage />} />
          <Route path="/legal/tokusho" element={<TokushoPage />} />
          <Route path="/legal/privacy" element={<PrivacyPage />} />
          <Route path="/legal/terms" element={<TermsPage />} />
          <Route path="/legal/refund" element={<RefundPage />} />
          <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
        <CookieConsentBanner />
      </CookieConsentProvider>
    </LanguageProvider>
  );
}

export default App;
