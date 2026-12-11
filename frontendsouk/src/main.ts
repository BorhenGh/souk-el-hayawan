import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Pastille affichée seulement quand l'application est servie comme démo du portfolio (sous /demos/).
if (location.pathname.startsWith('/demos/')) {
  const badge = document.createElement('div');
  badge.textContent = 'Démo · projet 2026 · données fictives';
  badge.setAttribute('style', 'position:fixed;right:12px;bottom:12px;z-index:9999;font:600 12px system-ui,sans-serif;padding:6px 10px;border-radius:999px;background:#1f2937;color:#fff;opacity:.85;pointer-events:none');
  document.body.appendChild(badge);
}

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
