import { describe, expect, it } from 'vitest';
import { getLevel } from '../src/data/levels';
import { getVehicleDefinition } from '../src/data/vehicles';
import type { FerryState, LaneIndex } from '../src/models/game';
import { loadingHint, showLoadingGuide } from '../src/ui/loadingGuide';

function load(id: number, ...lanes: LaneIndex[]): FerryState {
  const level = getLevel(id);
  const cursor = [0, 0];
  return { placements: lanes.map((lane, i) => {
    const vehicle = level.vehicles[i]!;
    const startCell = cursor[lane]!;
    cursor[lane] = startCell + getVehicleDefinition(vehicle.type).length;
    return { vehicleId: vehicle.id, lane, startCell };
  }) };
}

describe('First crossings', () => {
  it('limits tips to unfinished introductory routes and respects Skip', () => {
    expect(showLoadingGuide(1, {}, false)).toBe(true);
    expect(showLoadingGuide(2, { '1': 3 }, false)).toBe(true);
    expect(showLoadingGuide(3, { '3': 1 }, false)).toBe(false);
    expect(showLoadingGuide(1, {}, true)).toBe(false);
    expect(showLoadingGuide(4, {}, false)).toBe(false);
  });

  it('derives the first cue again when Undo or Reset empties the deck', () => {
    const level = getLevel(1);
    expect(loadingHint(level, load(1))).toContain('outlined');
    expect(loadingHint(level, load(1, 1))).toContain('second car');
    expect(loadingHint(level, load(1, 1, 1))).toContain('SAIL');
    expect(loadingHint(level, load(1, 1, 0))).toContain('SAIL');
  });

  it('distinguishes a single cell from the full car footprint', () => {
    expect(loadingHint(getLevel(2), load(2))).toContain('Bike: 1 cell. Car: 2 cells.');
    expect(loadingHint(getLevel(2), load(2, 0, 1, 0))).toContain('SAIL');
    expect(loadingHint(getLevel(2), load(2, 0, 0, 0))).toContain('SAIL');
  });

  it('identifies the heavy side in both directions and clears the warning when safe', () => {
    const level = getLevel(3);
    expect(loadingHint(level, load(3, 0, 0))).toContain('Top row too heavy');
    expect(loadingHint(level, load(3, 1, 1))).toContain('Bottom row too heavy');
    expect(loadingHint(level, load(3, 1, 1, 1))).toContain('top row');
    expect(loadingHint(level, load(3, 0, 1))).not.toContain('heavy');
    expect(loadingHint(level, load(3, 1, 1, 0))).toContain('SAIL');
  });
});
