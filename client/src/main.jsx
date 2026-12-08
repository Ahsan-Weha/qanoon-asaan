import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { PrefsProvider } from './lib/prefs';
import './index.css';

// Last-resort safety net so an unexpected error never leaves a blank page.
class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.error(err);
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div style={{ padding: '4rem 1.5rem', textAlign: 'center', fontFamily: 'system-ui' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Something went wrong / Kuch ghalat ho gaya</h1>
        <p style={{ marginTop: '0.5rem' }}>Please reload the page.</p>
        <button type="button" onClick={() => window.location.reload()} style={{ marginTop: '1rem', padding: '0.6rem 1.2rem', borderRadius: 12, background: '#0b1f3a', color: '#fff' }}>
          Reload
        </button>
      </div>
    );
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <PrefsProvider>
          <App />
        </PrefsProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
);
