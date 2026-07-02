import React, { useEffect, useState } from 'react';
import { UserCheck, UserX, Search, Filter, MoreVertical, Shield } from 'lucide-react';
import { cn } from '../lib/utils';
import { usuarioRepo } from '../repositories/UsuarioRepository';
import { Usuario } from '../lib/database';
import AdminAIInsights from '../components/AdminAIInsights';

export default function UserActivation() {
  const [users, setUsers] = useState<Usuario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Para demo local, usamos uma empresa fixa
  const empresaId = 'DEMO_EMPRESA';

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await usuarioRepo.getAll(empresaId);
      
      // Seed se estiver vazio para a demo
      if (data.length === 0) {
        const seedUsers: Partial<Usuario>[] = [
          { nome: 'João Silva', email: 'joao@example.com', role: 'OWNER', status: 'pending' },
          { nome: 'Maria Santos', email: 'maria@example.com', role: 'OWNER', status: 'active' },
          { nome: 'Carlos Lima', email: 'carlos@example.com', role: 'ADMIN', status: 'active' },
        ];
        for (const u of seedUsers) {
          await usuarioRepo.create(u as any, empresaId);
        }
        const freshData = await usuarioRepo.getAll(empresaId);
        setUsers(freshData);
      } else {
        setUsers(data);
      }
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserStatus = async (user: Usuario, newStatus: 'active' | 'inactive' | 'pending') => {
    await usuarioRepo.update(user.id, { status: newStatus }, empresaId);
    await loadUsers();
  };

  const filteredUsers = users.filter(u => 
    (u.nome || '').toLowerCase().includes((searchTerm || '').toLowerCase()) || 
    (u.email || '').toLowerCase().includes((searchTerm || '').toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-sans">Ativação de Usuários</h1>
          <p className="text-gray-500 font-sans">Gerencie o acesso e permissões dos usuários do sistema (Offline).</p>
        </div>
        <AdminAIInsights context="users" data={users} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Pesquisar usuários..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none px-4 py-2 border border-gray-200 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-gray-50">
              <Filter size={16} />
              Filtrar
            </button>
            <button className="flex-1 sm:flex-none px-4 py-2 bg-black text-white rounded-lg text-sm font-bold">
              Novo Usuário
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="px-6 py-4">Usuário</th>
                <th className="px-6 py-4">Papel</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Data Registro</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                        {user.nome?.charAt(0) || '?'}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold truncate">{user.nome}</p>
                        <p className="text-xs text-gray-400 truncate">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
                      <Shield size={14} className={cn(user.role === 'ADMIN' ? "text-purple-500" : "text-blue-500")} />
                      {user.role}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      user.status === 'active' ? "bg-green-100 text-green-700" : 
                      user.status === 'pending' ? "bg-yellow-100 text-yellow-700" : 
                      "bg-red-100 text-red-700"
                    )}>
                      {user.status === 'active' ? 'Ativo' : user.status === 'pending' ? 'Pendente' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 font-sans">
                    {user.criadoEm ? new Date(user.criadoEm).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       {user.status === 'pending' && (
                         <button 
                           onClick={() => updateUserStatus(user, 'active')}
                           className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-100"
                           title="Aprovar"
                         >
                           <UserCheck size={16} />
                         </button>
                       )}
                       {user.status === 'active' && (
                         <button 
                           onClick={() => updateUserStatus(user, 'inactive')}
                           className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100"
                           title="Inativar"
                         >
                           <UserX size={16} />
                         </button>
                       )}
                       <button className="p-2 text-gray-400 hover:text-black rounded-lg transition-colors">
                         <MoreVertical size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

