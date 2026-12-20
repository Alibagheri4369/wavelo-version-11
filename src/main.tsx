import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

/**
 * Application entry point.
 * Mounts the root React 19 tree inside a top-level ErrorBoundary so unexpected
 * route or WebGL rendering failures fall back to a recoverable error UI.
 */
createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

if (typeof document !== 'undefined') {
  const loadFontsAsync = () => {
    const href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;1,9..40,400&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap';
    if (document.querySelector(`link[href="${href}"]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  };
  if (typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => loadFontsAsync());
  } else {
    loadFontsAsync();
  }
}
