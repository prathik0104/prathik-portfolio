import { useRef, useState, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { computeMagneticOffset } from '../utils/portfolioLogic';

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'glass' | 'ghost';
  maxShift?: number;
}

export function MagneticButton({
  children,
  variant = 'glass',
  maxShift = 5,
  className = '',
  onPointerMove,
  onPointerLeave,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (ref.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const rect = ref.current.getBoundingClientRect();
      setOffset(computeMagneticOffset(event.clientX, event.clientY, rect, maxShift));
    }
    onPointerMove?.(event);
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onPointerLeave?.(event);
  };

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#FAFAFA] text-[#09090B] font-semibold hover:bg-white shadow-[0_12px_32px_-12px_rgba(255,255,255,0.45)]'
      : variant === 'glass'
        ? 'liquid-glass-pill text-[#FAFAFA] hover:border-white/30 hover:bg-white/[0.08]'
        : 'text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.05]';

  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-[transform,background-color,border-color,color,box-shadow] duration-150 ease-out active:scale-[0.98] ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
