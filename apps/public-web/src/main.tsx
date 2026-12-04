import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Lock horizontal page scroll across all screens (prevents input focus or drag from shifting viewport sideways)
const lockHorizontalPosition = () => {
  if (window.scrollX !== 0) {
    window.scrollTo(0, window.scrollY);
  }
  if (document.documentElement.scrollLeft !== 0) {
    document.documentElement.scrollLeft = 0;
  }
  if (document.body && document.body.scrollLeft !== 0) {
    document.body.scrollLeft = 0;
  }
};

window.addEventListener('scroll', lockHorizontalPosition, { passive: true });
window.addEventListener('resize', lockHorizontalPosition, { passive: true });
window.addEventListener('focusin', () => {
  requestAnimationFrame(lockHorizontalPosition);
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
