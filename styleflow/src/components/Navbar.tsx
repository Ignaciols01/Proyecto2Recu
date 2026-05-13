import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-black border-b border-zinc-900 sticky top-0 z-50">
      <div className="flex items-center gap-2 text-2xl font-black tracking-tighter text-white">
        <Play className="w-6 h-6 text-red-600 fill-current" />
        <Link to="/">ARISE<span className="text-red-600">FLV</span></Link>
      </div>
      
      <div className="flex gap-8 items-center">
        <Link to="/login" className="hidden md:block text-sm font-bold text-zinc-400 hover:text-white transition-colors uppercase tracking-widest">
          Explorar
        </Link>
        <Link 
          to="/login" 
          className="px-6 py-2 text-sm font-black text-white bg-red-600 hover:bg-red-700 transition-all uppercase tracking-wider rounded-sm"
        >
          Acceder
        </Link>
      </div>
    </nav>
  );
}