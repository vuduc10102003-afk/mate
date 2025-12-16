
import React, { useRef, useEffect } from 'react';
import { Shape, ShapeType } from '../types';

interface DrawingCanvasProps {
    shapes: Shape[];
    scale: number;
    setMouseCoords: (coords: { x: number; y: number }) => void;
}

const useDrawingCanvas = (
    canvasRef: React.RefObject<HTMLCanvasElement>,
    shapes: Shape[],
    scale: number,
    setMouseCoords: (coords: { x: number; y: number }) => void
) => {
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const gridColor = '#e5e7eb';
        const axisColor = '#9ca3af';
        const textColor = '#4b5563';

        const drawGrid = (width: number, height: number) => {
            ctx.save();
            ctx.strokeStyle = gridColor;
            ctx.lineWidth = 0.5;
            for (let x = 0; x < width; x += scale) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += scale) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }
            ctx.restore();
        };

        const drawAxes = (width: number, height: number) => {
            ctx.save();
            ctx.translate(0, height);
            ctx.scale(1, -1);
            ctx.strokeStyle = axisColor;
            ctx.lineWidth = 1.5;

            ctx.beginPath();
            ctx.moveTo(0, 1);
            ctx.lineTo(width, 1);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(1, 0);
            ctx.lineTo(1, height);
            ctx.stroke();

            ctx.fillStyle = textColor;
            ctx.font = `10px Inter`;
            ctx.scale(1, -1);

            const step = scale > 3 ? 10 : 20;
            for (let i = step; i * scale < width; i += step) {
                ctx.fillText(String(i), i * scale - 3, -5);
                ctx.beginPath();
                ctx.moveTo(i * scale, 2);
                ctx.lineTo(i * scale, -2);
                ctx.stroke();
            }
            for (let i = step; i * scale < height; i += step) {
                ctx.fillText(String(i), 5, -(i * scale) + 3);
                ctx.beginPath();
                ctx.moveTo(-2, i * scale);
                ctx.lineTo(2, i * scale);
                ctx.stroke();
            }
            ctx.restore();
        };

        const drawShapes = (height: number) => {
            ctx.save();
            ctx.translate(0, height);
            ctx.scale(1, -1);
            ctx.lineWidth = 2;

            shapes.forEach(shape => {
                ctx.fillStyle = shape.color;
                ctx.strokeStyle = shape.color;

                switch (shape.type) {
                    case ShapeType.Rectangle:
                        ctx.fillRect(shape.x * scale, shape.y * scale, shape.width * scale, shape.height * scale);
                        break;
                    case ShapeType.Square:
                        ctx.fillRect(shape.x * scale, shape.y * scale, shape.side * scale, shape.side * scale);
                        break;
                    case ShapeType.Circle:
                        ctx.beginPath();
                        // Use x,y as the center point
                        ctx.arc(shape.x * scale, shape.y * scale, shape.radius * scale, 0, 2 * Math.PI);
                        ctx.fill();
                        break;
                    case ShapeType.Rhombus:
                        const halfW = (shape.width / 2) * scale;
                        const halfH = (shape.height / 2) * scale;
                        // Use x,y as the center point
                        const centerX = shape.x * scale;
                        const centerY = shape.y * scale;
                        ctx.beginPath();
                        ctx.moveTo(centerX, centerY + halfH);
                        ctx.lineTo(centerX + halfW, centerY);
                        ctx.lineTo(centerX, centerY - halfH);
                        ctx.lineTo(centerX - halfW, centerY);
                        ctx.closePath();
                        ctx.fill();
                        break;
                }
            });
            ctx.restore();
        };
        
        const redrawCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            
            // Use Math.round to avoid floating point issues triggering the observer.
            const newWidth = Math.round(rect.width * dpr);
            const newHeight = Math.round(rect.height * dpr);
            
            if (canvas.width !== newWidth || canvas.height !== newHeight) {
                canvas.width = newWidth;
                canvas.height = newHeight;
                // The context is reset when canvas size changes, so we need to scale it again.
                ctx.scale(dpr, dpr);
            }

            // Clear using CSS pixels dimensions
            ctx.clearRect(0, 0, rect.width, rect.height);
            drawGrid(rect.width, rect.height);
            drawShapes(rect.height);
            drawAxes(rect.width, rect.height);
        };
        
        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            const mmX = mouseX / scale;
            const mmY = (rect.height - mouseY) / scale;
            setMouseCoords({ x: Math.max(0, mmX), y: Math.max(0, mmY) });
        };
        
        const handleMouseLeave = () => {
            setMouseCoords({ x: 0, y: 0 });
        };

        const resizeObserver = new ResizeObserver(() => {
            // Defer the redraw to the next animation frame to avoid the loop error.
            window.requestAnimationFrame(redrawCanvas);
        });
        resizeObserver.observe(canvas);
        
        // Call redrawCanvas once to draw initially.
        redrawCanvas();
        
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseleave', handleMouseLeave);
        
        return () => {
            resizeObserver.disconnect();
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseleave', handleMouseLeave);
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [shapes, scale, canvasRef, setMouseCoords]);
};


const DrawingCanvas: React.FC<DrawingCanvasProps> = ({ shapes, scale, setMouseCoords }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    useDrawingCanvas(canvasRef, shapes, scale, setMouseCoords);

    return (
        <canvas
            ref={canvasRef}
            className="w-full h-full rounded-lg shadow-inner border border-gray-300"
            style={{ cursor: 'crosshair', touchAction: 'none' }}
        />
    );
};

export default DrawingCanvas;
