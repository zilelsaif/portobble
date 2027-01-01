import { getVehicleDefinition } from '../data/vehicles';
import type { FerryState, LevelDefinition } from '../models/game';
import { BalanceSystem } from '../systems/BalanceSystem';
import { LevelValidator } from '../systems/LevelValidator';

export function showLoadingGuide(levelId: number, stars: Record<string, number>, skipped: boolean): boolean {
  return !skipped && levelId >= 1 && levelId <= 3 && !stars[String(levelId)];
}

export function loadingHint(level: LevelDefinition, state: FerryState): string {
  const full = state.placements.length === level.vehicles.length;
  const validation = full ? LevelValidator.validate(level, state) : undefined;
  if (validation?.valid) return 'All aboard! Tap SAIL.';

  if (validation && level.id <= 2) {
    return validation.code === 'UNBALANCED' ? 'Move a car to the other row.' : validation.message;
  }
  if (level.id === 1) {
    return state.placements.length ? 'Drag the second car to the other row.' : 'Drag the outlined car to the lit spaces.';
  }
  if (level.id === 2) {
    const bike = getVehicleDefinition('motorcycle').length;
    const car = getVehicleDefinition('car').length;
    return `Bike: ${bike} cell. Car: ${car} cells. Drag to check the fit.`;
  }

  const balance = BalanceSystem.calculate(level, state);
  if (!balance.valid) {
    const heavyRow = balance.value < 0 ? 'Top' : 'Bottom';
    const other = balance.value < 0 ? 'bottom' : 'top';
    return `${heavyRow} row too heavy. Shift weight to the ${other} row.`;
  }
  return 'Load both rows. Watch the balance gauge.';
}
