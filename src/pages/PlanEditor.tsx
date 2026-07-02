import React, { useEffect, useState } from 'react';
import { Package, Check, Edit2, Plus, Zap, Shield, Crown, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';
import AdminAIInsights from '../components/AdminAIInsights';
import { planoRepo } from '../repositories/PlanoRepository';
import { Plano } from '../lib/database';

export default function PlanEditor() {
  const [plans, setPlans] = useState<Plano[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const empresaId = 'DEMO_EMPRESA';

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    setIsLoading(true);
    try {
      const data = await planoRepo.getAll(empresaId);
      
      if (data.length === 0) {
        const seedPlans: Partial<Plano>[] = [
          { nome: 'Básico', preco: 5000, periodicidade: 'mensal', funcionalidades: ['Rastreamento em tempo real', 'Histórico 24h', '1 Geo-cerca'], cor: 'blue', ativo: true },
          { nome: 'Profissional', preco: 12500, periodicidade: 'mensal', funcionalidades: ['Tudo do Básico', 'Histórico 7 dias', 'Geo-cercas ilimitadas'], cor: 'purple', ativo: true },
          { nome: 'Empresarial', preco: 0, periodicidade: 'mensal', funcionalidades: ['Tudo do Pro', 'Gestão de frotas 10+', 'API de Integração'], cor: 'black', ativo: true },
        ];
        for (const p of seedPlans) {
          await planoRepo.create(p as any, empresaId);
        }
        const freshData = await planoRepo.getAll(empresaId);
        setPlans(freshData);
      } else {
        setPlans(data);
      }
    } catch (error) {
      console.error("Erro ao carregar planos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlanActive = async (plan: Plano) => {
    await planoRepo.update(plan.id, { ativo: !plan.ativo }, empresaId);
    await loadPlans();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-sans">Planos de Serviço</h1>
          <p className="text-gray-500 font-sans">Configure os pacotes e preços disponíveis para os clientes (Offline).</p>
        </div>
        <div className="flex items-center gap-3">
          <AdminAIInsights context="plans" data={plans} />
          <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-sm hover:bg-gray-800 transition-colors">
            <Plus size={18} />
            Criar Novo Plano
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(plans || []).map((plan) => (
          <div key={plan.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col relative group">
             <div className={cn(
               "h-2 w-full",
               (plan.cor || (plan as any).color) === 'blue' ? 'bg-blue-500' : (plan.cor || (plan as any).color) === 'purple' ? 'bg-purple-500' : 'bg-black'
             )} />
             
             <div className="p-6 flex-1 flex flex-col">
               <div className="flex items-center justify-between mb-4">
                  <div className={cn(
                    "p-2.5 rounded-xl border",
                    (plan.cor || (plan as any).color) === 'blue' ? 'bg-blue-50 border-blue-100 text-blue-600' : 
                    (plan.cor || (plan as any).color) === 'purple' ? 'bg-purple-50 border-purple-100 text-purple-600' : 
                    'bg-gray-50 border-gray-200 text-black'
                  )}>
                    {(plan.nome || (plan as any).name) === 'Básico' ? <Zap size={24} /> : (plan.nome || (plan as any).name) === 'Profissional' ? <Shield size={24} /> : <Crown size={24} />}
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit2 size={18} />
                    </button>
                  </div>
               </div>

               <h3 className="text-xl font-bold mb-1">{plan.nome || (plan as any).name || 'Sem Nome'}</h3>
               <div className="flex items-baseline gap-1 mb-6">
                 <span className="text-sm font-bold text-gray-400">KZ</span>
                 <span className="text-3xl font-black">{plan.preco ?? (plan as any).price ?? 0}</span>
                 {(plan.nome || (plan as any).name) !== 'Empresarial' && (plan.nome || (plan as any).name) !== 'Fleet' && <span className="text-sm font-medium text-gray-400">/mês</span>}
               </div>

               <div className="space-y-3 mb-8">
                 {(Array.isArray(plan.funcionalidades) ? plan.funcionalidades : (Array.isArray((plan as any).features) ? (plan as any).features : [])).map((feature: any, i: number) => (
                   <div key={i} className="flex items-start gap-3">
                     <Check size={16} className="text-green-500 shrink-0 mt-0.5" />
                     <span className="text-sm text-gray-600 leading-tight">{feature}</span>
                   </div>
                 ))}
               </div>

               <div className="mt-auto pt-6 border-t border-gray-50">
                 <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Estado</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={plan.ativo} 
                        onChange={() => togglePlanActive(plan)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                    </label>
                 </div>
               </div>
             </div>
          </div>
        ))}
        {plans.length === 0 && !isLoading && (
          <div className="col-span-full py-12 text-center text-gray-400 italic bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
            Nenhum plano configurado.
          </div>
        )}
      </div>
    </div>
  );
}

