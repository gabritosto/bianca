import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WireframeButton } from './WireframeButton';

interface IPhone13MiniFrameProps {
  currentPage: 1 | 2;
  onNavigate: (page: 1 | 2) => void;
  showGridOverlay: boolean;
  scale: number;
}

export const IPhone13MiniFrame: React.FC<IPhone13MiniFrameProps> = ({
  currentPage,
  onNavigate,
  showGridOverlay,
  scale,
}) => {
  const direction = currentPage === 2 ? 1 : -1;

  const pageVariants = {
    initial: (dir: number) => ({
      x: dir > 0 ? 320 : -320,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: 'spring' as const, stiffness: 340, damping: 32 },
        opacity: { duration: 0.18 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -320 : 320,
      opacity: 0,
      transition: {
        x: { type: 'spring' as const, stiffness: 340, damping: 32 },
        opacity: { duration: 0.18 },
      },
    }),
  };

  return (
    <div
      className="relative flex items-center justify-center transition-transform duration-200"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      {/* Outer dimension guide markers (Architectural wireframe specs) */}
      <div className="absolute -top-10 left-0 right-0 flex items-center justify-between text-[11px] font-mono text-neutral-600 select-none pointer-events-none px-4">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-[1px] bg-neutral-400"></span>
          <span>iPhone 13 mini</span>
          <span className="text-neutral-400">/</span>
          <span>5.4&quot; Super Retina XDR</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="border border-neutral-400 px-1 py-0.5 text-[10px] bg-white">
            375 × 812 pt
          </span>
        </span>
      </div>

      {/* Dimension Line - Top Width */}
      <div className="absolute -top-4 left-6 right-6 flex items-center pointer-events-none select-none">
        <div className="w-[1px] h-2 bg-neutral-400"></div>
        <div className="flex-1 h-[1px] bg-neutral-300 relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] font-mono bg-neutral-100 px-1 text-neutral-500">
            375 pt
          </span>
        </div>
        <div className="w-[1px] h-2 bg-neutral-400"></div>
      </div>

      {/* Dimension Line - Right Height */}
      <div className="absolute -right-7 top-6 bottom-6 flex flex-col items-center pointer-events-none select-none">
        <div className="w-2 h-[1px] bg-neutral-400"></div>
        <div className="flex-1 w-[1px] bg-neutral-300 relative">
          <span className="absolute top-1/2 -left-3 -translate-y-1/2 -rotate-90 text-[9px] font-mono bg-neutral-100 px-1 text-neutral-500 whitespace-nowrap">
            812 pt
          </span>
        </div>
        <div className="w-2 h-[1px] bg-neutral-400"></div>
      </div>

      {/* Device Physical Frame Wrapper */}
      <div className="relative">
        {/* Left Side Buttons (Wireframe outlines) */}
        {/* Silent / Ring switch */}
        <div
          className="absolute -left-[5px] top-[115px] w-[5px] h-[26px] bg-white border-2 border-r-0 border-black rounded-l-[3px]"
          title="Silent Switch"
        />
        {/* Volume Up */}
        <div
          className="absolute -left-[6px] top-[160px] w-[6px] h-[50px] bg-white border-2 border-r-0 border-black rounded-l-[3px]"
          title="Volume +"
        />
        {/* Volume Down */}
        <div
          className="absolute -left-[6px] top-[225px] w-[6px] h-[50px] bg-white border-2 border-r-0 border-black rounded-l-[3px]"
          title="Volume -"
        />

        {/* Right Side Button (Power / Side Button) */}
        <div
          className="absolute -right-[6px] top-[175px] w-[6px] h-[68px] bg-white border-2 border-l-0 border-black rounded-r-[3px]"
          title="Side Button"
        />

        {/* iPhone 13 mini Outer Bezel Chassis */}
        <div className="w-[399px] h-[836px] bg-white border-[3px] border-black rounded-[52px] shadow-[10px_10px_0px_0px_#000000] p-[10px] flex items-center justify-center relative">
          {/* Inner Screen Viewport: Exactly 375 x 812 pt with dynamic background */}
          <div
            className={`w-[375px] h-[812px] border-2 border-black rounded-[42px] overflow-hidden relative flex flex-col justify-between select-none transition-colors duration-300 ${
              currentPage === 1 ? 'bg-red-600' : 'bg-white'
            }`}
          >
            {/* Optional Wireframe Grid Pattern Inside Device */}
            {showGridOverlay && (
              <div
                className={`absolute inset-0 pointer-events-none z-10 ${
                  currentPage === 1 ? 'bg-wireframe-grid opacity-35 invert' : 'bg-wireframe-grid opacity-70'
                }`}
              />
            )}

            {/* iPhone 13 mini Notch (20% narrower than older notch) */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[124px] h-[28px] bg-white border-b-2 border-x-2 border-black rounded-b-[16px] z-30 flex items-center justify-center gap-3 px-3 shadow-[0px_1px_0px_0px_#000000] pointer-events-none">
              {/* Speaker Earpiece Grill */}
              <div className="w-10 h-1 border border-black bg-neutral-200 rounded-full" />
              {/* Front Camera Lens */}
              <div className="w-2.5 h-2.5 rounded-full border border-black bg-white flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-black" />
              </div>
            </div>

            {/* Wireframe Status Bar - adapts text and icons for contrast */}
            <div
              className={`w-full h-11 px-7 pt-2 flex items-center justify-between font-mono text-[11px] font-bold z-20 pointer-events-none transition-colors duration-200 ${
                currentPage === 1 ? 'text-white' : 'text-black'
              }`}
            >
              {/* Left: Time */}
              <div className="tracking-tight">9:41</div>

              {/* Right: Cellular, WiFi, Battery Wireframe Icons */}
              <div className="flex items-center gap-2">
                {/* Cellular Signal Bars */}
                <div className="flex items-end gap-[1.5px] h-3" aria-label="Cellular Signal">
                  <div
                    className={`w-[2.5px] h-1 border transition-colors ${
                      currentPage === 1 ? 'bg-white border-white' : 'bg-black border-black'
                    }`}
                  />
                  <div
                    className={`w-[2.5px] h-1.5 border transition-colors ${
                      currentPage === 1 ? 'bg-white border-white' : 'bg-black border-black'
                    }`}
                  />
                  <div
                    className={`w-[2.5px] h-2 border transition-colors ${
                      currentPage === 1 ? 'bg-white border-white' : 'bg-black border-black'
                    }`}
                  />
                  <div
                    className={`w-[2.5px] h-2.5 border transition-colors ${
                      currentPage === 1 ? 'bg-white border-white' : 'bg-black border-black'
                    }`}
                  />
                </div>

                {/* WiFi Icon */}
                <svg
                  className="w-3.5 h-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-label="Wi-Fi"
                >
                  <path d="M12 20h.01" />
                  <path d="M8.5 16.429a5 5 0 0 1 7 0" />
                  <path d="M5 12.859a10 10 0 0 1 14 0" />
                  <path d="M1.5 9.288a15 15 0 0 1 21 0" />
                </svg>

                {/* Battery Icon */}
                <div className="flex items-center">
                  <div
                    className={`w-5 h-2.5 border-[1.5px] rounded-[3px] p-[1px] flex items-center transition-colors ${
                      currentPage === 1 ? 'border-white' : 'border-black'
                    }`}
                  >
                    <div
                      className={`w-3 h-1.5 rounded-[1px] transition-colors ${
                        currentPage === 1 ? 'bg-white' : 'bg-black'
                      }`}
                    />
                  </div>
                  <div
                    className={`w-[1.5px] h-1 rounded-r-[1px] transition-colors ${
                      currentPage === 1 ? 'bg-white' : 'bg-black'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Wireframe Screen Header / Page Watermark */}
            <div
              className={`px-6 pt-1 flex items-center justify-between font-mono text-[9px] select-none uppercase tracking-wider z-20 pointer-events-none transition-colors duration-200 ${
                currentPage === 1 ? 'text-white/80' : 'text-neutral-400'
              }`}
            >
              <span>View: Screen_{currentPage}</span>
              <span>{currentPage === 1 ? 'Pagina 1 (Rosso)' : 'Pagina 2'}</span>
            </div>

            {/* Main Content Area - Strictly Empty Except For The Single Button */}
            <div className="flex-1 relative flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                {currentPage === 1 ? (
                  <motion.div
                    key="page-1"
                    custom={direction}
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute inset-0 bg-red-600 flex flex-col items-center justify-center p-6"
                  >
                    {/* Pagina 1: Con dentro SOLO un bottone con scritto "avanti" su sfondo rosso */}
                    <WireframeButton
                      label="avanti"
                      direction="forward"
                      onClick={() => onNavigate(2)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="page-2"
                    custom={direction}
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6"
                  >
                    {/* Pagina 2: Con dentro SOLO un bottone con scritto "indietro" */}
                    <WireframeButton
                      label="indietro"
                      direction="backward"
                      onClick={() => onNavigate(1)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="w-full pb-2 pt-2 flex flex-col items-center justify-center z-20 pointer-events-none">
              <div
                className={`w-32 h-1 rounded-full transition-colors duration-200 ${
                  currentPage === 1 ? 'bg-white' : 'bg-black'
                }`}
              />
              <div
                className={`text-[8px] font-mono mt-1 select-none transition-colors duration-200 ${
                  currentPage === 1 ? 'text-white/80' : 'text-neutral-400'
                }`}
              >
                iPhone 13 mini
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
