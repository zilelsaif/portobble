import Phaser from 'phaser';
import { DEBUG_MODE, GAME_CONFIG, USE_HF03 } from './config/gameConfig';
import { BootScene } from './scenes/BootScene';
import { GameScene } from './scenes/GameScene';
import { LevelSelectScene } from './scenes/LevelSelectScene';
import { TitleScene } from './scenes/TitleScene';
import './style.css';

// On the A10 Windows desktop, Canvas avoids the cost of compositing the layered HF03 scene in WebGL.
const useCanvas = USE_HF03 && navigator.platform.startsWith('Win') && navigator.hardwareConcurrency <= 4
  && !(DEBUG_MODE && new URLSearchParams(location.search).has('autoRenderer'));

new Phaser.Game({
  type: useCanvas ? Phaser.CANVAS : Phaser.AUTO,
  parent: 'game',
  width: GAME_CONFIG.width,
  height: GAME_CONFIG.height,
  backgroundColor: GAME_CONFIG.colors.deepWater,
  scene: [BootScene, TitleScene, LevelSelectScene, GameScene],
  render: { antialias: true, roundPixels: true },
  input: { activePointers: 3, touch: { capture: true } },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GAME_CONFIG.width,
    height: GAME_CONFIG.height,
  },
});
