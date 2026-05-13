import { useState } from 'react';
import Navbar from '../components/Navbar';
import { Shield, Trash2, Users } from 'lucide-react';

const MOCK_USERS = [
  { id: 'usr_01', name: 'Akira_99', email: 'akira@ariseflv.com', role: 'admin' },
  { id: 'usr_02', name: 'NarutoFan', email: 'naruto@gmail.com', role: 'client' },
  { id: 'usr_03', name: 'Shinji_Ikari', email: 'shinji@nerv.org', role: 'client' },
  { id: 'usr_04', name: 'Mikasa_A', email: 'mikasa@scouts.com', role: 'client' },
];

export default function AdminPanel() {
  const [users, setUsers] = useState(MOCK_USERS);

  // Lógica de gestión básica (Borrado)
  const deleteUser = (id: string) => {
    if(window.confirm("¿Seguro que quieres eliminar a este usuario del sistema?")) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 to-[#2a0808] font-sans pb-20">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        
        {/* Cabecera exigida en el PDF */}
        <div className="mb-10">
          <h1 className="text-4xl font-black text-white tracking-tight uppercase flex items-center gap-3">
            <Shield className="w-8 h-8 text-red-500" />
            Panel de Control Global
          </h1>
          <p className="text-red-200/70 mt-1 font-medium italic">
            Gestión y visualización del listado completo de usuarios registrados.
          </p>
        </div>

        {/* Listado completo de usuarios */}
        <div className="bg-red-50 rounded-xl shadow-2xl overflow-hidden border-2 border-red-100">
          <div className="p-6 border-b-2 border-red-100 bg-white flex justify-between items-center">
            <h2 className="text-lg font-black text-red-950 uppercase tracking-widest flex items-center gap-2">
              <Users className="w-5 h-5 text-red-600" />
              Directorio de Usuarios
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white text-red-800 text-xs uppercase tracking-widest font-black border-b-2 border-red-100">
                  <th className="px-6 py-5">Identidad</th>
                  <th className="px-6 py-5">Rango / Rol</th>
                  <th className="px-6 py-5 text-right">Gestión</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-red-100 text-red-950 font-medium">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-red-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-black text-lg">{user.name}</span>
                        <span className="text-xs text-red-400 uppercase font-bold tracking-tighter italic">{user.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter ${
                        user.role === 'admin' ? 'bg-red-600 text-white' : 'bg-red-100 text-red-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {/* Única acción de gestión real necesaria */}
                      <button 
                        onClick={() => deleteUser(user.id)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-100 rounded-md transition-colors"
                        title="Eliminar usuario"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
      </main>
    </div>
  );
}