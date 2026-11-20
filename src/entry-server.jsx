import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Renders the landing page to HTML at build time (scripts/prerender.mjs), so
// crawlers and AI agents that don't run JavaScript still read the whole page.
export function render() {
  return renderToString(<StrictMode><App /></StrictMode>);
}
