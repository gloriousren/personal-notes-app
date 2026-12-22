import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => localStorage.getItem('secondBrainLanguage') || 'id');
    const toggleLanguage = () => setLanguage(old => { const next = old === 'id' ? 'en' : 'id'; localStorage.setItem('secondBrainLanguage', next); return next; });
    const t = (id, en) => language === 'id' ? id : en;
    return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
