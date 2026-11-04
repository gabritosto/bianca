import React from 'react';

interface WireframeButtonProps {
  label: string;
  onClick: () => void;
  direction?: 'forward' | 'backward';
}

export const WireframeButton: React.FC<WireframeButtonProps> = ({
  label,
  onClick,
  direction = 'forward',
}) => {
  return (
    <div className="relative group">
      {/* Corner wireframe guide marks */}
      <span className="absolute -top-2 -left-2 text-[10px] font-mono text-neutral-400 select-none pointer-events-none">
        ┌
      </span>
      <span className="absolute -top-2 -right-2 text-[10px] font-mono text-neutral-400 select-none pointer-events-none">
        ┐
      </span>
      <span className="absolute -bottom-2 -left-2 text-[10px] font-mono text-neutral-400 select-none pointer-events-none">
        └
      </span>
      <span className="absolute -bottom-2 -right-2 text-[10px] font-mono text-neutral-400 select-none pointer-events-none">
        ┘
      </span>

      <button
        type="button"
        onClick={onClick}
        className="relative flex items-center justify-center gap-3 px-8 py-3.5 min-w-[170px] min-h-[48px] bg-white text-black font-mono font-bold text-base tracking-wider border-2 border-black rounded-none shadow-[4px_4px_0px_0px_#000000] hover:bg-neutral-100 hover:shadow-[5px_5px_0px_0px_#000000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black transition-all cursor-pointer select-none"
        aria-label={label}
      >
        {direction === 'backward' && (
          <span className="font-mono text-lg font-bold leading-none select-none" aria-hidden="true">
            ←
          </span>
        )}
        <span>{label}</span>
        {direction === 'forward' && (
          <span className="font-mono text-lg font-bold leading-none select-none" aria-hidden="true">
            →
          </span>
        )}
      </button>

      {/* Wireframe spec label underneath button */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest bg-white px-1 border border-neutral-300">
          btn:{label}
        </span>
      </div>
    </div>
  );
};
