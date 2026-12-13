import '@fontsource-variable/dm-sans';
import '@fontsource-variable/playfair-display';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('The root element is missing from the HTML shell.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
