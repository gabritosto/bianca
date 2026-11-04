/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { IPhone13MiniFrame } from './components/IPhone13MiniFrame';
import { 
  Grid3X3, 
  ZoomIn, 
  ZoomOut, 
  Maximize2, 
  Smartphone, 
  ArrowRight, 
  ArrowLeft,
  RotateCcw
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<1 | 2>(1);
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(0.9);

  // Auto-fit scale on mount and resize if window is small
  useEffect(() => {
    const handleResize = () => {
      const availableHeight = window.innerHeight - 140; // account for headers
      const availableWidth = window.innerWidth - 40;
      const deviceHeight = 880;
      const deviceWidth = 430;

      const scaleH = availableHeight / deviceHeight;
      const scaleW = availableWidth / deviceWidth;
      const optimalScale = Math.min(1, Math.min(scaleH, scaleW));

      // Clamp between 0.55 and 1
      const clamped = Math.max(0.55, Math.min(1, parseFloat(optimalScale.toFixed(2))));
      setZoomLevel(clamped);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard navigation support
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && currentPage === 1) {
        setCurrentPage(2);
      } else if (e.key === 'ArrowLeft' && currentPage === 2) {
        setCurrentPage(1);
      }
    },
    [currentPage]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleNavigate = (page: 1 | 2) => {
    setCurrentPage(page);
  };

  const resetToPage1 = () => {
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-neutral-100 text-black flex flex-col font-sans select-none relative bg-wireframe-grid">
      {/* Top Architectural Blueprint Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b-2 border-black px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-[0_2px_0_0_#000000]">
        {/* Left: Project & Device Info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-2 border-black bg-black text-white flex items-center justify-center font-mono font-bold text-xs shadow-[2px_2px_0_0_#000000]">
            WF
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-mono font-black text-xs sm:text-sm tracking-wider uppercase">
                Wireframe Prototype
              </h1>
              <span className="hidden sm:inline-block border border-black bg-neutral-100 text-[10px] font-mono font-bold px-1.5 py-0.2">
                B&W 1-BIT
              </span>
            </div>
            <p className="text-[11px] font-mono text-neutral-500 hidden sm:block">
              iPhone 13 mini · 375 × 812 pt (19.5:9)
            </p>
          </div>
        </div>

        {/* Center: Current Screen Indicator */}
        <div className="flex items-center gap-1 sm:gap-2 bg-neutral-100 border-2 border-black p-1">
          <button
            type="button"
            onClick={() => handleNavigate(1)}
            className={`px-2.5 py-1 text-xs font-mono font-bold uppercase transition-all ${
              currentPage === 1
                ? 'bg-red-600 text-white shadow-[2px_2px_0_0_#000000]'
                : 'text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Pagina 1 (Rosso)
          </button>
          <span className="text-neutral-400 font-mono text-xs">→</span>
          <button
            type="button"
            onClick={() => handleNavigate(2)}
            className={`px-2.5 py-1 text-xs font-mono font-bold uppercase transition-all ${
              currentPage === 2
                ? 'bg-black text-white shadow-[2px_2px_0_0_#888888]'
                : 'text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            Pagina 2
          </button>
        </div>

        {/* Right: Viewport Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Grid Overlay Toggle */}
          <button
            type="button"
            onClick={() => setShowGridOverlay(!showGridOverlay)}
            title={showGridOverlay ? 'Nascondi griglia' : 'Mostra griglia'}
            className={`p-1.5 sm:px-2.5 sm:py-1 border-2 border-black flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer transition-all ${
              showGridOverlay
                ? 'bg-black text-white shadow-[2px_2px_0_0_#555555]'
                : 'bg-white text-black hover:bg-neutral-100'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Griglia</span>
          </button>

          {/* Zoom In / Out Controls */}
          <div className="hidden sm:flex items-center border-2 border-black bg-white">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.5, parseFloat((z - 0.1).toFixed(2))))}
              className="p-1 hover:bg-neutral-100 border-r border-black cursor-pointer"
              title="Riduci zoom"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 font-mono text-[11px] font-bold min-w-[42px] text-center">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.2, parseFloat((z + 0.1).toFixed(2))))}
              className="p-1 hover:bg-neutral-100 border-l border-black cursor-pointer"
              title="Aumenta zoom"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 100% Reset / Fit */}
          <button
            type="button"
            onClick={() => setZoomLevel(1)}
            title="Scala reale 100%"
            className="p-1.5 border-2 border-black bg-white hover:bg-neutral-100 cursor-pointer hidden md:flex items-center gap-1 text-xs font-mono font-bold"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>1:1</span>
          </button>

          {/* Reset Page */}
          <button
            type="button"
            onClick={resetToPage1}
            title="Ricomincia da Pagina 1"
            className="p-1.5 border-2 border-black bg-white hover:bg-neutral-100 cursor-pointer flex items-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Main Studio Canvas Area */}
      <main className="flex-1 flex flex-col items-center justify-start p-4 sm:p-8 pt-12 sm:pt-14 overflow-x-auto min-h-[920px]">
        {/* Device Frame */}
        <div className="relative my-auto pb-16">
          <IPhone13MiniFrame
            currentPage={currentPage}
            onNavigate={handleNavigate}
            showGridOverlay={showGridOverlay}
            scale={zoomLevel}
          />
        </div>
      </main>

      {/* Bottom Technical Specifications Footer */}
      <footer className="bg-white border-t-2 border-black px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between text-[11px] font-mono text-neutral-600 gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-black" />
            <strong className="text-black">Modello:</strong> iPhone 13 mini
          </span>
          <span className="text-neutral-300">|</span>
          <span>
            <strong className="text-black">Risoluzione:</strong> 375 × 812 pt
          </span>
          <span className="text-neutral-300 hidden md:inline">|</span>
          <span className="hidden md:inline">
            <strong className="text-black">Display:</strong> 5.4 pollici OLED
          </span>
        </div>

        {/* Navigation Flow Explanation */}
        <div className="flex items-center gap-2 text-neutral-500">
          <span className="text-black font-bold">Flusso:</span>
          <span
            className={`px-1.5 py-0.5 border ${
              currentPage === 1
                ? 'border-red-600 bg-red-600 text-white font-bold'
                : 'border-neutral-300 bg-neutral-100'
            }`}
          >
            Pagina 1 [avanti] (Rosso)
          </span>
          <span>⇄</span>
          <span
            className={`px-1.5 py-0.5 border ${
              currentPage === 2
                ? 'border-black bg-black text-white font-bold'
                : 'border-neutral-300 bg-neutral-100'
            }`}
          >
            Pagina 2 [indietro]
          </span>
        </div>
      </footer>
    </div>
  );
}
