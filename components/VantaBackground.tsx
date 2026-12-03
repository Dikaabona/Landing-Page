import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type VantaEffectType = 'net' | 'fog';

interface VantaBackgroundProps {
  effect: VantaEffectType;
  className?: string;
  options?: Record<string, unknown>;
}

const VantaBackground: React.FC<VantaBackgroundProps> = ({
  effect,
  className = '',
  options = {},
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const optionsJson = JSON.stringify(options);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let isCancelled = false;
    let vantaInstance: { destroy: () => void } | null = null;

    const initVanta = async () => {
      try {
        // Patch THREE.VertexColors for compatibility with Vanta.js NET on Three r158+
        const patchedThree = {
          ...THREE,
          VertexColors: true,
        };
        (window as unknown as { THREE: typeof patchedThree }).THREE = patchedThree;

        const parsedOptions = JSON.parse(optionsJson) as Record<string, unknown>;

        const baseConfig = {
          el: container,
          THREE: patchedThree,
          mouseControls: true,
          touchControls: false,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          ...parsedOptions,
        };

        if (effect === 'net') {
          const mod = await import('vanta/dist/vanta.net.min');
          if (isCancelled) return;
          const createNet = mod.default;
          vantaInstance = createNet(baseConfig);
        } else if (effect === 'fog') {
          const mod = await import('vanta/dist/vanta.fog.min');
          if (isCancelled) return;
          const createFog = mod.default;
          vantaInstance = createFog(baseConfig);
        }
      } catch (err) {
        console.warn('Vanta WebGL fallback active:', err);
      }
    };

    initVanta();

    return () => {
      isCancelled = true;
      if (vantaInstance && typeof vantaInstance.destroy === 'function') {
        try {
          vantaInstance.destroy();
        } catch {
          // Ignore cleanup errors if WebGL context was already lost
        }
      }
    };
  }, [effect, optionsJson]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
};

export default VantaBackground;
