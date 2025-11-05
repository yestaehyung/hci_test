
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';
import { SunIcon, MoonIcon } from './icons';

const Header: React.FC = () => {
    const { theme, toggleTheme, language, toggleLanguage } = useAppContext();

    return (
        <header className="bg-white/70 dark:bg-ghibli-dark-secondary/70 backdrop-blur-md sticky top-0 z-10 shadow-md">
            <div className="container mx-auto px-4 lg:px-8 py-3 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-ghibli-green dark:text-ghibli-blue">{TRANSLATIONS[language].title}</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{TRANSLATIONS[language].subtitle}</p>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={toggleLanguage}
                        className="font-semibold text-sm px-3 py-1.5 rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                        {language === Language.EN ? 'KO' : 'EN'}
                    </button>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                        aria-label="Toggle dark mode"
                    >
                        {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
