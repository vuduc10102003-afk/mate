import React, { useState, useCallback } from 'react';
import { Shape, ShapeType, ShapeParams, CalculationRow, CircleShape } from './types';
import ControlPanel from './components/ControlPanel';
import DrawingCanvas from './components/DrawingCanvas';
import { lookupAfromB } from './components/lookup';
import { checkIntersection } from './utils/intersection';

const App: React.FC = () => {
    const [shapes, setShapes] = useState<Shape[]>([]);
    const [scale, setScale] = useState<number>(5);
    const [selectedShape, setSelectedShape] = useState<ShapeType>(ShapeType.Rectangle);
    const [color, setColor] = useState<string>('#3b82f6');
    const [params, setParams] = useState<ShapeParams>({
        x: '20',
        y: '30',
        width: '50',
        height: '40',
        side: '40',
        radius: '25',
        rhombusWidth: '60',
        rhombusHeight: '40',
    });
    const [mouseCoords, setMouseCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
    const [calculationData, setCalculationData] = useState<CalculationRow[]>(
        Array.from({ length: 4 }, (_, i) => ({
            id: i + 1,
            coords: { x: '', y: '' },
            randoms: { x: null, y: null },
            results: { x: null, y: null },
            lookups: { x: null, y: null },
            finalCoords: { x: null, y: null },
        }))
    );
    const [exy, setExy] = useState({ ex: '', ey: '' });
    const [rzon, setRzon] = useState('');
    const [intersectionCount, setIntersectionCount] = useState<number>(0);

    const recalculateIntersections = useCallback((allShapes: Shape[]) => {
        const manualShapes = allShapes.filter(s => !s.isCalculated);
        const calculatedCircles = allShapes.filter(
            s => s.isCalculated && s.type === ShapeType.Circle
        ) as CircleShape[];

        if (manualShapes.length === 0 || calculatedCircles.length === 0) {
            setIntersectionCount(0);
            return;
        }

        let count = 0;
        for (const manualShape of manualShapes) {
            let hasIntersection = false;
            for (const circle of calculatedCircles) {
                if (checkIntersection(circle, manualShape)) {
                    hasIntersection = true;
                    break; // This manual shape is intersected, no need to check other circles
                }
            }
            if (hasIntersection) {
                count++; // Increment count of intersected manual shapes
            }
        }
        setIntersectionCount(count);
    }, []);


    const handleParamChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setParams(prev => ({ ...prev, [name]: value }));
    }, []);

    const handleExyChange = useCallback((axis: 'ex' | 'ey', value: string) => {
        setExy(prev => ({ ...prev, [axis]: value }));
    }, []);

    const handleRzonChange = useCallback((value: string) => {
        setRzon(value);
    }, []);
    
    const handleCalculationCoordChange = useCallback((index: number, axis: 'x' | 'y', value: string) => {
        setCalculationData(prevData => {
            const newData = [...prevData];
            newData[index].coords[axis] = value;
            return newData;
        });
    }, []);

    const handleGenerateRandoms = useCallback(() => {
        const numEx = parseFloat(exy.ex) || 0;
        const numEy = parseFloat(exy.ey) || 0;
        const radius = parseFloat(rzon);

        const newCalculationData = calculationData.map(row => {
            const coordX = parseFloat(row.coords.x) || 0;
            const coordY = parseFloat(row.coords.y) || 0;

            const r_x = parseFloat(Math.random().toFixed(2));
            const r_y = parseFloat(Math.random().toFixed(2));
            const res_x = 2 * r_x - 1; // This is Ax
            const res_y = 2 * r_y - 1; // This is Ay
            
            const lookup_x = lookupAfromB(res_x);
            const lookup_y = lookupAfromB(res_y);

            const final_x = coordX + numEx * res_x;
            const final_y = coordY + numEy * res_y;

            return {
                ...row,
                randoms: { x: r_x, y: r_y },
                results: { x: res_x, y: res_y },
                lookups: { x: lookup_x, y: lookup_y },
                finalCoords: { x: final_x, y: final_y },
            };
        });

        setCalculationData(newCalculationData);

        if (isNaN(radius) || radius <= 0) {
            if (rzon.trim() !== '') {
                alert("Vui lòng nhập một giá trị Rзон dương hợp lệ để vẽ các hình tròn.");
            }
            // Clear any previously calculated circles and update intersections
            setShapes(prevShapes => {
                const newShapes = prevShapes.filter(shape => !shape.isCalculated);
                recalculateIntersections(newShapes);
                return newShapes;
            });
            return;
        }

        const newCircles: CircleShape[] = newCalculationData
            .filter(row => row.finalCoords.x !== null && row.finalCoords.y !== null)
            .map(row => ({
                id: `calc-${row.id}-${Date.now()}`,
                type: ShapeType.Circle,
                x: row.finalCoords.x!,
                y: row.finalCoords.y!,
                radius: radius,
                color: '#ef4444', // red-500
                isCalculated: true,
            }));

        setShapes(prevShapes => {
            const allNewShapes = [
                ...prevShapes.filter(shape => !shape.isCalculated),
                ...newCircles,
            ];
            recalculateIntersections(allNewShapes);
            return allNewShapes;
        });
    }, [calculationData, exy.ex, exy.ey, rzon, recalculateIntersections]);


    const handleDraw = useCallback(() => {
        let newShape: Shape | null = null;
        const x = parseFloat(params.x) || 0;
        const y = parseFloat(params.y) || 0;
        const commonProps = { id: new Date().toISOString(), x, y, color };

        switch (selectedShape) {
            case ShapeType.Rectangle:
                const width = parseFloat(params.width) || 0;
                const height = parseFloat(params.height) || 0;
                if (width > 0 && height > 0) {
                    newShape = { ...commonProps, type: ShapeType.Rectangle, width, height };
                }
                break;
            case ShapeType.Square:
                const side = parseFloat(params.side) || 0;
                if (side > 0) {
                    newShape = { ...commonProps, type: ShapeType.Square, side };
                }
                break;
            case ShapeType.Circle:
                const radius = parseFloat(params.radius) || 0;
                if (radius > 0) {
                    newShape = { ...commonProps, type: ShapeType.Circle, radius };
                }
                break;
            case ShapeType.Rhombus:
                const rhombusWidth = parseFloat(params.rhombusWidth) || 0;
                const rhombusHeight = parseFloat(params.rhombusHeight) || 0;
                if (rhombusWidth > 0 && rhombusHeight > 0) {
                    newShape = { ...commonProps, type: ShapeType.Rhombus, width: rhombusWidth, height: rhombusHeight };
                }
                break;
        }

        if (newShape) {
            setShapes(prev => {
                const newShapes = [...prev, newShape!];
                recalculateIntersections(newShapes);
                return newShapes;
            });
        } else {
            alert("Please enter valid dimensions for the shape.");
        }
    }, [params, color, selectedShape, recalculateIntersections]);

    const handleUndo = useCallback(() => {
        setShapes(prev => {
            const manualShapesOnly = prev.filter(s => !s.isCalculated);
            const calculatedShapesOnly = prev.filter(s => s.isCalculated);
            const newManualShapes = manualShapesOnly.slice(0, -1);
            const newShapes = [...newManualShapes, ...calculatedShapesOnly];
            recalculateIntersections(newShapes);
            return newShapes;
        });
    }, [recalculateIntersections]);

    const handleClear = useCallback(() => {
        setShapes([]);
        recalculateIntersections([]);
    }, [recalculateIntersections]);

    const handleRemoveShape = useCallback((idToRemove: string) => {
        setShapes(prev => {
            const newShapes = prev.filter(shape => shape.id !== idToRemove);
            recalculateIntersections(newShapes);
            return newShapes;
        });
    }, [recalculateIntersections]);

    const handleZoomIn = useCallback(() => {
        setScale(s => Math.min(s + 1, 50));
    }, []);

    const handleZoomOut = useCallback(() => {
        setScale(s => Math.max(s - 1, 1));
    }, []);

    return (
        // Layout Change: flex-col-reverse on mobile (Controls bottom, Canvas top), flex-row on desktop.
        // fixed inset-0 prevents body scrolling, keeping it app-like.
        <div className="fixed inset-0 bg-gray-100 text-gray-800 flex flex-col-reverse lg:flex-row overflow-hidden">
            <ControlPanel
                scale={scale}
                selectedShape={selectedShape}
                setSelectedShape={setSelectedShape}
                params={params}
                handleParamChange={handleParamChange}
                color={color}
                setColor={setColor}
                handleDraw={handleDraw}
                handleUndo={handleUndo}
                handleClear={handleClear}
                handleZoomIn={handleZoomIn}
                handleZoomOut={handleZoomOut}
                mouseCoords={mouseCoords}
                calculationData={calculationData}
                onCalculationCoordChange={handleCalculationCoordChange}
                onGenerateRandoms={handleGenerateRandoms}
                exy={exy}
                onExyChange={handleExyChange}
                shapes={shapes}
                handleRemoveShape={handleRemoveShape}
                rzon={rzon}
                onRzonChange={handleRzonChange}
                intersectionCount={intersectionCount}
            />
            {/* Canvas Container: Takes remaining space. On mobile, it's at the top. */}
            <main className="flex-grow bg-white relative h-[45vh] lg:h-full w-full">
                <DrawingCanvas
                    shapes={shapes}
                    scale={scale}
                    setMouseCoords={setMouseCoords}
                />
            </main>
        </div>
    );
};

export default App;