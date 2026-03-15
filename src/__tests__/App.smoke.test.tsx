import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeAll } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import App from '../App';
import { LanguageProvider } from '../context/LanguageContext';
import { CookieConsentProvider } from '../context/CookieConsentContext';
import ServiceDetailPage from '../pages/ServiceDetailPage';

// Mocks for jsdom
beforeAll(() => {
  window.IntersectionObserver = class MockIntersectionObserver {
    observe = () => null;
    unobserve = () => null;
    disconnect = () => null;
  } as unknown as typeof IntersectionObserver;
  window.scrollTo = () => {};
});

describe('App Smoke Test', () => {
  it('renders the App component without crashing', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('renders HomePage at / (root route)', () => {
    render(<App />);
    expect(screen.getByText(/世界を、/)).toBeInTheDocument();
  });

  it('renders ServiceDetailPage at /service/:id route', () => {
    render(
      <LanguageProvider>
        <CookieConsentProvider>
          <MemoryRouter initialEntries={['/service/vision']}>
            <Routes>
              <Route path="/service/:id" element={<ServiceDetailPage />} />
            </Routes>
          </MemoryRouter>
        </CookieConsentProvider>
      </LanguageProvider>
    );
    expect(screen.getByText(/VISION AI/)).toBeInTheDocument();
  });
});
