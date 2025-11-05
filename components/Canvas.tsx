import React, { useRef, useEffect, useImperativeHandle, forwardRef, useState } from 'react';

export interface CanvasProps {
    width?: number;
    height?: number;
}

export interface CanvasRef {
    clear: () => void;
    exportImage: () => string | null;
    setDrawingOptions: (options: { color?: string; brushSize?: number }) => void;
}

const Canvas = forwardRef<CanvasRef, CanvasProps>(({ width = 800, height = 600 }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [drawing, setDrawing] = useState(false);
    const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);

    const drawingOptions = useRef({
        color: '#000000',
        brushSize: 5,
    });

    useEffect(() => {
        if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            if(ctx){
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                setContext(ctx);
            }
        }
    }, []);

    const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
        if (!context) return;
        setDrawing(true);
        const { offsetX, offsetY } = getCoords(event);
        context.beginPath();
        context.moveTo(offsetX, offsetY);
    };

    const stopDrawing = () => {
        if (!context) return;
        context.closePath();
        setDrawing(false);
    };

    const draw = (event: React.MouseEvent | React.TouchEvent) => {
        if (!drawing || !context) return;
        const { offsetX, offsetY } = getCoords(event);
        
        context.globalCompositeOperation = 'source-over';
        context.strokeStyle = drawingOptions.current.color;
        context.lineWidth = drawingOptions.current.brushSize;

        context.lineTo(offsetX, offsetY);
        context.stroke();
    };

    const getCoords = (event: React.MouseEvent | React.TouchEvent) => {
        const canvas = canvasRef.current;
        if (!canvas) return { offsetX: 0, offsetY: 0 };
        
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;

        let clientX, clientY;
        if ('touches' in event) {
            clientX = event.touches[0].clientX;
            clientY = event.touches[0].clientY;
        } else {
            clientX = event.clientX;
            clientY = event.clientY;
        }
        
        return {
            offsetX: (clientX - rect.left) * scaleX,
            offsetY: (clientY - rect.top) * scaleY
        };
    };

    useImperativeHandle(ref, () => ({
        clear: () => {
            if (context && canvasRef.current) {
                context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            }
        },
        exportImage: () => {
            const canvas = canvasRef.current;
            if (canvas) {
                // Check if canvas is blank
                const blank = document.createElement('canvas');
                blank.width = canvas.width;
                blank.height = canvas.height;
                if (canvas.toDataURL() === blank.toDataURL()) {
                    return null;
                }

                // Create a temporary canvas to add a white background and export as JPEG
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = canvas.width;
                tempCanvas.height = canvas.height;
                const tempCtx = tempCanvas.getContext('2d');
                
                if (tempCtx) {
                    // Fill with white background
                    tempCtx.fillStyle = '#FFFFFF';
                    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
                    // Draw the original canvas content on top
                    tempCtx.drawImage(canvas, 0, 0);
                    // Export as JPEG for a solid, non-transparent image
                    return tempCanvas.toDataURL('image/jpeg', 0.95);
                }

                // Fallback to original PNG if temp canvas fails
                return canvas.toDataURL('image/png');
            }
            return null;
        },
        setDrawingOptions: (options) => {
            drawingOptions.current = { ...drawingOptions.current, ...options };
        }
    }));

    return (
        <canvas
            ref={canvasRef}
            width={width}
            height={height}
            className="bg-white border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-crosshair w-full h-auto aspect-[4/3]"
            onMouseDown={startDrawing}
            onMouseUp={stopDrawing}
            onMouseOut={stopDrawing}
            onMouseMove={draw}
            onTouchStart={startDrawing}
            onTouchEnd={stopDrawing}
            onTouchMove={draw}
        />
    );
});

export default Canvas;