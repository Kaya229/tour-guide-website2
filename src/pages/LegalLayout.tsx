import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface LegalLayoutProps {
  title: string;
  children: ReactNode;
}

export default function LegalLayout({ title, children }: LegalLayoutProps) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="container">
          <Link to="/" className="legal-back">← TOPに戻る</Link>
          <h1 className="legal-title">{title}</h1>
        </div>
      </header>
      <main className="legal-main">
        <div className="container">
          <div className="legal-content">{children}</div>
        </div>
      </main>
    </div>
  );
}
