import { motion } from 'framer-motion';

export const COLORS = ["#00ffff", "#8a2be2", "#ff1493", "#00ff00", "#ffa500", "#ffffff"];

interface ColorPickerProps {
  selectedColor: string;
  onSelect: (color: string) => void;
}

export const ColorPicker = ({ selectedColor, onSelect }: ColorPickerProps) => {
  return (
    <div className="flex gap-3 justify-center">
      {COLORS.map((color) => (
        <motion.button
          key={color}
          onClick={() => onSelect(color)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`w-8 h-8 rounded-full border-2 transition-all ${
            selectedColor === color ? 'border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'border-transparent opacity-80'
          }`}
          style={{ 
            backgroundColor: color,
            boxShadow: selectedColor === color ? `0 0 15px ${color}` : 'none'
          }}
          title={color}
        />
      ))}
    </div>
  );
};
