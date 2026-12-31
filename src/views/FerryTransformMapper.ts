export interface Point2D { x: number; y: number }

export interface FerryTransform {
  centerX: number;
  centerY: number;
  angleDegrees: number;
  scaleX?: number;
  scaleY?: number;
}

const radians = (degrees: number): number => degrees * Math.PI / 180;

export class FerryTransformMapper {
  static toWorld(local: Point2D, transform: FerryTransform): Point2D {
    const angle = radians(transform.angleDegrees);
    const x = local.x * (transform.scaleX ?? 1);
    const y = local.y * (transform.scaleY ?? 1);
    return {
      x: transform.centerX + x * Math.cos(angle) - y * Math.sin(angle),
      y: transform.centerY + x * Math.sin(angle) + y * Math.cos(angle),
    };
  }

  static toLocal(world: Point2D, transform: FerryTransform): Point2D {
    const angle = radians(-transform.angleDegrees);
    const dx = world.x - transform.centerX;
    const dy = world.y - transform.centerY;
    return {
      x: (dx * Math.cos(angle) - dy * Math.sin(angle)) / (transform.scaleX ?? 1),
      y: (dx * Math.sin(angle) + dy * Math.cos(angle)) / (transform.scaleY ?? 1),
    };
  }
}
