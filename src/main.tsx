import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import type {Language} from './data/portfolioData';
import './index.css';

const isEnglishRoute =
  /^\/en(\/|$)/.test(window.location.pathname) || document.documentElement.lang === 'en';
const initialLang: Language = isEnglishRoute ? 'en' : 'ar';

createRoot(document.getElementById('root')!).render(<App initialLang={initialLang} />);
