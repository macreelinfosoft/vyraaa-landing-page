import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyTheme } from './theme/theme';
import './index.css';
import App from './App.tsx';

// Inject all centralized design tokens into :root before mounting
applyTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
