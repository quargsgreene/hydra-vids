import {drawConnectors, drawLandmarks} from '@mediapipe/drawing_utils';
import {HAND_CONNECTIONS} from '@mediapipe/hands';

export let modVal = 0.0001;
export let landmarks = [];
const canvasElement = document.getElementsByClassName('output_canvas')[0];
const canvasCtx = canvasElement.getContext('2d');

export function updateLandmarks(results) {
  if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
    return;
  }
  landmarks = results.multiHandLandmarks[0].map(landmark => landmark.x);
}

export function updateModVal(newVal) {
  modVal = Math.abs(newVal);
}

export function onResults(results) {
  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
  canvasCtx.drawImage(
      results.image, 0, 0, canvasElement.width, canvasElement.height);
  if (results.multiHandLandmarks) {
    for (const landmarks of results.multiHandLandmarks) {
      drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS,
                     {color: '#FFFFFF', lineWidth: 5});
      drawLandmarks(canvasCtx, landmarks, {color: '#FFFFFF', lineWidth: 2});
    }
  }
  updateLandmarks(results);
  if(landmarks.length > 0){
    updateModVal(landmarks[0]*100);
  }
  canvasCtx.restore();
}

