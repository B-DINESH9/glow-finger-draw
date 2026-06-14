import type { LandmarkList } from '@mediapipe/hands';

export interface GestureState {
  isDrawMode: boolean;
  isPauseMode: boolean;
  isClearMode: boolean;
  pointer: { x: number; y: number } | null;
}

export const detectGesture = (landmarks: LandmarkList): GestureState => {
  if (!landmarks || landmarks.length === 0) {
    return { isDrawMode: false, isPauseMode: false, isClearMode: false, pointer: null };
  }

  // A finger is considered "up" if its tip y is less than its PIP y.
  // Note: Y goes down in browser coords, so tip.y < pip.y means pointing UP.
  const indexUp = landmarks[8].y < landmarks[6].y;
  const middleUp = landmarks[12].y < landmarks[10].y;
  const ringUp = landmarks[16].y < landmarks[14].y;
  const pinkyUp = landmarks[20].y < landmarks[18].y;
  
  // Draw Gesture: Index finger up, middle finger down
  const isDrawMode = indexUp && !middleUp;
  
  // Pause Gesture: Open palm (all fingers up)
  const isPauseMode = indexUp && middleUp && ringUp && pinkyUp;
  
  // Clear Gesture: Could be same as pause, but we'll stick to what was requested:
  // "Optional: if all fingers are raised for 2 seconds..." We'll just return the raw flag.
  const isClearMode = indexUp && middleUp && ringUp && pinkyUp; 

  return {
    isDrawMode,
    isPauseMode,
    isClearMode,
    pointer: { x: landmarks[8].x, y: landmarks[8].y }
  };
};
