
import React, { useState, useRef } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Header from './components/Header';
import Canvas from './components/Canvas';
import CanvasControls from './components/CanvasControls';
import ResultDisplay from './components/ResultDisplay';
import { transformToGhibliStyle } from './services/geminiService';
import { TRANSLATIONS } from './constants';
import type { CanvasRef } from './components/Canvas';

const MainApp: React.FC = () => {
    const { language } = useAppContext();
    const [prompt, setPrompt] = useState<string>('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [imageBeingProcessed, setImageBeingProcessed] = useState<string | null>(null);
    const canvasRef = useRef<CanvasRef>(null);

    const handleTransform = async () => {
        if (isLoading) return;

        const canvasData = canvasRef.current?.exportImage() ?? null;
        
        if (!canvasData && !prompt.trim()) {
            setError(TRANSLATIONS[language].errorNoSketchOrPrompt);
            return;
        }

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        setImageBeingProcessed(canvasData);

        try {
            const image = await transformToGhibliStyle(canvasData, prompt);
            setGeneratedImage(image);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : TRANSLATIONS[language].errorTransform);
        } finally {
            setIsLoading(false);
            setImageBeingProcessed(null);
        }
    };

    return (
        <div className="bg-ghibli-light dark:bg-ghibli-dark min-h-screen text-ghibli-dark dark:text-ghibli-light transition-colors duration-300">
            <Header />
            <main className="p-4 lg:p-8">
                <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-4">
                        <div className="bg-white dark:bg-ghibli-dark-secondary p-4 rounded-xl shadow-lg">
                            <h2 className="text-xl font-bold mb-3 text-ghibli-green dark:text-ghibli-blue">{TRANSLATIONS[language].canvasTitle}</h2>
                            <p className="text-sm mb-4 text-gray-600 dark:text-gray-300">{TRANSLATIONS[language].canvasSubtitle}</p>
                            <Canvas ref={canvasRef} />
                        </div>
                        <CanvasControls canvasRef={canvasRef} onTransform={handleTransform} isLoading={isLoading} prompt={prompt} setPrompt={setPrompt} />
                    </div>

                    <div className="bg-white dark:bg-ghibli-dark-secondary p-4 rounded-xl shadow-lg flex flex-col">
                         <h2 className="text-xl font-bold mb-3 text-ghibli-green dark:text-ghibli-blue">{TRANSLATIONS[language].resultTitle}</h2>
                        <p className="text-sm mb-4 text-gray-600 dark:text-gray-300">{TRANSLATIONS[language].resultSubtitle}</p>
                        <ResultDisplay
                            image={generatedImage}
                            isLoading={isLoading}
                            error={error}
                            imageBeingProcessed={imageBeingProcessed}
                        />
                    </div>
                </div>
            </main>
             <footer className="text-center py-4 text-xs text-gray-500 dark:text-gray-400">
                <p>Sketch-bli © 2024. All Rights Reserved.</p>
            </footer>
        </div>
    );
};


const App: React.FC = () => (
    <AppProvider>
        <MainApp />
    </AppProvider>
);

export default App;