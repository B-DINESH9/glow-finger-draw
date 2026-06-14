import { ColorPicker } from './ColorPicker';
import { ModeSelector } from './ModeSelector';
import type { DrawMode } from './ModeSelector';
import { Camera, CameraOff, Trash2, Download, Settings2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ControlsPanelProps {
  isCameraActive: boolean;
  onToggleCamera: () => void;
  onClear: () => void;
  onSave: () => void;
  mode: DrawMode;
  onSelectMode: (mode: DrawMode) => void;
  color: string;
  onSelectColor: (color: string) => void;
  size: number;
  onChangeSize: (size: number) => void;
  glowIntensity: number;
  onChangeGlow: (val: number) => void;
  showLandmarks: boolean;
  onToggleLandmarks: () => void;
}

export const ControlsPanel = ({
  isCameraActive, onToggleCamera, onClear, onSave,
  mode, onSelectMode, color, onSelectColor,
  size, onChangeSize, glowIntensity, onChangeGlow,
  showLandmarks, onToggleLandmarks
}: ControlsPanelProps) => {
  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[95%] max-w-3xl flex flex-col gap-4 p-4 rounded-3xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-2xl"
    >
      <div className="flex flex-wrap justify-between items-center gap-4">
        {/* Actions */}
        <div className="flex gap-2">
          <button 
            onClick={onToggleCamera}
            className={`p-3 rounded-full transition-colors ${isCameraActive ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'}`}
            title={isCameraActive ? "Stop Camera" : "Start Camera"}
          >
            {isCameraActive ? <CameraOff size={20} /> : <Camera size={20} />}
          </button>
          
          <button 
            onClick={onClear}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Clear Canvas"
          >
            <Trash2 size={20} />
          </button>

          <button 
            onClick={onSave}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Save Image"
          >
            <Download size={20} />
          </button>
          
          <button 
            onClick={onToggleLandmarks}
            className={`p-3 rounded-full transition-colors ${showLandmarks ? 'bg-blue-500/30 text-blue-300' : 'bg-white/10 hover:bg-white/20 text-white'}`}
            title="Toggle Landmarks"
          >
            <Settings2 size={20} />
          </button>
        </div>

        <ModeSelector mode={mode} onSelect={onSelectMode} />
        
        {mode !== 'eraser' && (
           <ColorPicker selectedColor={color} onSelect={onSelectColor} />
        )}
      </div>

      <div className="flex flex-wrap gap-6 items-center px-2">
        <div className="flex-1 flex items-center gap-3">
          <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">Size</span>
          <input 
            type="range" min="2" max="30" value={size} 
            onChange={(e) => onChangeSize(Number(e.target.value))}
            className="flex-1 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
          />
        </div>
        <div className="flex-1 flex items-center gap-3">
          <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">Glow</span>
          <input 
            type="range" min="0" max="50" value={glowIntensity} 
            onChange={(e) => onChangeGlow(Number(e.target.value))}
            className="flex-1 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
          />
        </div>
      </div>
    </motion.div>
  );
};
