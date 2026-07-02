import React from 'react';
import { auditRepo } from '../repositories/AuditRepository';
import { AuditLog } from '../lib/database';
import { motion } from 'motion/react';
import { History, Search, Filter, Shield, List } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import AdminAIInsights from '../components/AdminAIInsights';

const AuditLogs: React.FC = () => {
  const [logs, setLogs] = React.useState<AuditLog[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  
  // Para demo, usaremos uma empresaId fixa ou pegaremos do contexto se houvesse
  const empresaId = 'DEMO_EMPRESA';

  React.useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const data = await auditRepo.getRecentLogs(empresaId);
      setLogs(data);
    } catch (error) {
      console.error("Erro ao carregar logs:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLogs = logs.filter(log => 
    (log.entidade || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
    (log.acao || '').toLowerCase().includes((searchTerm || '').toLowerCase()) ||
    (log.entidadeId || '').includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Shield className="text-blue-600" /> Auditoria e Segurança
          </h1>
          <p className="text-gray-500 text-sm">Rastreio completo de alterações no sistema local.</p>
        </div>
        <div className="flex items-center gap-2">
          <AdminAIInsights context="audit" data={filteredLogs} />
          <button 
            onClick={loadLogs}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <History size={16} /> Atualizar
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-50 bg-gray-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar por entidade, ação ou ID..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
            <Filter size={16} /> Filtros Avançados
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-wider">
                <th className="px-6 py-4">Data/Hora</th>
                <th className="px-6 py-4">Entidade</th>
                <th className="px-6 py-4">Ação</th>
                <th className="px-6 py-4">ID do Registo</th>
                <th className="px-6 py-4">Utilizador</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    <div className="animate-pulse flex flex-col items-center gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                      <span>Carregando logs...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                    Nenhum registo de auditoria encontrado.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={log.id} 
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{format(log.criadoEm, 'dd/MM HH:mm:ss')}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase tracking-tight">
                        {log.entidade}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight",
                        log.acao === 'CREATE' ? "bg-green-100 text-green-700" :
                        log.acao === 'UPDATE' ? "bg-blue-100 text-blue-700" :
                        "bg-red-100 text-red-700"
                      )}>
                        {log.acao}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs text-gray-400 font-mono">{log.entidadeId.substring(0, 8)}...</code>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-600">{log.usuarioId}</p>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Segurança', text: 'Todos os acessos são monitorizados localmente.', icon: Shield },
          { label: 'Integridade', text: 'Conflitos de sincronização são resolvidos por timestamp.', icon: History },
          { label: 'Escalabilidade', text: 'Base de dados IndexedDB preparada para milhares de registos.', icon: List }
        ].map((item, i) => (
          <div key={i} className="p-4 bg-white rounded-xl border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <item.icon size={18} className="text-blue-600" />
              <h4 className="font-bold text-sm">{item.label}</h4>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditLogs;
