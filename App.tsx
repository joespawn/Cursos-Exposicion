
import React, { useState, useEffect } from 'react';
import { Home, Image, Settings, Edit3, Monitor, Database } from 'lucide-react';
import { Screen, Course, AppSettings, SlideImage } from './types';
import { INITIAL_COURSES, DEFAULT_SETTINGS } from './constants';
import HomeScreen from './screens/HomeScreen';
import GalleryScreen from './screens/GalleryScreen';
import SlideshowScreen from './screens/SlideshowScreen';
import SettingsScreen from './screens/SettingsScreen';
import EditorScreen from './screens/EditorScreen';
import SourcesScreen from './screens/SourcesScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [courses, setCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('legado_courses');
    return saved ? JSON.parse(saved) : INITIAL_COURSES;
  });
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('legado_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });
  const [activeCourseIndex, setActiveCourseIndex] = useState(0);
  const [globalImages, setGlobalImages] = useState<SlideImage[]>(() => {
    const saved = localStorage.getItem('legado_global_images');
    return saved ? JSON.parse(saved) : [];
  });

  // Guardar datos automáticamente cuando cambian
  useEffect(() => {
    localStorage.setItem('legado_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('legado_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('legado_global_images', JSON.stringify(globalImages));
  }, [globalImages]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'GoBack') {
        if (currentScreen !== 'home') {
          e.preventDefault();
          setCurrentScreen('home');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentScreen]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen courses={courses} onNavigate={setCurrentScreen} onIndexChange={setActiveCourseIndex} activeIndex={activeCourseIndex} />;
      case 'gallery':
        return <GalleryScreen images={globalImages} onNavigate={setCurrentScreen} />;
      case 'slideshow':
        const activeCourseSlides = courses[activeCourseIndex]?.slides || [];
        const slideshowImages = activeCourseSlides.length > 0 ? activeCourseSlides : globalImages;
        return <SlideshowScreen images={slideshowImages} settings={settings} onNavigate={setCurrentScreen} />;
      case 'sources':
        return <SourcesScreen onImagesAdded={(newImgs) => setGlobalImages([...globalImages, ...newImgs])} onNavigate={setCurrentScreen} />;
      case 'settings':
        return <SettingsScreen settings={settings} onSave={setSettings} onNavigate={setCurrentScreen} />;
      case 'editor':
        return <EditorScreen courses={courses} onSave={setCourses} onNavigate={setCurrentScreen} />;
      default:
        return <HomeScreen courses={courses} onNavigate={setCurrentScreen} onIndexChange={setActiveCourseIndex} activeIndex={activeCourseIndex} />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black flex text-white select-none">
      {currentScreen !== 'slideshow' && (
        <nav className="w-24 md:w-64 h-full bg-[#0a0a0a] border-r border-zinc-800/50 flex flex-col items-center py-10 space-y-6 z-50">
          <div className="flex items-center space-x-2 mb-8 px-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-900/20">
              <Monitor className="text-white w-6 h-6" />
            </div>
            <h1 className="hidden md:block font-orbitron text-lg font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-white leading-tight">
              LEGADO VISUAL
            </h1>
          </div>

          <NavButton active={currentScreen === 'home'} icon={<Home />} label="Inicio" onClick={() => setCurrentScreen('home')} />
          <NavButton active={currentScreen === 'gallery'} icon={<Image />} label="Galería" onClick={() => setCurrentScreen('gallery')} />
          <NavButton active={currentScreen === 'sources'} icon={<Database />} label="Fuentes" onClick={() => setCurrentScreen('sources')} />
          <NavButton active={currentScreen === 'editor'} icon={<Edit3 />} label="Cursos" onClick={() => setCurrentScreen('editor')} />
          <NavButton active={currentScreen === 'settings'} icon={<Settings />} label="Ajustes" onClick={() => setCurrentScreen('settings')} />
          
          <div className="mt-auto pb-8 w-full px-4 text-center border-t border-zinc-800/30 pt-6">
             <p className="text-[8px] text-zinc-600 uppercase tracking-[0.3em] font-black mb-1">Architect & Dev</p>
             <p className="text-[10px] text-zinc-400 font-medium tracking-tight">Lic. José Eduardo Reyna M.</p>
             <p className="mt-3 text-[8px] text-zinc-800 font-mono tracking-tighter">BUILD 2025.1.0_PRO</p>
          </div>
        </nav>
      )}

      <main className={`flex-1 relative overflow-hidden ${currentScreen === 'slideshow' ? 'w-full' : ''}`}>
        {renderScreen()}
      </main>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ active, icon, label, onClick }) => (
  <button
    onClick={onClick}
    className={`focusable group w-full px-6 py-4 flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-4 transition-all duration-300 relative outline-none rounded-r-xl ${
      active ? 'text-cyan-400 bg-cyan-400/5' : 'text-zinc-500 hover:text-white hover:bg-zinc-800/40'
    }`}
  >
    {active && <div className="absolute left-0 top-2 bottom-2 w-1 bg-cyan-400 rounded-full" />}
    <span className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>
      {React.cloneElement(icon as React.ReactElement<any>, { size: 22 })}
    </span>
    <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase">{label}</span>
  </button>
);

export default App;
