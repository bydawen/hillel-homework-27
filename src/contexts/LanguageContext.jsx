import { createContext, useState } from 'react'

export const LanguageContext = createContext('UA');

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('UA');

  const toggleLanguage = () => {
    setLanguage(language === 'UA' ? 'EN' : 'UA');
  }

  const contextValue = { language, toggleLanguage };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}
