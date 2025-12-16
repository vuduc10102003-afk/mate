import { Shape, ShapeType, CircleShape, RhombusShape } from '../types';

// Helper for Circle-Rectangle intersection
function checkCircleRectangleIntersection(circle: CircleShape, rect: { x: number, y: number, width: number, height: number }): boolean {
    // Find the closest point on the rectangle to the circle's center
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));

    // Calculate the distance between the closest point and the circle's center
    const distanceX = circle.x - closestX;
    const distanceY = circle.y - closestY;

    // If the distance is less than the circle's radius, they intersect
    const distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);
    return distanceSquared <= (circle.radius * circle.radius);
}

// Checks if a calculated circle intersects with any manual shape
export function checkIntersection(circle: CircleShape, otherShape: Shape): boolean {
    switch (otherShape.type) {
        case ShapeType.Rectangle: {
            return checkCircleRectangleIntersection(circle, otherShape);
        }
        case ShapeType.Square: {
            const rect = { 
                x: otherShape.x, 
                y: otherShape.y, 
                width: otherShape.side, 
                height: otherShape.side 
            };
            return checkCircleRectangleIntersection(circle, rect);
        }
        case ShapeType.Circle: {
            const c2 = otherShape as CircleShape;
            const distanceX = circle.x - c2.x;
            const distanceY = circle.y - c2.y;
            const distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);
            const radiiSum = circle.radius + c2.radius;
            return distanceSquared <= (radiiSum * radiiSum);
        }
        case ShapeType.Rhombus: {
            // Approximate rhombus intersection by checking its bounding box.
            // This is simpler and faster than precise line-segment collision.
            const rhombus = otherShape as RhombusShape;
            const rhombusAsRect = {
                x: rhombus.x - rhombus.width / 2,
                y: rhombus.y - rhombus.height / 2,
                width: rhombus.width,
                height: rhombus.height,
            };
            return checkCircleRectangleIntersection(circle, rhombusAsRect);
        }
        default:
            return false;
    }
}
