import React from 'react';
import { ShapeType, ShapeParams, CalculationRow, Shape } from '../types';
import { CalculationTable } from './CalculationTable';
import { ShapeList } from './ShapeList';

interface ControlPanelProps {
    scale: number;
    selectedShape: ShapeType;
    setSelectedShape: (shape: ShapeType) => void;
    params: ShapeParams;
    handleParamChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    color: string;
    setColor: (color: string) => void;
    handleDraw: () => void;
    handleUndo: () => void;
    handleClear: () => void;
    handleZoomIn: () => void;
    handleZoomOut: () => void;
    mouseCoords: { x: number; y: number };
    calculationData: CalculationRow[];
    onCalculationCoordChange: (index: number, axis: 'x' | 'y', value: string) => void;
    onGenerateRandoms: () => void;
    exy: { ex: string; ey: string };
    onExyChange: (axis: 'ex' | 'ey', value: string) => void;
    shapes: Shape[];
    handleRemoveShape: (id: string) => void;
    rzon: string;
    onRzonChange: (value: string) => void;
    intersectionCount: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
    scale,
    selectedShape,
    setSelectedShape,
    params,
    handleParamChange,
    color,
    setColor,
    handleDraw,
    handleUndo,
    handleClear,
    handleZoomIn,
    handleZoomOut,
    mouseCoords,
    calculationData,
    onCalculationCoordChange,
    onGenerateRandoms,
    exy,
    onExyChange,
    shapes,
    handleRemoveShape,
    rzon,
    onRzonChange,
    intersectionCount,
}) => {
    
    const shapeTranslations: { [key in ShapeType]: string } = {
        [ShapeType.Rectangle]: 'Hình chữ nhật',
        [ShapeType.Square]: 'Hình vuông',
        [ShapeType.Circle]: 'Hình tròn',
        [ShapeType.Rhombus]: 'Hình thoi',
    };

    const coordHelperText = {
        [ShapeType.Rectangle]: 'Tọa độ cho góc dưới bên trái.',
        [ShapeType.Square]: 'Tọa độ cho góc dưới bên trái.',
        [ShapeType.Circle]: 'Tọa độ cho tâm.',
        [ShapeType.Rhombus]: 'Tọa độ cho tâm.',
    };

    const renderDimensionInputs = () => {
        switch (selectedShape) {
            case ShapeType.Rectangle:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="width" className="block text-sm font-medium text-gray-700">Chiều rộng (mm)</label>
                            <input type="number" id="width" name="width" value={params.width} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="height" className="block text-sm font-medium text-gray-700">Chiều cao (mm)</label>
                            <input type="number" id="height" name="height" value={params.height} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                    </div>
                );
            case ShapeType.Square:
                return (
                    <div>
                        <label htmlFor="side" className="block text-sm font-medium text-gray-700">Cạnh (mm)</label>
                        <input type="number" id="side" name="side" value={params.side} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                );
            case ShapeType.Circle:
                return (
                    <div>
                        <label htmlFor="radius" className="block text-sm font-medium text-gray-700">Bán kính (mm)</label>
                        <input type="number" id="radius" name="radius" value={params.radius} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                );
            case ShapeType.Rhombus:
                return (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="rhombus-width" className="block text-sm font-medium text-gray-700">Đường chéo 1 (mm)</label>
                            <input type="number" id="rhombus-width" name="rhombusWidth" value={params.rhombusWidth} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="rhombus-height" className="block text-sm font-medium text-gray-700">Đường chéo 2 (mm)</label>
                            <input type="number" id="rhombus-height" name="rhombusHeight" value={params.rhombusHeight} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };
    
    const manualShapeCount = shapes.filter(shape => !shape.isCalculated).length;
    const uValue = manualShapeCount > 0 ? (intersectionCount / manualShapeCount) : 0;

    return (
        <aside className="
            w-full 
            h-[55vh] 
            lg:w-[28rem] 
            lg:h-full 
            bg-white 
            border-t 
            lg:border-t-0 
            lg:border-r 
            border-gray-200 
            p-4 lg:p-6 
            overflow-y-auto 
            shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] 
            lg:shadow-lg 
            flex-shrink-0 
            z-10
        ">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Bảng điều khiển</h1>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Phóng to/Thu nhỏ</label>
                <div className="flex items-center space-x-2">
                    <button onClick={handleZoomOut} className="w-10 h-10 bg-gray-200 text-gray-800 font-bold rounded-md hover:bg-gray-300">-</button>
                    <span className="flex-grow text-center text-sm font-medium text-gray-600 bg-gray-50 border rounded-md py-2">{scale} px/mm</span>
                    <button onClick={handleZoomIn} className="w-10 h-10 bg-gray-200 text-gray-800 font-bold rounded-md hover:bg-gray-300">+</button>
                </div>
            </div>

            <div className="mb-4">
                <label htmlFor="shape" className="block text-sm font-medium text-gray-700 mb-2">Chọn hình dạng:</label>
                <select id="shape" value={selectedShape} onChange={(e) => setSelectedShape(e.target.value as ShapeType)} className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500">
                    {Object.values(ShapeType).map(type => (
                        <option key={type} value={type}>{shapeTranslations[type]}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-1">
                <div>
                    <label htmlFor="x" className="block text-sm font-medium text-gray-700">Tọa độ X (mm)</label>
                    <input type="number" id="x" name="x" value={params.x} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
                <div>
                    <label htmlFor="y" className="block text-sm font-medium text-gray-700">Tọa độ Y (mm)</label>
                    <input type="number" id="y" name="y" value={params.y} onChange={handleParamChange} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                </div>
            </div>
            <p className="text-xs text-gray-500 mb-4 px-1">{coordHelperText[selectedShape]}</p>

            <div className="mb-4 space-y-4">
                {renderDimensionInputs()}
            </div>
            
            <div className="mb-6">
                <label htmlFor="color" className="block text-sm font-medium text-gray-700 mb-2">Màu sắc</label>
                <input type="color" id="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-full h-10 p-1 border border-gray-300 rounded-md cursor-pointer" />
            </div>

            <div className="space-y-3">
                <button onClick={handleDraw} className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out">Vẽ hình</button>
                <button onClick={handleUndo} className="w-full bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 transition duration-150 ease-in-out">Xóa hình cuối</button>
                <button onClick={handleClear} className="w-full bg-red-500 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150 ease-in-out">Xóa toàn bộ</button>
            </div>

            <ShapeList shapes={shapes} onRemoveShape={handleRemoveShape} />
            
            <div className="mt-6 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="font-semibold text-gray-700">Tọa độ chuột</h3>
                <p className="text-sm text-gray-600 mt-1">X: {mouseCoords.x.toFixed(1)} mm, Y: {mouseCoords.y.toFixed(1)} mm</p>
            </div>

             <CalculationTable 
                data={calculationData}
                onCoordChange={onCalculationCoordChange}
                onGenerate={onGenerateRandoms}
                exy={exy}
                onExyChange={onExyChange}
                rzon={rzon}
                onRzonChange={onRzonChange}
            />

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-semibold text-blue-800">Phân tích giao nhau</h3>
                <p className="text-sm text-blue-700 mt-2">
                    Số hình thủ công giao với hình tròn (Xt, Yt):{' '}
                    <span className="font-bold text-lg ml-1 text-blue-900">{intersectionCount}</span>
                </p>
                <p className="text-sm text-blue-700 mt-1">
                    Hệ số U ({intersectionCount} / {manualShapeCount}):{' '}
                    <span className="font-bold text-lg ml-1 text-blue-900">
                        {uValue.toFixed(3).replace('.', ',')}
                    </span>
                </p>
            </div>
        </aside>
    );
};

export default ControlPanel;