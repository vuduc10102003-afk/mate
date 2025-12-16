import React from 'react';
import { CalculationRow } from '../types';

interface CalculationTableProps {
    data: CalculationRow[];
    onCoordChange: (index: number, axis: 'x' | 'y', value: string) => void;
    onGenerate: () => void;
    exy: { ex: string; ey: string };
    onExyChange: (axis: 'ex' | 'ey', value: string) => void;
    rzon: string;
    onRzonChange: (value: string) => void;
}

export const CalculationTable: React.FC<CalculationTableProps> = ({ data, onCoordChange, onGenerate, exy, onExyChange, rzon, onRzonChange }) => {
    return (
        <div className="mt-6 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Bảng Tính Toán</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-2 py-3">#</th>
                            <th scope="col" className="px-4 py-3">Tọa độ</th>
                            <th scope="col" className="px-4 py-3">Số ngẫu nhiên (r)</th>
                            <th scope="col" className="px-4 py-3">Kết quả (2*r-1)</th>
                            <th scope="col" className="px-4 py-3">Giá trị tra cứu (A)</th>
                            <th scope="col" className="px-4 py-3">Tọa độ cuối (Xt, Yt)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={row.id} className="bg-white border-b">
                                <th scope="row" className="px-2 py-3 font-medium text-gray-900 whitespace-nowrap">{row.id}</th>
                                <td className="px-4 py-2">
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-1">
                                            <span className="font-semibold">X:</span>
                                            <input
                                                type="number"
                                                value={row.coords.x}
                                                onChange={(e) => onCoordChange(index, 'x', e.target.value)}
                                                className="w-full p-3 border border-gray-300 rounded-md shadow-sm text-lg"
                                                placeholder="X"
                                            />
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <span className="font-semibold">Y:</span>
                                            <input
                                                type="number"
                                                value={row.coords.y}
                                                onChange={(e) => onCoordChange(index, 'y', e.target.value)}
                                                className="w-full p-3 border border-gray-300 rounded-md shadow-sm text-lg"
                                                placeholder="Y"
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-4 py-2 font-mono">
                                    <div>X: {row.randoms.x?.toFixed(2) ?? '-'}</div>
                                    <div>Y: {row.randoms.y?.toFixed(2) ?? '-'}</div>
                                </td>
                                <td className="px-4 py-2 font-mono">
                                     <div>X: {row.results.x?.toFixed(3) ?? '-'}</div>
                                     <div>Y: {row.results.y?.toFixed(3) ?? '-'}</div>
                                </td>
                                <td className="px-4 py-2 font-mono">
                                     <div>X: {row.lookups.x?.toFixed(2) ?? '-'}</div>
                                     <div>Y: {row.lookups.y?.toFixed(2) ?? '-'}</div>
                                </td>
                                <td className="px-4 py-2 font-mono">
                                     <div>X: {row.finalCoords.x?.toFixed(2) ?? '-'}</div>
                                     <div>Y: {row.finalCoords.y?.toFixed(2) ?? '-'}</div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             <div className="mt-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="ex" className="block text-sm font-medium text-gray-700">Ex=</label>
                        <input
                            type="number"
                            id="ex"
                            name="ex"
                            value={exy.ex}
                            onChange={(e) => onExyChange('ex', e.target.value)}
                            className="mt-1 w-full p-3 text-lg border border-gray-300 rounded-md shadow-sm"
                        />
                    </div>
                    <div>
                        <label htmlFor="ey" className="block text-sm font-medium text-gray-700">Ey=</label>
                        <input
                            type="number"
                            id="ey"
                            name="ey"
                            value={exy.ey}
                            onChange={(e) => onExyChange('ey', e.target.value)}
                            className="mt-1 w-full p-3 text-lg border border-gray-300 rounded-md shadow-sm"
                        />
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <label htmlFor="rzon" className="block text-sm font-medium text-gray-700">Rзон=</label>
                <input
                    type="number"
                    id="rzon"
                    name="rzon"
                    value={rzon}
                    onChange={(e) => onRzonChange(e.target.value)}
                    className="mt-1 w-full p-3 text-lg border border-gray-300 rounded-md shadow-sm"
                />
            </div>
            <button 
                onClick={onGenerate} 
                className="mt-4 w-full bg-teal-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition duration-150 ease-in-out">
                Tạo số ngẫu nhiên
            </button>
        </div>
    );
};
