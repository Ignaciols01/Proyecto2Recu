import { useState, useRef } from 'react';
import { X, Upload } from 'lucide-react';

type AnimeFormData = {
  title: string;
  genre: 'Shonen' | 'Seinen' | 'Shojo' | 'Isekai' | 'Slice of Life';
  status: 'Viendo' | 'Completado' | 'Pendiente';
  rating: number;
  coverUrl: string; // Cambiamos imageUrl por coverUrl
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (anime: AnimeFormData) => void;
};

export default function AddAnimeModal({ isOpen, onClose, onSave }: Props) {
  const [formData, setFormData] = useState<AnimeFormData>({
    title: '',
    genre: 'Shonen',
    status: 'Pendiente',
    rating: 5,
    coverUrl: '', 
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Simulador de subida de imagen (Crea una URL local temporal)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const tempUrl = URL.createObjectURL(file);
      setFormData({ ...formData, coverUrl: tempUrl });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setFormData({ title: '', genre: 'Shonen', status: 'Pendiente', rating: 5, coverUrl: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-red-50 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] w-full max-w-md overflow-hidden transform transition-all">
        
        <div className="flex justify-between items-center p-6 border-b-2 border-red-100">
          <h2 className="text-xl font-black text-red-950 uppercase tracking-wide">Añadir a la bóveda</h2>
          <button onClick={onClose} className="text-red-400 hover:text-red-600 transition-colors p-1 rounded-md hover:bg-red-100">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Zona de subida de Portada */}
          <div>
            <label className="block text-xs font-black text-red-800 uppercase tracking-widest mb-2">Portada del Anime</label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-32 bg-white border-2 border-dashed border-red-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-red-500 hover:bg-red-50/50 transition-colors relative overflow-hidden"
            >
              {formData.coverUrl ? (
                <img src={formData.coverUrl} alt="Preview" className="w-full h-full object-cover opacity-80" />
              ) : (
                <>
                  <Upload className="w-6 h-6 text-red-400 mb-2" />
                  <span className="text-xs font-bold text-red-500 uppercase">Subir Imagen</span>
                </>
              )}
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleImageUpload}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-red-800 uppercase tracking-widest mb-2">Título</label>
            <input
              type="text"
              required
              placeholder="Ej: Shingeki no Kyojin"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 bg-white border-2 border-red-200 text-red-950 font-medium focus:border-red-600 focus:outline-none transition-all placeholder:text-red-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-red-800 uppercase tracking-widest mb-2">Género</label>
              <select
                value={formData.genre}
                onChange={(e) => setFormData({ ...formData, genre: e.target.value as AnimeFormData['genre'] })}
                className="w-full px-4 py-3 bg-white border-2 border-red-200 text-red-950 font-medium focus:border-red-600 focus:outline-none transition-all rounded-lg"
              >
                <option value="Shonen">Shonen</option>
                <option value="Seinen">Seinen</option>
                <option value="Shojo">Shojo</option>
                <option value="Isekai">Isekai</option>
                <option value="Slice of Life">Slice of Life</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-red-800 uppercase tracking-widest mb-2">Estado</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as AnimeFormData['status'] })}
                className="w-full px-4 py-3 bg-white border-2 border-red-200 text-red-950 font-medium focus:border-red-600 focus:outline-none transition-all rounded-lg"
              >
                <option value="Viendo">Viendo</option>
                <option value="Completado">Completado</option>
                <option value="Pendiente">Pendiente</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-red-800 uppercase tracking-widest mb-2">Nota (1-10)</label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
              className="w-full px-4 py-3 bg-white border-2 border-red-200 text-red-950 font-medium focus:border-red-600 focus:outline-none transition-all rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t-2 border-red-100 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-sm font-black text-red-800 bg-white border-2 border-red-200 rounded-lg hover:bg-red-50 transition-colors uppercase tracking-widest"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-black text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors uppercase tracking-widest shadow-md"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}