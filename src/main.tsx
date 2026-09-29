import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { applyDocumentLang } from './i18n'

applyDocumentLang();

createRoot(document.getElementById("root")!).render(<App />);
