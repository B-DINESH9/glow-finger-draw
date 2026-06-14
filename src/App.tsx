import { useRef, useState, useEffect } from 'react';
import { ControlsPanel } from './components/ControlsPanel';
import type { DrawMode } from './components/ModeSelector';
import { COLORS } from './components/ColorPicker';
import { useHandTracking } from './hooks/useHandTracking';
import { useSmoothDrawing } from './hooks/useSmoothDrawing';

const drawConnectors = (window as any).drawConnectors;
const drawLandmarks = (window as any).drawLandmarks;
const HAND_CONNECTIONS = (window as any).HAND_CONNECTIONS;

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const landmarksCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [mode, setMode] = useState<DrawMode>('draw');
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(10);
  const [glowIntensity, setGlowIntensity] = useState(25);
  const [showLandmarks, setShowLandmarks] = useState(true);
  
  const lastDrawTimeRef = useRef<number>(0);

  const { addPoint, stopDrawing, clearCanvas } = useSmoothDrawing({ canvasRef });

  const { error } = useHandTracking({
    videoRef,
    isCameraActive,
    onResults: (results, gestureState) => {
      // Draw landmarks if enabled
      if (landmarksCanvasRef.current) {
        const ctx = landmarksCanvasRef.current.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.clearRect(0, 0, landmarksCanvasRef.current.width, landmarksCanvasRef.current.height);
          if (results.multiHandLandmarks && showLandmarks) {
            for (const landmarks of results.multiHandLandmarks) {
              drawConnectors(ctx, landmarks, HAND_CONNECTIONS, { color: '#00FFFF', lineWidth: 2 });
              drawLandmarks(ctx, landmarks, { color: '#8A2BE2', lineWidth: 2, radius: 4 });
            }
          }

          if (mode === 'pointer' && gestureState.pointer) {
             const cx = gestureState.pointer.x * landmarksCanvasRef.current.width;
             const cy = gestureState.pointer.y * landmarksCanvasRef.current.height;
             ctx.beginPath();
             ctx.arc(cx, cy, size, 0, 2 * Math.PI);
             ctx.fillStyle = color;
             ctx.shadowBlur = glowIntensity;
             ctx.shadowColor = color;
             ctx.fill();
             ctx.lineWidth = size * 0.3;
             ctx.strokeStyle = '#ffffff';
             ctx.stroke();
          }
          ctx.restore();
        }
      }

      // Handle drawing logic
      if (!gestureState.pointer || mode === 'pointer') {
        stopDrawing();
        return;
      }

      const canvas = canvasRef.current;
      if (!canvas) return;

      // Convert normalized coordinates to canvas coordinates (mirroring X)
      const x = (1 - gestureState.pointer.x) * canvas.width;
      const y = gestureState.pointer.y * canvas.height;

      if (gestureState.isDrawMode || (gestureState.isDrawMode && mode === 'eraser')) {
        addPoint({ x, y }, color, size, glowIntensity, mode === 'eraser');
        lastDrawTimeRef.current = Date.now();
      } else if (gestureState.isPauseMode || gestureState.isClearMode) {
        stopDrawing();
      } else {
        if (Date.now() - lastDrawTimeRef.current > 150) {
          stopDrawing();
        }
      }
    }
  });

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && videoRef.current) {
        // We match canvas resolution to window
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
      if (landmarksCanvasRef.current) {
        landmarksCanvasRef.current.width = window.innerWidth;
        landmarksCanvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    // Timeout to ensure elements are rendered
    setTimeout(handleResize, 100); 
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSave = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = 'glow-finger-drawing.png';
    link.href = canvasRef.current.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans">
      {/* Header */}
      <div className="absolute top-6 left-0 right-0 z-20 text-center pointer-events-none">
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
          Glow Finger Draw
        </h1>
        <p className="text-white/60 mt-2 text-sm uppercase tracking-widest">
          Draw glowing letters in the air
        </p>
      </div>

      {/* Video Layer */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover -scale-x-100"
        playsInline
        muted
      />

      {/* Drawing Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Landmarks Canvas Layer */}
      <canvas
        ref={landmarksCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none -scale-x-100"
      />

      {/* Overlay when camera is off */}
      {!isCameraActive && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center">
          <div className="text-center p-8 rounded-3xl bg-white/5 border border-white/10 max-w-md">
            <h2 className="text-2xl text-white mb-4">Camera Inactive</h2>
            <p className="text-white/70 mb-6">
              Turn on the camera to start drawing with your finger.
            </p>
            <button
              onClick={() => setIsCameraActive(true)}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all"
            >
              Start Camera
            </button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-30 bg-red-500/20 text-red-200 px-6 py-3 rounded-full border border-red-500/30 backdrop-blur-md text-center max-w-sm">
          {error}
        </div>
      )}

      {/* Controls */}
      <ControlsPanel
        isCameraActive={isCameraActive}
        onToggleCamera={() => setIsCameraActive(!isCameraActive)}
        onClear={clearCanvas}
        onSave={handleSave}
        mode={mode}
        onSelectMode={setMode}
        color={color}
        onSelectColor={setColor}
        size={size}
        onChangeSize={setSize}
        glowIntensity={glowIntensity}
        onChangeGlow={setGlowIntensity}
        showLandmarks={showLandmarks}
        onToggleLandmarks={() => setShowLandmarks(!showLandmarks)}
      />
    </div>
  );
}

export default App;
