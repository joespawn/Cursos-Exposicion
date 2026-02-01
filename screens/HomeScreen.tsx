
import React, { useEffect, useState } from 'react';
import { Play, Calendar, User, ArrowRight } from 'lucide-react';
import { Course, Screen } from '../types';
import { getDirectLink } from '../constants';

interface HomeScreenProps {
  courses: Course[];
  onNavigate: (screen: Screen) => void;
  onIndexChange: (index: number) => void;
  activeIndex: number;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ courses, onNavigate, onIndexChange, activeIndex }) => {
  // Auto-scroll through courses on Home
  useEffect(() => {
    const timer = setInterval(() => {
      onIndexChange((activeIndex + 1) % courses.length);
    }, 12000); 
    return () => clearInterval(timer);
  }, [courses.length, activeIndex, onIndexChange]);

  const activeCourse = courses[activeIndex];
  
  // Si el curso tiene diapositivas, usamos la primera como fondo dinámico
  const backgroundUrl = (activeCourse.slides && activeCourse.slides.length > 0) 
    ? getDirectLink(activeCourse.slides[0].url) 
    : activeCourse.imageUrl;

  return (
    <div className="w-full h-full p-8 md:p-16 flex flex-col justify-end bg-black relative">
      <div 
        key={activeIndex}
        className="absolute inset-0 z-0 transition-all duration-1000 ease-in-out scale-100 opacity-40 animate-slow-zoom"
        style={{ 
          backgroundImage: `url(${backgroundUrl})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center' 
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent z-[1]" />

      <style>{`
        @keyframes slowZoom {
          from { transform: scale(1.0); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom { animation: slowZoom 15s infinite alternate ease-in-out; }
      `}</style>

      <div className="relative z-10 max-w-4xl space-y-8 mb-10">
        <div className="flex space-x-3">
          {courses.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 transition-all duration-700 rounded-full ${i === activeIndex ? 'w-16 bg-cyan-400 shadow-[0_0_15px_rgba(0,242,255,0.8)]' : 'w-6 bg-zinc-800'}`} 
            />
          ))}
        </div>

        <div className="space-y-4">
          <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-md">
            <h3 className="text-cyan-400 font-orbitron tracking-[0.3em] uppercase text-[10px] font-bold">
              {activeCourse.subtitle}
            </h3>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-none tracking-tighter text-white drop-shadow-2xl">
            {activeCourse.title}
          </h1>
        </div>

        <p className="text-zinc-400 text-xl max-w-2xl leading-relaxed line-clamp-3 font-light">
          {activeCourse.description}
        </p>

        <div className="flex flex-wrap gap-10 text-zinc-400">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-zinc-900 rounded-lg">
              <User size={20} className="text-cyan-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">Instructor</span>
              <span className="text-white font-semibold">{activeCourse.instructor}</span>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-zinc-900 rounded-lg">
              <Calendar size={20} className="text-cyan-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold">Horario</span>
              <span className="text-white font-semibold">{activeCourse.schedule}</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-6 pt-6">
          <button 
            onClick={() => onNavigate('slideshow')}
            className="focusable px-10 py-5 bg-white text-black font-black flex items-center space-x-4 rounded-xl hover:bg-cyan-400 transition-all transform hover:scale-105 active:scale-95 shadow-2xl outline-none"
          >
            <Play fill="currentColor" size={24} />
            <span className="tracking-tight text-lg">VER DIAPOSITIVAS</span>
          </button>
          
          <button 
             onClick={() => onIndexChange((activeIndex + 1) % courses.length)}
             className="focusable px-10 py-5 bg-zinc-900/50 backdrop-blur-xl text-white font-bold flex items-center space-x-4 rounded-xl border border-white/10 hover:border-cyan-400 hover:bg-zinc-800 transition-all outline-none"
          >
            <span className="text-lg">PRÓXIMO CURSO</span>
            <ArrowRight size={24} />
          </button>
        </div>
      </div>

      <div className="absolute top-16 right-16 text-right hidden lg:block">
         <div className="text-8xl font-orbitron font-black text-white/5 select-none leading-none">0{activeIndex + 1}</div>
         <div className="text-xs tracking-[0.5em] text-cyan-500/40 uppercase font-bold mt-2">Plataforma Educativa</div>
         <div className="text-[10px] text-zinc-500 mt-4 uppercase tracking-widest">Dev. Lic. José Eduardo Reyna M.</div>
      </div>
    </div>
  );
};

export default HomeScreen;
