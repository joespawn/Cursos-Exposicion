
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight, X, Loader2 } from 'lucide-react';
import { SlideImage, AppSettings, Screen } from '../types';
import { getDirectLink } from '../constants';

interface SlideshowScreenProps {
  images: SlideImage[];
  settings: AppSettings;
  onNavigate: (screen: Screen) => void;
}

const SlideshowScreen: React.FC<SlideshowScreenProps> = ({ images, settings, onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(settings.autoPlay);
  const [showControls, setShowControls] = useState(true);
  const [direction, setDirection] = useState(1);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const controlsTimerRef = useRef<number | null>(null);

  const handleNext = useCallback(() => {
    if (images.length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const handlePrev = useCallback(() => {
    if (images.length === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const resetControlsTimer = useCallback(() => {
    setShowControls(true);
    if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current);
    controlsTimerRef.current = window.setTimeout(() => setShowControls(false), 5000);
  }, []);

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  useEffect(() => {
    let timer: number;
    if (isPlaying && images.length > 0) {
      timer = window.setInterval(handleNext, settings.slideshowSpeed);
    }
    return () => clearInterval(timer);
  }, [isPlaying, handleNext, settings.slideshowSpeed, images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      resetControlsTimer();
      switch(e.key) {
        case 'ArrowRight': handleNext(); break;
        case 'ArrowLeft': handlePrev(); break;
        case 'Enter':
        case ' ': setIsPlaying(prev => !prev); break;
        case 'Escape': 
        case 'Backspace': onNavigate('home'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    resetControlsTimer();
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (controlsTimerRef.current) window.clearTimeout(controlsTimerRef.current);
    };
  }, [handleNext, handlePrev, onNavigate, resetControlsTimer]);

  if (images.length === 0) return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-black text-zinc-500 space-y-4">
      <Loader2 className="w-12 h-12 text-cyan-500 animate-spin" />
      <p className="text-xl font-orbitron tracking-widest uppercase">No hay contenido disponible</p>
    </div>
  );

  const currentImg = images[currentIndex];
  const displayUrl = getDirectLink(currentImg.url);
  const isLoaded = loadedImages[currentIndex];

  const getTransitionClass = () => {
    if (!isLoaded) return 'opacity-0 scale-105';
    switch(settings.transitionType) {
      case 'slide': return direction > 0 ? 'animate-slide-in-right' : 'animate-slide-in-left';
      case 'zoom': return 'animate-zoom-in';
      case 'flip': return 'animate-flip-in';
      default: return 'animate-fade-in';
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] cursor-none overflow-hidden" onMouseMove={resetControlsTimer}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes slideInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        @keyframes zoomIn { from { transform: scale(1.1); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes flipIn { from { transform: rotateY(90deg); opacity: 0; } to { transform: rotateY(0); opacity: 1; } }
        
        .animate-fade-in { animation: fadeIn 1s ease-out forwards; }
        .animate-slide-in-right { animation: slideInRight 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .animate-slide-in-left { animation: slideInLeft 0.8s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .animate-zoom-in { animation: zoomIn 1.2s ease-out forwards; }
        .animate-flip-in { animation: flipIn 0.8s ease-out forwards; }
      `}</style>

      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black">
          <Loader2 className="w-10 h-10 text-cyan-500 animate-spin mb-4" />
          <span className="text-xs font-orbitron tracking-widest text-zinc-500">CARGANDO RECURSOS</span>
        </div>
      )}

      <div key={currentIndex} className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${getTransitionClass()}`}>
        <img 
          src={displayUrl} 
          alt={currentImg.title} 
          className="w-full h-full object-contain bg-zinc-950 shadow-[0_0_100px_rgba(0,0,0,1)]"
          onLoad={() => handleImageLoad(currentIndex)}
          onError={(e) => {
            console.error("Error loading image:", displayUrl);
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&w=1920&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none opacity-90" />
      </div>

      {/* Marca de agua sutil Lic. José Eduardo Reyna M. */}
      <div className="absolute bottom-4 right-6 pointer-events-none z-[110] opacity-20">
         <span className="text-[10px] font-orbitron tracking-[0.4em] text-white/50 uppercase">Software by Lic. José Eduardo Reyna M.</span>
      </div>

      <div className={`absolute bottom-16 left-16 right-16 transition-all duration-700 ease-in-out ${showControls ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'}`}>
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded text-cyan-400">
               <div className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-cyan-400 animate-pulse' : 'bg-zinc-500'}`} />
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">{isPlaying ? 'En Línea' : 'Pausado'}</span>
            </div>
            <h2 className="text-6xl font-black tracking-tighter text-white drop-shadow-[0_5px_15px_rgba(0,0,0,1)]">
              {currentImg.title || 'Diapositiva del Curso'}
            </h2>
          </div>
          <div className="text-white/10 font-orbitron text-9xl font-black leading-none select-none">
            {(currentIndex + 1).toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <div className={`absolute inset-0 flex items-center justify-between px-16 transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <button onClick={handlePrev} className="focusable p-6 bg-black/40 hover:bg-cyan-500 text-white rounded-2xl backdrop-blur-2xl border border-white/5 transition-all outline-none group">
          <ChevronLeft size={48} className="group-hover:scale-110 transition-transform" />
        </button>
        <button onClick={handleNext} className="focusable p-6 bg-black/40 hover:bg-cyan-500 text-white rounded-2xl backdrop-blur-2xl border border-white/5 transition-all outline-none group">
          <ChevronRight size={48} className="group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className={`absolute top-0 left-0 right-0 p-12 flex justify-between items-start transition-transform duration-500 ${showControls ? 'translate-y-0' : '-translate-y-full'}`}>
        <button 
          onClick={() => onNavigate('home')} 
          className="focusable px-6 py-4 bg-zinc-900/90 hover:bg-red-600 text-white rounded-xl backdrop-blur-2xl border border-white/5 flex items-center space-x-4 transition-all group outline-none"
        >
          <X size={24} className="group-hover:rotate-90 transition-transform" />
          <span className="text-sm font-black uppercase tracking-[0.2em]">Salir del Modo TV</span>
        </button>

        <div className="flex space-x-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            className="focusable px-6 py-4 bg-zinc-900/90 text-white rounded-xl backdrop-blur-2xl border border-white/5 flex items-center space-x-4 hover:bg-white hover:text-black transition-all outline-none"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
            <span className="text-sm font-black uppercase tracking-[0.2em]">{isPlaying ? 'Pausar' : 'Continuar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SlideshowScreen;
