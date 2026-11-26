import { Check } from 'lucide-react';

interface GlassToastProps {
  message: string | null;
}

export function GlassToast({ message }: GlassToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 px-4"
    >
      <div className="liquid-glass-elevated inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-medium text-[#FAFAFA]">
        <span
          aria-hidden="true"
          className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#FAFAFA] text-[#09090B]"
        >
          <Check className="h-3 w-3" />
        </span>
        <span className="font-mono">{message}</span>
      </div>
    </div>
  );
}
