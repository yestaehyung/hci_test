
import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { Language, Theme } from '../types';

interface AppContextType {
    theme: Theme;
    toggleTheme: () => void;
    language: Language;
    toggleLanguage: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme') as Theme;
        return savedTheme || Theme.LIGHT;
    });

    const [language, setLanguage] = useState<Language>(() => {
        const savedLang = localStorage.getItem('language') as Language;
        return savedLang || Language.EN;
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(Theme.LIGHT, Theme.DARK);
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === Theme.LIGHT ? Theme.DARK : Theme.LIGHT));
    };

    const toggleLanguage = () => {
        setLanguage((prevLang) => (prevLang === Language.EN ? Language.KO : Language.EN));
    };

    const value = useMemo(() => ({
        theme,
        toggleTheme,
        language,
        toggleLanguage,
    }), [theme, language]);

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
