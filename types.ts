
export enum ShapeType {
    Rectangle = 'rectangle',
    Square = 'square',
    Circle = 'circle',
    Rhombus = 'rhombus',
}

interface BaseShape {
    id: string;
    type: ShapeType;
    x: number;
    y: number;
    color: string;
    isCalculated?: boolean;
}

export interface RectangleShape extends BaseShape {
    type: ShapeType.Rectangle;
    width: number;
    height: number;
}

export interface SquareShape extends BaseShape {
    type: ShapeType.Square;
    side: number;
}

export interface CircleShape extends BaseShape {
    type: ShapeType.Circle;
    radius: number;
}

export interface RhombusShape extends BaseShape {
    type: ShapeType.Rhombus;
    width: number;
    height: number;
}

export type Shape = RectangleShape | SquareShape | CircleShape | RhombusShape;

export interface ShapeParams {
    x: string;
    y: string;
    width: string;
    height: string;
    side: string;
    radius: string;
    rhombusWidth: string;
    rhombusHeight: string;
}

export interface CalculationRow {
    id: number;
    coords: { x: string; y: string };
    randoms: { x: number | null; y: number | null };
    results: { x: number | null; y: number | null };
    lookups: { x: number | null; y: number | null };
    finalCoords: { x: number | null; y: number | null };
}