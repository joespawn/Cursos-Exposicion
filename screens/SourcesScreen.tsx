
import React, { useState } from 'react';
import { Database, HardDrive, Chrome, FolderPlus, CheckCircle2, Link2, Plus } from 'lucide-react';
import { SlideImage, Screen } from '../types';

interface SourcesScreenProps {
  onImagesAdded: (imgs: SlideImage[]) => void;
  onNavigate: (screen: Screen) => void;
}

const SourcesScreen: React.FC<SourcesScreenProps> = ({ onImagesAdded, onNavigate }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<string | null>(null);
  const [driveUrl, setDriveUrl] = useState('');

  const handleSourceSelect = (type: string) => {
    setIsScanning(true);
    setScanStatus(`Conectando a sistema ${type}...`);
    
    setTimeout(() => {
      setScanStatus(`Escaneando metadatos en ${type}...`);
      setTimeout(() => {
        const mockNewImages: SlideImage[] = [
          { id: Math.random().toString(), url: `https://picsum.photos/seed/${Math.random()}/1920/1080`, source: type as any, title: `Importación Automática ${type}` },
        ];
        onImagesAdded(mockNewImages);
        setIsScanning(false);
        setScanStatus('Archivos sincronizados.');
        setTimeout(() => setScanStatus(null), 3000);
      }, 1500);
    }, 800);
  };

  const addManualDriveLink = () => {
    if (!driveUrl) return;
    const newImg: SlideImage = {
      id: Date.now().toString(),
      url: driveUrl,
      source: 'drive',
      title: 'Enlace Manual Drive'
    };
    onImagesAdded([newImg]);
    setDriveUrl('');
    setScanStatus('Enlace de Drive agregado correctamente.');
    setTimeout(() => setScanStatus(null), 3000);
  };

  return (
    <div className="w-full h-full p-8 md:p-12 max-w-5xl mx-auto space-y-12 overflow-y-auto">
      <div className="space-y-2">
        <h2 className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Data Architecture</h2>
        <h1 className="text-4xl font-bold tracking-tight">Gestión de Fuentes</h1>
        <p className="text-zinc-500">Administre el origen de sus recursos visuales para los cursos del Lic. José Eduardo Reyna M.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-sm font-black text-zinc-600 uppercase tracking-widest">Conexión Directa</h3>
          <div className="grid grid-cols-1 gap-4">
            <SourceCard 
              icon={<HardDrive size={24} />} 
              title="USB / Local" 
              description="Sincronizar desde hardware externo."
              onSelect={() => handleSourceSelect('usb')}
              disabled={isScanning}
            />
            <SourceCard 
              icon={<Chrome size={24} />} 
              title="Cloud Sync" 
              description="Sincronizar con base de datos en nube."
              onSelect={() => handleSourceSelect('drive')}
              disabled={isScanning}
            />
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-sm font-black text-zinc-600 uppercase tracking-widest">Entrada Manual (Drive)</h3>
          <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800 space-y-4">
            <div className="flex items-center space-x-3 text-cyan-400 mb-2">
              <Link2 size={18} />
              <span className="text-[10px] font-bold uppercase">Pegar enlace compartido</span>
            </div>
            <input 
              className="focusable w-full bg-black border border-zinc-700 rounded-xl p-4 text-white text-sm outline-none focus:border-cyan-500 transition-all"
              placeholder="https://drive.google.com/file/d/..."
              value={driveUrl}
              onChange={(e) => setDriveUrl(e.target.value)}
            />
            <button 
              onClick={addManualDriveLink}
              className="focusable w-full py-4 bg-white text-black font-black rounded-xl hover:bg-cyan-400 transition-all flex items-center justify-center space-x-2"
            >
              <Plus size={18} />
              <span className="text-xs uppercase">AGREGAR A LA COLECCIÓN</span>
            </button>
          </div>
        </div>
      </div>

      {isScanning && (
        <div className="bg-cyan-500/10 border border-cyan-500/30 p-6 rounded-2xl flex items-center space-x-6 animate-pulse">
          <div className="w-10 h-10 rounded-full border-4 border-cyan-500 border-t-transparent animate-spin" />
          <p className="text-white text-lg font-bold">{scanStatus}</p>
        </div>
      )}

      {scanStatus && !isScanning && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-2xl flex items-center space-x-6">
          <CheckCircle2 className="text-emerald-400" size={24} />
          <p className="text-white text-lg font-bold">{scanStatus}</p>
        </div>
      )}
    </div>
  );
};

interface SourceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onSelect: () => void;
  disabled: boolean;
}

const SourceCard: React.FC<SourceCardProps> = ({ icon, title, description, onSelect, disabled }) => (
  <button 
    onClick={onSelect}
    disabled={disabled}
    className={`focusable p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center space-x-6 text-left hover:border-cyan-400 group transition-all ${disabled ? 'opacity-50' : ''}`}
  >
    <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-cyan-400 group-hover:text-black transition-colors shrink-0">
      {icon}
    </div>
    <div className="space-y-1">
      <h3 className="font-bold text-sm text-white">{title}</h3>
      <p className="text-zinc-500 text-[10px] leading-tight">{description}</p>
    </div>
  </button>
);

export default SourcesScreen;
