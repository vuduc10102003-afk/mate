import React from 'react';
import { Shape } from '../types';

interface ShapeListProps {
    shapes: Shape[];
    onRemoveShape: (id: string) => void;
}

export const ShapeList: React.FC<ShapeListProps> = ({ shapes, onRemoveShape }) => {
    return (
        <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 text-lg mb-3">
                Danh sách vật thể ({shapes.length})
            </h3>
            {shapes.length === 0 ? (
                <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-md text-center">Chưa có vật thể nào được thêm.</p>
            ) : (
                <ul className="space-y-2 max-h-60 overflow-y-auto pr-2">
                    {shapes.map(shape => (
                        <li key={shape.id} className="flex items-center justify-between bg-white p-3 rounded-md border border-gray-200 shadow-sm hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3">
                                <div 
                                    className="w-5 h-5 rounded-sm border border-gray-300 flex-shrink-0" 
                                    style={{ backgroundColor: shape.color }}
                                ></div>
                                <div className="text-sm">
                                    <p className="font-semibold text-gray-800 capitalize">{shape.type}</p>
                                    <p className="text-gray-500">
                                        Tọa độ: (X: {shape.x}, Y: {shape.y})
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => onRemoveShape(shape.id)}
                                className="text-red-500 hover:text-red-700 font-bold text-lg px-2 py-1 rounded-full hover:bg-red-100 transition-colors"
                                aria-label={`Remove ${shape.type}`}
                            >
                                &times;
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
