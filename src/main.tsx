import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { clearReloadFlag, reloadOnceForNewVersion } from './components/layout/ErrorBoundary';
import './styles/globals.css';

// A tab left open across a deploy can fail to load the new page files. Reload once to fix it.
window.addEventListener('vite:preloadError', (event) => {
  if (reloadOnceForNewVersion()) event.preventDefault();
});
// Once the site has been up for a while, allow that one-time reload again for the next deploy.
window.setTimeout(clearReloadFlag, 10_000);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
