import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AddAnimeModal from '../components/AddAnimeModal';
import { Plus, Search, Edit2, Trash2, Star, PlayCircle, CheckCircle2, Clock, Image as ImageIcon, ChevronRight } from 'lucide-react';

type Anime = {
  id: string;
  title: string;
  genre: 'Shonen' | 'Seinen' | 'Shojo' | 'Isekai' | 'Slice of Life';
  status: 'Viendo' | 'Completado' | 'Pendiente';
  rating: number;
  coverUrl: string;
};

const PLACEHOLDER_IMG = "https://images.unsplash.com/photo-1580477651817-2195f36e84bb?w=500&q=80";

const MOCK_ANIMES: Anime[] = [
  { id: '1', title: 'Jujutsu Kaisen', genre: 'Shonen', status: 'Viendo', rating: 9, coverUrl: PLACEHOLDER_IMG },
  { id: '2', title: 'Vinland Saga', genre: 'Seinen', status: 'Completado', rating: 10, coverUrl: PLACEHOLDER_IMG },
];

const StatusBadge = ({ status }: { status: Anime['status'] }) => {
  switch (status) {
    case 'Viendo': return <span className="inline-flex items-center gap-1 rounded-md bg-blue-100 px-2 py-1 text-xs font-bold text-blue-800"><PlayCircle className="w-3 h-3"/> Viendo</span>;
    case 'Completado': return <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-800"><CheckCircle2 className="w-3 h-3"/> Completado</span>;
    case 'Pendiente': return <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800"><Clock className="w-3 h-3"/> Pendiente</span>;
  }
};

export default function Dashboard() {
  const [animes, setAnimes] = useState<Anime[]>(MOCK_ANIMES);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('Todos');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredAnimes = animes.filter((anime) => {
    const matchesSearch = anime.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === 'Todos' || anime.genre === filterGenre;
    return matchesSearch && matchesGenre;
  });

  const handleDelete = (id: string) => {
    if(window.confirm("¿Seguro que quieres eliminar este anime de tu colección?")) {
      setAnimes(animes.filter(a => a.id !== id));
    }
  };

  const handleSaveAnime = (newAnimeData: any) => {
    const newAnime: Anime = {
      ...newAnimeData,
      id: Math.random().toString(36).substr(2, 9),
    };
    setAnimes([newAnime, ...animes]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 to-[#2a0808] font-sans pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        
        <nav className="flex items-center text-red-300/80 text-xs font-black uppercase tracking-widest mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-red-500">Mi Catálogo</span>
        </nav>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight uppercase">Mi Catálogo</h1>
            <p className="text-red-200/70 mt-1 font-medium">Gestiona tu colección. Sin distracciones.</p>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center rounded-lg text-sm font-black uppercase tracking-widest transition-all bg-red-600 text-white hover:bg-red-500 h-12 px-6 shadow-lg hover:shadow-red-900/50 hover:-translate-y-0.5"
          >
            <Plus className="w-5 h-5 mr-2" />
            Añadir
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-10 bg-red-50 p-4 rounded-xl shadow-xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-red-400" />
            <input
              type="text"
              placeholder="Buscar por título..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex h-12 w-full rounded-lg border-2 border-red-200 bg-white px-4 py-2 pl-12 text-sm text-red-950 placeholder:text-red-300 font-medium focus:outline-none focus:border-red-500 transition-colors"
            />
          </div>

          <select
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
            className="flex h-12 w-full sm:w-[220px] rounded-lg border-2 border-red-200 bg-white px-4 py-2 text-sm text-red-950 font-black uppercase tracking-wider focus:outline-none focus:border-red-500 transition-colors cursor-pointer"
          >
            <option value="Todos">Todos los géneros</option>
            <option value="Shonen">Shonen</option>
            <option value="Seinen">Seinen</option>
            <option value="Shojo">Shojo</option>
            <option value="Isekai">Isekai</option>
          </select>
        </div>

        {filteredAnimes.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredAnimes.map((anime) => (
              <div 
                key={anime.id} 
                className="group rounded-xl bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden relative flex flex-col border border-red-100"
              >
                <div className="aspect-[3/4] bg-red-100 flex items-center justify-center border-b border-red-100 relative overflow-hidden">
                  {anime.coverUrl ? (
                    <img 
                      src={anime.coverUrl} 
                      alt={anime.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <ImageIcon className="w-12 h-12 text-red-300" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-5 flex flex-col flex-1 relative bg-white">
                  <div className="flex items-center justify-between mb-3">
                    <StatusBadge status={anime.status} />
                    <div className="flex items-center text-red-600 text-xs font-black bg-red-50 px-2 py-1 rounded-md border border-red-100">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      {anime.rating}
                    </div>
                  </div>
                  
                  <h3 className="font-black text-red-950 leading-tight mb-1 line-clamp-2 text-lg">
                    {anime.title}
                  </h3>
                  <p className="text-xs text-red-400 font-bold uppercase tracking-widest mt-auto pt-3">{anime.genre}</p>
                </div>

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 backdrop-blur-sm rounded-lg shadow-lg flex overflow-hidden border border-red-100 z-20">
                  <button className="p-2.5 text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors" title="Editar">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <div className="w-px bg-red-100"></div>
                  <button 
                    onClick={() => handleDelete(anime.id)}
                    className="p-2.5 text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors" 
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center bg-red-950/50 rounded-2xl border-2 border-dashed border-red-800 backdrop-blur-sm">
            <Search className="w-12 h-12 text-red-500/50 mb-4" />
            <h3 className="text-xl font-black text-white uppercase tracking-wider">Sin resultados</h3>
          </div>
        )}
      </main>

      <AddAnimeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveAnime} 
      />
    </div>
  );
}