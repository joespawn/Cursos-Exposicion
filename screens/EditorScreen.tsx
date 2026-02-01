
import React, { useState } from 'react';
import { Course, Screen } from '../types';
import { Edit2, Plus, Trash2, CheckCircle, Image as ImageIcon } from 'lucide-react';

interface EditorScreenProps {
  courses: Course[];
  onSave: (courses: Course[]) => void;
  onNavigate: (screen: Screen) => void;
}

const EditorScreen: React.FC<EditorScreenProps> = ({ courses, onSave, onNavigate }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [localCourses, setLocalCourses] = useState<Course[]>(courses);

  const handleUpdate = (id: string, field: keyof Course, value: string) => {
    setLocalCourses(prev => prev.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSave = () => {
    onSave(localCourses);
    setEditingId(null);
  };

  const addNewCourse = () => {
    const newCourse: Course = {
      id: Date.now().toString(),
      title: 'Nuevo Curso de Luz',
      subtitle: 'Seminario Especial',
      description: 'Ingresa una descripción impactante aquí...',
      instructor: 'Instructor Invitado',
      schedule: 'Próximamente',
      imageUrl: 'https://picsum.photos/seed/new/1920/1080'
    };
    setLocalCourses([newCourse, ...localCourses]);
    setEditingId(newCourse.id);
  };

  const removeCourse = (id: string) => {
    setLocalCourses(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="w-full h-full p-8 md:p-12 space-y-8 overflow-y-auto">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-cyan-400 text-xs font-bold uppercase tracking-widest">Gestión de Contenidos</h2>
          <h1 className="text-4xl font-bold tracking-tight">Editor de Cursos</h1>
        </div>
        
        <button 
          onClick={addNewCourse}
          className="focusable px-6 py-3 bg-white text-black font-bold rounded-lg flex items-center space-x-2 hover:bg-cyan-400 transition-colors shadow-lg shadow-white/10"
        >
          <Plus size={20} />
          <span>NUEVO CURSO</span>
        </button>
      </div>

      <div className="space-y-4">
        {localCourses.map((course) => (
          <div 
            key={course.id} 
            className={`bg-zinc-900 border transition-all rounded-2xl overflow-hidden ${editingId === course.id ? 'border-cyan-400 ring-2 ring-cyan-400/20' : 'border-zinc-800'}`}
          >
            <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-full md:w-48 aspect-video rounded-xl bg-zinc-800 overflow-hidden border border-zinc-700 shrink-0">
                <img src={course.imageUrl} className="w-full h-full object-cover" alt="Course Preview" />
              </div>

              <div className="flex-1 space-y-2">
                {editingId === course.id ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-500 uppercase font-bold">Título del Curso</label>
                      <input 
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400"
                        value={course.title}
                        onChange={(e) => handleUpdate(course.id, 'title', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-zinc-500 uppercase font-bold">Categoría / Subtítulo</label>
                      <input 
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-400"
                        value={course.subtitle}
                        onChange={(e) => handleUpdate(course.id, 'subtitle', e.target.value)}
                      />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-[10px] text-zinc-500 uppercase font-bold">Descripción Corta</label>
                      <textarea 
                        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-white h-20 focus:outline-none focus:border-cyan-400"
                        value={course.description}
                        onChange={(e) => handleUpdate(course.id, 'description', e.target.value)}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold">{course.title}</h3>
                    <p className="text-zinc-500 text-sm italic">{course.subtitle}</p>
                    <p className="text-zinc-400 text-sm line-clamp-2">{course.description}</p>
                  </>
                )}
              </div>

              <div className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-2">
                {editingId === course.id ? (
                  <button 
                    onClick={handleSave}
                    className="focusable p-4 bg-emerald-500 text-white rounded-xl hover:bg-emerald-400 transition-colors"
                  >
                    <CheckCircle size={20} />
                  </button>
                ) : (
                  <button 
                    onClick={() => setEditingId(course.id)}
                    className="focusable p-4 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 transition-colors"
                  >
                    <Edit2 size={20} />
                  </button>
                )}
                <button 
                  onClick={() => removeCourse(course.id)}
                  className="focusable p-4 bg-zinc-800 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="pt-8 text-center text-zinc-600 text-sm">
        Los cambios realizados aquí se reflejarán instantáneamente en la pantalla de inicio del sistema.
      </div>
    </div>
  );
};

export default EditorScreen;
