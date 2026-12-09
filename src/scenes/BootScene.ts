import Phaser from 'phaser';
import { DEBUG_MODE, TOP_DOWN_PRESENTATION } from '../config/gameConfig';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }
  preload(): void {
    this.load.image('title-hero', 'assets/branding/portobble-title-hero.webp');
    this.load.image('ferry', 'assets/gameplay/ferry.webp');
    for (const vehicle of ['motorcycle', 'car', 'van', 'ambulance', 'truck']) {
      this.load.image(`vehicle-${vehicle}`, `assets/gameplay/vehicle-${vehicle}.webp`);
    }
    this.load.image('harbour-A', 'assets/gameplay/harbour-brindle.webp');
    this.load.image('harbour-B', 'assets/gameplay/harbour-seabrook.webp');
    this.load.image('harbour-C', 'assets/gameplay/harbour-marlow.webp');
    this.load.image('harbour-D', 'assets/gameplay/harbour-ironhaven.webp');
    if (TOP_DOWN_PRESENTATION) {
      this.load.image('hf02-ferry', 'assets/hf02-topdown/ferry.svg');
      this.load.image('hf02-harbour-A', 'assets/hf02-topdown/harbour-brindle.svg');
      this.load.image('hf02-harbour-B', 'assets/hf02-topdown/harbour-seabrook.svg');
      this.load.image('hf02-harbour-C', 'assets/hf02-topdown/harbour-marlow.svg');
      this.load.image('hf02-harbour-D', 'assets/hf02-topdown/harbour-ironhaven.svg');
      for (const vehicle of ['motorcycle', 'car', 'van', 'ambulance', 'truck']) {
        this.load.image(`hf02-vehicle-${vehicle}`, `assets/hf02-topdown/vehicle-${vehicle}.svg`);
      }
    }
  }

  create(): void {
    const requestedLevel = Number(new URLSearchParams(window.location.search).get('level'));
    if (DEBUG_MODE && Number.isInteger(requestedLevel) && requestedLevel >= 1 && requestedLevel <= 50) {
      this.scene.start('Game', { levelId: requestedLevel });
    } else this.scene.start('Title');
  }
}
