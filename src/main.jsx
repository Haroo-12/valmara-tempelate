import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Initial page loader only: fade it out once the app has painted
// (and fonts are ready, without letting a slow font hold the site).
const initialLoader = document.getElementById('initial-loader');
if (initialLoader) {
  const hideInitialLoader = () => {
    initialLoader.classList.add('initial-loader--done');
    window.setTimeout(() => initialLoader.remove(), 600);
  };
  const fontsReady = document.fonts?.ready ?? Promise.resolve();
  const fontsTimeout = new Promise((resolve) => {
    window.setTimeout(resolve, 1200);
  });
  Promise.race([fontsReady, fontsTimeout]).then(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(hideInitialLoader);
    });
  });
}
