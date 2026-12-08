import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { InnovationCore } from './InnovationCore';
import { FallbackCore } from './FallbackCore';

interface InnovationCoreCanvasProps {
  className?: string;
  simplified?: boolean;
}

export const InnovationCoreCanvas: React.FC<InnovationCoreCanvasProps> = ({
  className = 'w-full h-full min-h-[380px]',
  simplified = false,
}) => {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    // Check reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleMotionChange);

    // Test WebGL context support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }

    return () => mediaQuery.removeEventListener('change', handleMotionChange);
  }, []);

  // Show fallback if WebGL unavailable or reduced motion enabled
  if (hasWebGL === false || prefersReducedMotion) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <FallbackCore />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      <Suspense fallback={<FallbackCore />}>
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 42 }}
          dpr={[1, typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          className="cursor-grab active:cursor-grabbing"
        >
          <InnovationCore
            interactive={true}
            simplified={simplified}
            onCoreClick={() => setClickCount((c) => c + 1)}
          />
        </Canvas>
      </Suspense>

      {/* Floating subtle interaction hint */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 pointer-events-none text-center">
        <span className="text-[10px] font-mono text-muted/80 tracking-wider uppercase bg-paper/60 backdrop-blur-sm px-3 py-1 rounded-full border border-clubBorder shadow-xs">
          {clickCount > 0 ? '✨ Core Activated // Click again to cycle' : 'Interactive 3D Core // Click or Hover'}
        </span>
      </div>
    </div>
  );
};
