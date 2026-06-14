import { useEffect, useRef, useState, useCallback } from 'react';
import type { Results, Hands as HandsType } from '@mediapipe/hands';
import { detectGesture } from '../utils/gestureDetection';
import type { GestureState } from '../utils/gestureDetection';

const Hands = (window as any).Hands;
const Camera = (window as any).Camera;

interface UseHandTrackingProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isCameraActive: boolean;
  onResults: (results: Results, gestureState: GestureState) => void;
}

export const useHandTracking = ({ videoRef, isCameraActive, onResults }: UseHandTrackingProps) => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handsRef = useRef<HandsType | null>(null);
  const cameraRef = useRef<any>(null);
  
  // Use a ref to store the latest onResults callback to prevent re-initializing MediaPipe on every state change
  const onResultsRef = useRef(onResults);
  useEffect(() => {
    onResultsRef.current = onResults;
  }, [onResults]);

  const initMediaPipe = useCallback(() => {
    if (!videoRef.current) return;

    try {
      const hands = new Hands({
        locateFile: (file: string) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
        }
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.7,
        minTrackingConfidence: 0.7
      });

      hands.onResults((results: Results) => {
        let gestureState: GestureState = { isDrawMode: false, isPauseMode: false, isClearMode: false, pointer: null };
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          gestureState = detectGesture(results.multiHandLandmarks[0]);
        }
        if (onResultsRef.current) {
          onResultsRef.current(results, gestureState);
        }
      });

      handsRef.current = hands;

      const camera = new Camera(videoRef.current, {
        onFrame: async () => {
          if (videoRef.current && handsRef.current && videoRef.current.readyState >= 2) {
            try {
              await handsRef.current.send({ image: videoRef.current });
            } catch (e) {
              console.error("Error sending frame to MediaPipe:", e);
            }
          }
        },
        width: 1280,
        height: 720
      });

      cameraRef.current = camera;
      setIsReady(true);
    } catch (err) {
      console.error("Error initializing MediaPipe:", err);
      setError("Failed to initialize hand tracking.");
    }
  }, [videoRef]); // Removed onResults from dependency array

  useEffect(() => {
    initMediaPipe();
    return () => {
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
      if (handsRef.current) {
        handsRef.current.close();
      }
    };
  }, [initMediaPipe]);

  useEffect(() => {
    if (isReady && isCameraActive && cameraRef.current) {
      cameraRef.current.start().catch((e: any) => {
        console.error("Camera start error:", e);
        setError("Camera permission denied or not found.");
      });
    } else if (!isCameraActive && cameraRef.current) {
      cameraRef.current.stop();
    }
  }, [isReady, isCameraActive]);

  return { isReady, error };
};
