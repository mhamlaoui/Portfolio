import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LangProvider } from './lang.jsx';
import App from './App.jsx';
import './styles/app.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LangProvider>
      <App />
    </LangProvider>
  </StrictMode>
);
