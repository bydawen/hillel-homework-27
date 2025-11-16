import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router"
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import {AuthorizationProvider} from "./contexts/AuthorizationContext.jsx";

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <AuthorizationProvider>
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter basename="/hillel-homework-27/">
          <App />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </AuthorizationProvider>
)
