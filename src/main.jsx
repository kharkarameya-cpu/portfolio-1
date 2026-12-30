import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/newsreader';
import 'lenis/dist/lenis.css';
import './styles/print-studio.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
