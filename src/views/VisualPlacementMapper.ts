import type { LaneIndex, VehicleType } from '../models/game';
import { TOP_DOWN_PRESENTATION } from '../config/gameConfig';

export interface VisualProjection {
  x: number;
  y: number;
  containerScale: number;
  artOffsetX: number;
  artOffsetY: number;
  artScale: number;
  depth: number;
  overlayY: number;
}

const VEHICLE_CALIBRATION: Record<VehicleType, number> = {
  motorcycle: 1.06,
  car: 0.98,
  van: 0.93,
  ambulance: 0.91,
  truck: 0.84,
};

const depthAt = (x: number, y: number): number => 10 + y / 1000 + x / 1000000;

export class VisualPlacementMapper {
  static deck(type: VehicleType, lane: LaneIndex, logicalX: number, logicalY: number, topDown = TOP_DOWN_PRESENTATION): VisualProjection {
    if (topDown) return {
      x: logicalX,
      y: logicalY,
      containerScale: 1,
      artOffsetX: 0,
      artOffsetY: 0,
      artScale: 1,
      depth: depthAt(logicalX, logicalY),
      overlayY: -30,
    };
    const rear = lane === 0;
    const projectedY = logicalY + (rear ? -5 : 4);
    const perspectiveX = (195 - logicalX) * 0.25 + 30;
    return {
      x: logicalX,
      y: logicalY,
      containerScale: 0.92,
      artOffsetX: perspectiveX + (rear ? 2 : 0),
      artOffsetY: rear ? -4 : 2,
      artScale: VEHICLE_CALIBRATION[type] * (rear ? 0.9 : 1.03),
      depth: depthAt(logicalX, projectedY),
      overlayY: rear ? -31 : -35,
    };
  }

  static staging(type: VehicleType, index: number, topDown = TOP_DOWN_PRESENTATION): VisualProjection {
    if (topDown) {
      const column = index % 6;
      const row = Math.floor(index / 6);
      const x = 40 + column * 62;
      const y = 152 + row * 31;
      return { x, y, containerScale: 0.64, artOffsetX: 0, artOffsetY: 0, artScale: 1, depth: depthAt(x, y), overlayY: -30 };
    }
    const column = index % 3;
    const row = Math.floor(index / 3);
    const front = row % 2 === 1;
    const x = front ? 95 + column * 100 : 61 + column * 131;
    const y = 148 + row * 30 + (front ? 2 : -2);
    return {
      x,
      y,
      containerScale: 0.57,
      artOffsetX: (column - 1) * 2 + (front ? 2 : -1),
      artOffsetY: front ? 3 : -3,
      artScale: VEHICLE_CALIBRATION[type] * (front ? 1.62 : 1.5),
      depth: depthAt(x, y),
      overlayY: front ? -38 : -34,
    };
  }
}
