import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';

const STORAGE_KEY = 'cookie_consent';
const GA_ID = 'G-WX685Y78WL';

type ConsentStatus = 'pending' | 'accepted' | 'rejected';

interface CookieConsentContextType {
  status: ConsentStatus;
  accept: () => void;
  reject: () => void;
  showBanner: () => void;
  hideBanner: () => void;
  bannerVisible: boolean;
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined);

function loadGA4() {
  if (typeof window === 'undefined') return;
  if ((window as unknown as { __ga4Loaded?: boolean }).__ga4Loaded) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);

  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  function gtag(...args: unknown[]) { w.dataLayer.push(args); }
  gtag('js', new Date());
  gtag('config', GA_ID);

  (window as unknown as { __ga4Loaded?: boolean }).__ga4Loaded = true;
}

export const CookieConsentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<ConsentStatus>('pending');
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as ConsentStatus | null;
    if (stored === 'accepted' || stored === 'rejected') {
      setStatus(stored);
      if (stored === 'accepted') loadGA4();
    } else {
      setBannerVisible(true);
    }
  }, []);

  const accept = useCallback(() => {
    setStatus('accepted');
    setBannerVisible(false);
    localStorage.setItem(STORAGE_KEY, 'accepted');
    loadGA4();
  }, []);

  const reject = useCallback(() => {
    setStatus('rejected');
    setBannerVisible(false);
    localStorage.setItem(STORAGE_KEY, 'rejected');
  }, []);

  const showBanner = useCallback(() => setBannerVisible(true), []);
  const hideBanner = useCallback(() => setBannerVisible(false), []);

  return (
    <CookieConsentContext.Provider
      value={{ status, accept, reject, showBanner, hideBanner, bannerVisible }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const ctx = useContext(CookieConsentContext);
  if (ctx === undefined) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return ctx;
};
