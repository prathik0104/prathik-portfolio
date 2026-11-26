import type { HTMLAttributes, PointerEvent, ReactNode } from 'react';
import { computeSpotlightCoords } from '../utils/portfolioLogic';

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
  elevated?: boolean;
}

/**
 * Liquid Glass container with cursor-tracking radial spotlight and specular border refraction.
 */
export function GlassCard({
  children,
  className = '',
  interactive = true,
  elevated = false,
  onPointerMove,
  ...rest
}: GlassCardProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (interactive) {
      const rect = event.currentTarget.getBoundingClientRect();
      const { xPercent, yPercent } = computeSpotlightCoords(event.clientX, event.clientY, rect);
      event.currentTarget.style.setProperty('--mx', `${xPercent}%`);
      event.currentTarget.style.setProperty('--my', `${yPercent}%`);
    }
    onPointerMove?.(event);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`${elevated ? 'liquid-glass-elevated' : 'liquid-glass'} ${
        interactive ? 'glass-spotlight' : ''
      } rounded-2xl ${className}`}
      {...rest}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
