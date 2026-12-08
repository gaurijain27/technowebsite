import React from 'react';
import { Sparkles } from 'lucide-react';

interface FallbackCoreProps {
  className?: string;
  onClick?: () => void;
}

export const FallbackCore: React.FC<FallbackCoreProps> = ({ className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`relative flex items-center justify-center cursor-pointer select-none ${className}`}
      aria-label="The Innovation Core"
      role="img"
    >
      {/* Outer ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sage/30 via-mint/20 to-lilac/30 rounded-full blur-2xl opacity-75" />

      {/* Outer orbital boundary */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-forest/15 flex items-center justify-center">
        {/* Secondary ring */}
        <div className="absolute inset-6 rounded-full border border-forest/10 border-dashed" />

        {/* Orbiting geometric node 1 (Top Right) */}
        <div className="absolute -top-1 right-12 w-8 h-8 rounded-lg bg-lilac/80 border border-paper shadow-md rotate-12 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-paper" />
        </div>

        {/* Orbiting geometric node 2 (Bottom Left) */}
        <div className="absolute bottom-6 left-6 w-9 h-9 rounded-xl bg-peach/80 border border-paper shadow-md -rotate-12 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-paper" />
        </div>

        {/* Orbiting geometric node 3 (Far Right) */}
        <div className="absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 rounded-full bg-sage border border-paper shadow-md" />

        {/* Orbiting geometric node 4 (Top Left) */}
        <div className="absolute top-8 left-10 w-7 h-7 rounded-md bg-forest/20 border border-forest/30 rotate-45" />

        {/* Connecting filament SVG lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 320 320">
          <line x1="160" y1="160" x2="250" y2="40" stroke="#B8ADEA" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <line x1="160" y1="160" x2="60" y2="260" stroke="#F1C8A8" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <line x1="160" y1="160" x2="310" y2="160" stroke="#A9C9B2" strokeWidth="1" opacity="0.5" />
          <line x1="160" y1="160" x2="70" y2="70" stroke="#315B4C" strokeWidth="1" opacity="0.4" />
        </svg>

        {/* Central Translucent Sphere */}
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-paper/90 via-sage/40 to-mint/60 border border-paper/80 shadow-[0_10px_35px_rgba(23,45,41,0.12)] backdrop-blur-md flex items-center justify-center overflow-hidden">
          {/* Inner Light Core */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-lilac to-paper opacity-90 shadow-[0_0_20px_#B8ADEA] flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-forest/70" />
          </div>

          {/* Glass reflection highlight */}
          <div className="absolute top-3 left-4 w-12 h-6 rounded-full bg-paper/60 blur-[1px] rotate-[-30deg]" />
        </div>
      </div>
    </div>
  );
};
