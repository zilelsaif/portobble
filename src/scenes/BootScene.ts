import Phaser from 'phaser';
import { ART_PREFIX, DEBUG_MODE, USE_HF03, TOP_DOWN_PRESENTATION } from '../config/gameConfig';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }
  preload(): void {
    this.load.image('title-hero', 'assets/branding/portobble-title-hero.webp');
    const vehicles = ['motorcycle', 'car', 'van', 'ambulance', 'truck'];
    const ports = { A: 'brindle', B: 'seabrook', C: 'marlow', D: 'ironhaven' };
    const folder = USE_HF03 ? 'assets/hf03-candidates' : TOP_DOWN_PRESENTATION ? 'assets/hf02-topdown' : 'assets/gameplay';
    const extension = TOP_DOWN_PRESENTATION && !USE_HF03 ? 'svg' : 'webp';
    const ferry = USE_HF03 ? 'ferry-candidate' : 'ferry';
    this.load.image(`${ART_PREFIX}ferry`, `${folder}/${ferry}.${extension}`);
    for (const vehicle of vehicles) {
      const suffix = USE_HF03 && (vehicle === 'car' || vehicle === 'truck') ? '-candidate' : '';
      this.load.image(`${ART_PREFIX}vehicle-${vehicle}`, `${folder}/vehicle-${vehicle}${suffix}.${extension}`);
    }
    for (const [id, name] of Object.entries(ports)) {
      // The approved first quay predates the per-port filenames.
      const art = USE_HF03 && id === 'A' ? 'overhead' : name;
      this.load.image(`${ART_PREFIX}harbour-${id}`, `${folder}/harbour-${art}.${extension}`);
    }
  }

  create(): void {
    const requestedLevel = Number(new URLSearchParams(window.location.search).get('level'));
    if (DEBUG_MODE && Number.isInteger(requestedLevel) && requestedLevel >= 1 && requestedLevel <= 50) {
      this.scene.start('Game', { levelId: requestedLevel });
    } else this.scene.start('Title');
  }
}
