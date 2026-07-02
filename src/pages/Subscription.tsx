import React, { useState } from 'react';
import { CreditCard, Calendar, CheckCircle2, AlertCircle, ExternalLink, Zap, Shield, Crown, User, MoreVertical, Edit3, Filter, Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { UserRole } from '../types';
import AdminAIInsights from '../components/AdminAIInsights';

interface SubscriptionProps {
  role?: UserRole;
}

export default function Subscription({ role }: SubscriptionProps) {
  const [isEditing, setIsEditing] = useState<string | null>(null);

  const currentPlan = {
    name: 'Profissional',
    status: 'Ativo',
    renewsAt: '2024-04-20',
    amount: '12.500,00',
    method: 'Multicaixa Express (923****21)'
  };

  const allSubscriptions = [
    { id: '1', user: 'Gabriel Antunes', email: 'gabriel@exemplo.ao', plan: 'Profissional', status: 'Ativo', amount: '12.500', nextBilling: '2024-05-10' },
    { id: '2', user: 'Sofia Mendes', email: 'sofia@exemplo.ao', plan: 'Básico', status: 'Ativo', amount: '5.000', nextBilling: '2024-05-12' },
    { id: '3', user: 'Ricardo Jorge', email: 'ricardo@exemplo.ao', plan: 'Fleet', status: 'Pendente', amount: 'Sob Consulta', nextBilling: '---' },
    { id: '4', user: 'Ana Lima', email: 'ana@exemplo.ao', plan: 'Profissional', status: 'Vencido', amount: '12.500', nextBilling: '2024-04-01' },
    { id: '5', user: 'Mateus Silva', email: 'mateus@exemplo.ao', plan: 'Básico', status: 'Ativo', amount: '5.000', nextBilling: '2024-05-15' },
  ];

  if (role === 'ADMIN') {
    return (
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Gestão de Assinaturas</h1>
            <p className="text-gray-500">Monitoramento centralizado e controle de faturamento dos clientes.</p>
          </div>
          <div className="flex items-center gap-4">
            <AdminAIInsights context="subscriptions" data={allSubscriptions} />
            <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-4 shadow-sm">
               <div className="text-right">
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Receita Mensal</p>
                 <p className="text-lg font-black tracking-tight">410.500 KZ</p>
               </div>
               <div className="w-px h-8 bg-gray-100" />
               <div className="text-right">
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Total Clientes</p>
                 <p className="text-lg font-black tracking-tight">342</p>
               </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/30">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Pesquisar por cliente ou faturas..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/5"
              />
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all hover:bg-gray-50">
                <Filter size={16} />
                Filtros
              </button>
              <button className="flex-1 sm:flex-none px-4 py-2 bg-black text-white rounded-xl text-sm font-bold transition-all hover:bg-gray-800">
                Gerar Relatório
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white text-gray-400 text-[10px] uppercase font-black border-b border-gray-100">
                <tr>
                  <th className="px-6 py-5 tracking-[0.2em]">Cliente</th>
                  <th className="px-6 py-5 tracking-[0.2em]">Plano</th>
                  <th className="px-6 py-5 tracking-[0.2em]">Estado</th>
                  <th className="px-6 py-5 tracking-[0.2em]">Custo Mensal</th>
                  <th className="px-6 py-5 tracking-[0.2em]">Próx. Fatura</th>
                  <th className="px-6 py-5 text-right tracking-[0.2em]">Gestão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {allSubscriptions.map((sub) => (
                  <tr key={sub.id} className="group hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 text-gray-500 font-bold text-xs">
                          {sub.user.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold truncate">{sub.user}</p>
                          <p className="text-xs text-gray-400 truncate">{sub.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "w-2 h-2 rounded-full",
                          sub.plan === 'Fleet' ? 'bg-black' : sub.plan === 'Profissional' ? 'bg-purple-500' : 'bg-blue-500'
                        )} />
                        <span className="text-xs font-bold text-gray-600">{sub.plan}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "inline-flex px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                        sub.status === 'Ativo' ? 'bg-green-100 text-green-700' : 
                        sub.status === 'Pendente' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-red-100 text-red-700'
                      )}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold">
                        {sub.amount === 'Sob Consulta' ? sub.amount : `${sub.amount} KZ`}
                      </p>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">
                      {sub.nextBilling}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          className="p-2 text-gray-400 hover:text-black hover:bg-white border border-transparent hover:border-gray-200 rounded-lg transition-all"
                          title="Editar Assinatura"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-black transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold">Minha Assinatura</h1>
        <p className="text-gray-500">Gerencie seu plano de rastreamento e pagamentos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 -mr-16 -mt-16 rounded-full" />
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 flex items-center justify-center">
                     <Shield size={24} />
                   </div>
                   <div>
                     <h3 className="text-lg font-bold">Plano {currentPlan.name}</h3>
                     <div className="flex items-center gap-1.5">
                       <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                       <span className="text-xs font-bold text-green-700 uppercase tracking-widest">{currentPlan.status}</span>
                     </div>
                   </div>
                </div>
                <div className="text-right flex flex-col items-end shrink-0 pr-2">
                  <div className="flex items-baseline gap-1">
                    <p className="text-2xl font-black">{currentPlan.amount}</p>
                    <span className="text-sm font-bold text-gray-400">KZ</span>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">por mês</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 py-6 border-t border-gray-100">
               <div>
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Próxima renovação</p>
                 <div className="flex items-center gap-2 text-sm font-bold">
                   <Calendar size={14} className="text-gray-400" />
                   {currentPlan.renewsAt}
                 </div>
               </div>
               <div>
                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Método de pagamento</p>
                 <div className="flex items-center gap-2 text-sm font-bold">
                   <CreditCard size={14} className="text-gray-400" />
                   {currentPlan.method}
                 </div>
               </div>
            </div>

            <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
               <button className="flex-1 bg-black text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-gray-800 transition-all">
                 Mudar de Plano
               </button>
               <button className="flex-1 border border-gray-200 px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all">
                 Histórico de Faturas
               </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
             <h3 className="font-bold flex items-center gap-2">
               <Zap size={18} className="text-yellow-500" />
               Próximas Vantagens
             </h3>
             <div className="space-y-3">
               {[
                 'Aumentar limite de Geo-cercas',
                 'Ativar alertas de velocidade por SMS',
                 'Adicionar motoristas secundários',
               ].map((benefit, i) => (
                 <div key={i} className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-xl border border-gray-100">
                    <CheckCircle2 size={16} className="text-green-500 shrink-0" />
                    <span className="text-sm font-medium text-gray-600">{benefit}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="space-y-6">
           <div className="bg-gray-900 text-white rounded-2xl p-6 relative overflow-hidden group">
              <Crown className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="font-bold mb-2">Upgrade para Fleet</h4>
              <p className="text-xs text-white/60 mb-6 leading-relaxed">Precisa gerir mais de 10 veículos? Obtenha o painel exclusivo de frotas e suporte dedicado.</p>
              <button className="w-full bg-white text-black py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                Contactar Vendas
                <ExternalLink size={14} />
              </button>
           </div>

           <div className="p-4 bg-red-50 border border-red-100 rounded-2xl">
              <div className="flex items-start gap-3">
                 <AlertCircle size={18} className="text-red-500 shrink-0 mt-0.5" />
                 <div>
                   <p className="text-xs font-bold text-red-700 uppercase tracking-widest mb-1">Zona de Perigo</p>
                   <p className="text-xs text-red-600 mb-4 leading-relaxed">Ao cancelar a assinatura, todos os dados de rastreamento serão eliminados permanentemente após 30 dias.</p>
                   <button className="text-xs font-bold text-red-700 underline underline-offset-4 hover:text-red-800">
                     Cancelar Assinatura
                   </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
