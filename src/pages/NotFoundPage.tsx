import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import PageSEO from '../components/PageSEO';
import Footer from '../components/Footer';

export default function NotFoundPage() {
  const { language } = useLanguage();
  const isJp = language === 'jp';

  return (
    <>
      <PageSEO
        title={isJp ? 'ページが見つかりません' : 'Page not found'}
        description={isJp ? 'お探しのページは存在しません。' : 'The page you are looking for does not exist.'}
        path="/404"
      />
      <div
        className="detail-not-found"
        style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          {isJp ? '404' : '404'}
        </h1>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
          {isJp ? 'ページが見つかりません' : 'Page not found'}
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: 400 }}>
          {isJp
            ? 'お探しのページは存在しないか、移動した可能性があります。'
            : 'The page you are looking for does not exist or may have been moved.'}
        </p>
        <Link
          to="/"
          className="btn btn-primary"
          style={{ display: 'inline-block', textDecoration: 'none' }}
        >
          {isJp ? 'TOPに戻る' : 'Back to Top'}
        </Link>
      </div>
      <Footer />
    </>
  );
}
