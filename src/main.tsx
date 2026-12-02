import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('The application root element is missing.');
}

// Query-dependent search, pagination, and service forms differ from the static route.
// Render those variants afresh instead of hydrating mismatched server markup.
const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
if (rootElement.hasChildNodes() && rootElement.dataset.prerenderedPath === currentPath && !window.location.search) {
  hydrateRoot(rootElement, <App />);
} else {
  createRoot(rootElement).render(<App />);
}
