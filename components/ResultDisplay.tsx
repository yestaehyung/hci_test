
import React from 'react';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { DownloadIcon } from './icons';

interface ResultDisplayProps {
    image: string | null;
    isLoading: boolean;
    error: string | null;
    imageBeingProcessed: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, isLoading, error, imageBeingProcessed }) => {
    const { language } = useAppContext();

    const renderContent = () => {
        if (isLoading) {
            if (imageBeingProcessed) {
                return (
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                        <img src={imageBeingProcessed} alt="Sketch being processed" className="rounded-lg w-full h-auto object-contain opacity-50" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 rounded-lg">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mb-4"></div>
                            <p className="text-lg font-semibold text-white text-center px-4">{TRANSLATIONS[language].loadingMessage}</p>
                        </div>
                    </div>
                );
            }
            return (
                <div className="flex flex-col items-center justify-center text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-ghibli-blue mb-4"></div>
                    <p className="text-lg font-semibold">{TRANSLATIONS[language].loadingMessage}</p>
                </div>
            );
        }
        if (error) {
            return (
                <div className="text-center text-ghibli-accent bg-ghibli-accent/10 p-4 rounded-lg">
                    <p className="font-semibold">Error</p>
                    <p>{error}</p>
                </div>
            );
        }
        if (image) {
            return (
                <div className="flex flex-col items-center gap-4">
                    <img src={image} alt="Generated masterpiece" className="rounded-lg w-full h-auto object-contain" />
                    <a
                        href={image}
                        download="sketch-bli-masterpiece.png"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-ghibli-blue hover:bg-opacity-90 text-white font-bold rounded-lg transition-colors"
                    >
                        <DownloadIcon className="w-5 h-5" />
                        {TRANSLATIONS[language].download}
                    </a>
                </div>
            );
        }
        return (
            <div className="flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                <p>{TRANSLATIONS[language].resultSubtitle}</p>
            </div>
        );
    };

    return (
        <div className="flex-grow flex items-center justify-center w-full h-full min-h-[300px] lg:min-h-0 bg-gray-100 dark:bg-gray-800 rounded-lg p-4">
            {renderContent()}
        </div>
    );
};

export default ResultDisplay;