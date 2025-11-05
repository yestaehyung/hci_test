
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS, COLORS, BRUSH_SIZES } from '../constants';
import { PenIcon, TrashIcon } from './icons';
import type { CanvasRef } from './Canvas';

interface CanvasControlsProps {
    canvasRef: React.RefObject<CanvasRef>;
    onTransform: () => void;
    isLoading: boolean;
    prompt: string;
    setPrompt: (prompt: string) => void;
}

const CanvasControls: React.FC<CanvasControlsProps> = ({ canvasRef, onTransform, isLoading, prompt, setPrompt }) => {
    const { language } = useAppContext();
    const [color, setColor] = useState<string>(COLORS[0]);
    const [brushSize, setBrushSize] = useState<number>(BRUSH_SIZES[1]);

    useEffect(() => {
        canvasRef.current?.setDrawingOptions({ color, brushSize });
    }, [color, brushSize, canvasRef]);
    
    const handleColorChange = (newColor: string) => {
        setColor(newColor);
    };

    return (
        <div className="bg-white dark:bg-ghibli-dark-secondary p-4 rounded-xl shadow-lg flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="flex items-center gap-2">
                    <div
                        className="p-3 rounded-lg bg-ghibli-blue text-white"
                        aria-label={TRANSLATIONS[language].pen}
                    >
                        <PenIcon className="w-5 h-5" />
                    </div>
                     <p className="font-semibold">{TRANSLATIONS[language].pen}</p>
                </div>
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium whitespace-nowrap">{TRANSLATIONS[language].brushSize}:</label>
                    <input
                        type="range"
                        min={BRUSH_SIZES[0]}
                        max={BRUSH_SIZES[2]}
                        step={BRUSH_SIZES[1] - BRUSH_SIZES[0]}
                        value={brushSize}
                        onChange={(e) => setBrushSize(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                    />
                </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                 <label className="text-sm font-medium">{TRANSLATIONS[language].color}:</label>
                {COLORS.map((c) => (
                    <button
                        key={c}
                        onClick={() => handleColorChange(c)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform transform hover:scale-110 ${color === c ? 'border-ghibli-blue scale-110' : 'border-transparent'}`}
                        style={{ backgroundColor: c }}
                        aria-label={`Color ${c}`}
                    />
                ))}
            </div>
             <button
                onClick={() => canvasRef.current?.clear()}
                className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-ghibli-accent bg-ghibli-accent/10 rounded-lg hover:bg-ghibli-accent/20 transition-colors"
             >
                <TrashIcon className="w-4 h-4" />
                {TRANSLATIONS[language].clear}
            </button>
             <div className="flex flex-col gap-4">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={TRANSLATIONS[language].promptPlaceholder}
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-ghibli-blue"
                />
                <button
                    onClick={onTransform}
                    disabled={isLoading}
                    className="w-full bg-ghibli-green hover:bg-opacity-90 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? TRANSLATIONS[language].transformingButton : TRANSLATIONS[language].transformButton}
                </button>
            </div>
        </div>
    );
};

export default CanvasControls;
