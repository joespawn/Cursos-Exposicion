
import React from 'react';
import { Play, Search } from 'lucide-react';
import { SlideImage, Screen } from '../types';

interface GalleryScreenProps {
  images: SlideImage[];
  onNavigate: (screen: Screen) => void;
}

const GalleryScreen: React.FC<GalleryScreenProps> = ({ images, onNavigate }) => {
  return (
    <div className="w-full h-full p-12 space-y-10 overflow-y-auto bg-[#080808]">
      <div className="flex justify-between items-end border-b border-zinc-800/50 pb-8">
        <div className="space-y-2">
          <h2 className="text-cyan-500 text-xs font-black uppercase tracking-[0.4em]">Repositorio Multimedia</h2>
          <h1 className="text-5xl font-black tracking-tighter">Galería de Imágenes</h1>
          <p className="text-zinc-500 text-sm font-medium">Software desarrollado por Lic. José Eduardo Reyna M.</p>
        </div>
        
        <div className="flex items-center space-x-6">
          <button 
            onClick={() => onNavigate('slideshow')}
            className="focusable px-8 py-4 bg-white text-black font-black rounded-xl flex items-center space-x-3 transition-all hover:bg-cyan-400 shadow-xl outline-none"
          >
            <Play size={20} fill="black" />
            <span className="uppercase tracking-tighter">Iniciar Presentación</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8 pb-20">
        {images.map((img) => (
          <div 
            key={img.id}
            className="focusable group relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800/50 transition-all cursor-pointer outline-none"
          >
            <img src={img.url} alt={img.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-5 translate-y-2 group-hover:translate-y-0 transition-transform">
              <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-1">{img.source}</span>
              <p className="text-sm font-bold truncate text-white">{img.title || 'Contenido Visual'}</p>
            </div>
          </div>
        ))}
        
        <button 
          onClick={() => onNavigate('sources')}
          className="focusable flex flex-col items-center justify-center aspect-video bg-zinc-900/30 border-2 border-dashed border-zinc-800 rounded-2xl hover:border-cyan-400 group transition-all outline-none"
        >
          <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-600 group-hover:bg-cyan-400 group-hover:text-black transition-all mb-3 shadow-inner">
            <span className="text-3xl font-light">+</span>
          </div>
          <span className="text-zinc-500 font-bold text-xs uppercase tracking-widest group-hover:text-cyan-400">Importar Media</span>
        </button>
      </div>

      <div className="fixed bottom-6 right-10 opacity-20 pointer-events-none">
        <p className="text-[9px] font-orbitron tracking-widest text-zinc-400">DEV_TAG: REYNA_M_FORENSICS_SOFTWARE</p>
      </div>
    </div>
  );
};

export default GalleryScreen;
