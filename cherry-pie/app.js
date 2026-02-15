import {main} from './three-scene.js';
import {onResults, modVal} from './media-pipe-hands.js';
import {Hands} from '@mediapipe/hands';
import {Camera} from '@mediapipe/camera_utils';
import {hydraVideo} from './hydra-video.js'
import { attachAudioToButton } from './process-audio.js';

const videoElement = document.getElementsByClassName('input_video')[0];
window.onload = function () {
    main();
}
const hands = new Hands({locateFile: (file) => {
  return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}});

hands.setOptions({
  maxNumHands: 2,
  modelComplexity: 1,
  minDetectionConfidence: 0.5,
  minTrackingConfidence: 0.5
});
hands.onResults(onResults);

const camera = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({image: videoElement});
  },
  width: 1280,
  height: 720
});

camera.start();
hydraVideo();
attachAudioToButton();
