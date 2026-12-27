import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { trackAnalyticsEvent } from './utils/analytics';

// Track contact-link clicks across the site without editing every component.
document.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const anchor = target.closest('a[href]');
  if (!(anchor instanceof HTMLAnchorElement)) return;

  const href = anchor.getAttribute('href')?.trim().toLowerCase() ?? '';

  if (href.startsWith('tel:')) {
    trackAnalyticsEvent('phone_click');
    return;
  }

  if (
    href.includes('wa.me/') ||
    href.includes('whatsapp.com/') ||
    href.includes('api.whatsapp.com/')
  ) {
    trackAnalyticsEvent('whatsapp_click');
  }
});

createRoot(document.getElementById('root')!).render(<App />);
