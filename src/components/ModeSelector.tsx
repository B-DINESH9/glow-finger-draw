import { Pen, Eraser, Navigation } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export type DrawMode = 'draw' | 'eraser' | 'pointer';

interface ModeSelectorProps {
  mode: DrawMode;
  onSelect: (mode: DrawMode) => void;
}

export const ModeSelector = ({ mode, onSelect }: ModeSelectorProps) => {
  const modes = [
    { id: 'draw', icon: Pen, label: 'Draw' },
    { id: 'eraser', icon: Eraser, label: 'Eraser' },
    { id: 'pointer', icon: Navigation, label: 'Pointer' },
  ];

  return (
    <div className="flex bg-white/10 rounded-full p-1 border border-white/20 backdrop-blur-md">
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = mode === m.id;
        return (
          <button
            key={m.id}
            onClick={() => onSelect(m.id as DrawMode)}
            className={twMerge(
              clsx(
                "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-sm font-medium",
                isActive ? "bg-white text-black shadow-lg" : "text-white/70 hover:text-white hover:bg-white/10"
              )
            )}
          >
            <Icon size={16} />
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        );
      })}
    </div>
  );
};
