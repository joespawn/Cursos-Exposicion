
import React from 'react';
import { AppSettings, Screen, TransitionType } from '../types';
import { Save, ShieldCheck, Monitor, Info, CheckCircle } from 'lucide-react';

interface SettingsScreenProps {
  settings: AppSettings;
  onSave: (settings: AppSettings) => void;
  onNavigate: (screen: Screen) => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ settings, onSave, onNavigate }) => {
  const handleChange = (key: keyof AppSettings, value: any) => {
    onSave({ ...settings, [key]: value });
  };

  const transitions: TransitionType[] = ['fade', 'slide', 'zoom', 'flip'];
  const bannerUrl = "https://i.imgur.com/Ft1bkz0.png";

  return (
    <div className="w-full h-full p-12 max-w-6xl mx-auto space-y-12 overflow-y-auto bg-[#080808]">
      <div className="space-y-3">
        <h2 className="text-cyan-500 text-xs font-black uppercase tracking-[0.4em]">Core Engine Config</h2>
        <h1 className="text-5xl font-black tracking-tighter">Panel de Control</h1>
        <p className="text-zinc-500 text-lg font-light">Configuración maestra del sistema — Lic. José Eduardo Reyna M.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-6">
             <div className="flex items-center space-x-3 text-white">
                <ShieldCheck className="text-cyan-500" size={24} />
                <h3 className="text-xl font-bold uppercase tracking-tight">Motor de Presentación</h3>
             </div>
             
             <div className="bg-zinc-900/40 p-8 rounded-3xl border border-zinc-800/50 space-y-8">
               <div className="space-y-4">
                 <label className="text-xs font-black text-zinc-500 uppercase tracking-widest">Estilo de Transición</label>
                 <div className="flex flex-wrap gap-3">
                   {transitions.map((t) => (
                     <button 
                       key={t}
                       onClick={() => handleChange('transitionType', t)}
                       className={`focusable px-8 py-3 rounded-xl border font-black uppercase text-[10px] tracking-widest transition-all outline-none ${
                         settings.transitionType === t 
                           ? 'bg-cyan-500 text-black border-cyan-400' 
                           : 'bg-zinc-800/50 text-zinc-500 border-zinc-700 hover:border-zinc-500'
                       }`}
                     >
                       {t}
                     </button>
                   ))}
                 </div>
               </div>

               <div className="space-y-4">
                 <div className="flex justify-between items-center">
                   <label className="text-xs font-black text-zinc-500 uppercase tracking-widest">Intervalo de Cambio</label>
                   <span className="text-2xl font-orbitron font-black text-cyan-400">{settings.slideshowSpeed / 1000}s</span>
                 </div>
                 <input 
                   type="range" min="2" max="30" step="1"
                   value={settings.slideshowSpeed / 1000} 
                   onChange={(e) => handleChange('slideshowSpeed', parseInt(e.target.value) * 1000)}
                   className="w-full accent-cyan-500 h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer outline-none focus:ring-2 focus:ring-cyan-500/20"
                 />
               </div>
             </div>
          </div>

          <div className="space-y-6">
             <div className="flex items-center space-x-3 text-white">
                <Monitor className="text-cyan-500" size={24} />
                <h3 className="text-xl font-bold uppercase tracking-tight">Configuración de Android TV</h3>
             </div>
             <div className="bg-blue-500/5 p-8 rounded-3xl border border-blue-500/20 space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400">
                    <Info size={24} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-white uppercase tracking-tight">Estado del Banner: <span className="text-emerald-400">VINCULADO</span></p>
                    <p className="text-zinc-400 text-xs leading-relaxed">
                      El recurso de <span className="text-cyan-400 font-bold">320x180px</span> ha sido detectado. Este es el aspecto que tendrá su aplicación en el menú principal del televisor.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-3">
                   <div className="relative aspect-video w-full max-w-sm bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl group">
                      <img 
                        src={bannerUrl} 
                        alt="Banner Preview" 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                         <div className="flex items-center space-x-2">
                            <CheckCircle size={14} className="text-emerald-400" />
                            <span className="text-[10px] text-white font-bold uppercase tracking-widest">Vista Previa Real</span>
                         </div>
                      </div>
                   </div>
                   <p className="text-[10px] text-zinc-600 italic">Identificador de recurso: Ft1bkz0 (Imgur Hosting)</p>
                </div>
             </div>
          </div>
          
          <div className="flex space-x-4 pt-4">
            <button 
              onClick={() => onNavigate('home')}
              className="focusable flex-1 px-10 py-5 bg-white text-black font-black rounded-2xl flex items-center justify-center space-x-4 hover:bg-cyan-400 transition-all shadow-2xl outline-none"
            >
              <Save size={22} />
              <span className="tracking-tighter text-lg">GUARDAR CONFIGURACIÓN</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-zinc-900/20 border border-zinc-800/50 p-8 rounded-3xl space-y-6">
              <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest">Información Legal</h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-600 uppercase font-bold">Desarrollador Senior</p>
                  <p className="text-white font-bold">Lic. José Eduardo Reyna M.</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-600 uppercase font-bold">Arquitectura</p>
                  <p className="text-zinc-400 text-sm">Modular Web-to-Native TV</p>
                </div>
                <div className="pt-4 text-[9px] text-zinc-700 leading-relaxed italic">
                  Versión Pro-Build 2025.1.0. Imagen de banner integrada vía CDN seguro.
                </div>
              </div>
           </div>
           
           <div className="p-6 border border-zinc-800 rounded-3xl text-center">
              <div className="text-[10px] text-zinc-700 font-mono uppercase tracking-tighter">
                System Hash: REYNA_M_2025_CORE
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsScreen;
