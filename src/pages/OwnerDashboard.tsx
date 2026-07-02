import React, { useEffect, useState } from 'react';
import { Map, List, Clock, Shield, Navigation, AlertTriangle, ChevronRight, Activity, Search, Filter, User, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { UserRole } from '../types';
import { veiculoRepo } from '../repositories/VeiculoRepository';
import { Veiculo } from '../lib/database';

export default function OwnerDashboard() {
  const [vehicles, setVehicles] = useState<Veiculo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const empresaId = 'DEMO_EMPRESA';

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    setIsLoading(true);
    try {
      const data = await veiculoRepo.getAll(empresaId);
      
      if (data.length === 0) {
        const seedVehicles: Partial<Veiculo>[] = [
          { placa: 'LD-12-34', modelo: 'Toyota Hilux', status: 'Em Movimento', ultimaLocalizacao: 'Talatona', velocidadeAtual: '45 km/h', bateria: '85%', proprietarioId: '1' },
          { placa: 'LD-56-78', modelo: 'Hyundai Tucson', status: 'Estacionado', ultimaLocalizacao: 'Mutamba', velocidadeAtual: '0 km/h', bateria: '92%', proprietarioId: '1' },
        ];
        for (const v of seedVehicles) {
          await veiculoRepo.create(v as any, empresaId);
        }
        const freshData = await veiculoRepo.getAll(empresaId);
        setVehicles(freshData);
      } else {
        setVehicles(data);
      }
    } catch (error) {
      console.error("Erro ao carregar veículos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Tem certeza que deseja remover este veículo?')) {
      await veiculoRepo.delete(id, empresaId);
      await loadVehicles();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Olá, Edlasio</h1>
          <p className="text-gray-500">Seus veículos estão seguros monitorados.</p>
        </div>
        <button 
          onClick={loadVehicles}
          className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors"
        >
          <Activity size={18} />
          <span>Atualizar Dados</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 text-green-600 mb-2">
            <Shield size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Sistema Ativo</span>
          </div>
          <p className="text-sm text-gray-500">Última verificação</p>
          <p className="text-lg font-semibold">Hoje, às {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <Clock size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Veículos Registados</span>
          </div>
          <p className="text-sm text-gray-500">Total na frota</p>
          <p className="text-lg font-semibold">{vehicles.length} Veículos</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 text-orange-600 mb-2">
            <AlertTriangle size={18} />
            <span className="text-xs font-bold uppercase tracking-wider">Notificações</span>
          </div>
          <p className="text-sm text-gray-500">Pendentes</p>
          <p className="text-lg font-semibold">3 alertas ativos</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold">Meus Veículos</h3>
          <div className="flex items-center gap-2">
            {isLoading && <span className="text-xs text-gray-400 animate-pulse">Carregando...</span>}
            <button className="text-sm text-gray-500 hover:text-black">Gerenciar</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3 font-medium">Veículo</th>
                <th className="px-6 py-3 font-medium">Estado</th>
                <th className="px-6 py-3 font-medium">Localização</th>
                <th className="px-6 py-3 font-medium">Velocidade</th>
                <th className="px-6 py-3 font-medium">Bateria</th>
                <th className="px-6 py-3 font-medium text-right">Acções</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(vehicles || []).map((v) => (
                <tr key={v.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                        <Navigation size={20} className="text-gray-400 group-hover:text-black transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{v.placa || (v as any).plate || 'Sem Placa'}</p>
                        <p className="text-xs text-gray-400">{v.modelo || (v as any).model || 'Modelo Desconhecido'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                      (v.status || '') === 'Em Movimento' ? "bg-green-100 text-green-800" : 
                      (v.status || '') === 'Estacionado' ? "bg-blue-100 text-blue-800" : 
                      "bg-gray-100 text-gray-800"
                    )}>
                      {v.status || 'Offline'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{v.ultimaLocalizacao || (v as any).location || 'N/A'}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-mono">{v.velocidadeAtual || (v as any).speed || '0 km/h'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="flex-1 h-1.5 w-12 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", parseInt(v.bateria || (v as any).battery || '0') < 20 ? 'bg-red-500' : 'bg-green-500')} 
                          style={{ width: v.bateria || (v as any).battery || '0%' }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 font-medium">{v.bateria || (v as any).battery || '0%'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={(e) => handleDelete(v.id, e)}
                        className="p-2 text-gray-300 hover:text-red-600 transition-colors"
                        title="Remover"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button className="p-2 text-gray-300 hover:text-black transition-colors">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {vehicles.length === 0 && !isLoading && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400 italic">
                    Nenhum veículo encontrado no modo offline.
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

