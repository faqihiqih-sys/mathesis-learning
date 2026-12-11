import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { I18nProvider } from './i18n.tsx';
import { LmsProvider } from './store/lms.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <I18nProvider>
    <LmsProvider>
      <App />
    </LmsProvider>
  </I18nProvider>
);
