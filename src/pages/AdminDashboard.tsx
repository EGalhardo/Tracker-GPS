import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Users, Activity, Settings, Bell, Search, Menu, LogOut, ChevronRight, X, MapPin, Navigation, Clock, Shield, Zap, Smartphone, ArrowRight, UserPlus, CreditCard as CreditCardIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import AdminAIInsights from '../components/AdminAIInsights';

interface ActivityItem {
  id: number;
  plate: string;
  type: string;
  location: string;
  time: string;
  driver: string;
  speed: string;
  battery: string;
  route: { from: string; to: string };
}

export default function AdminDashboard() {
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);

  const stats = [
    { label: 'Total de Veículos', value: '1,248', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Utilizadores Ativos', value: '852', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Alertas de Sistema', value: '12', icon: Bell, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'Saúde dos Dispositivos', value: '98.2%', icon: Activity, color: 'text-green-600', bg: 'bg-green-50' },
  ];

  const quickActions = [
    { label: 'Ativação de Usuários', desc: 'Gerir permissões e acessos', icon: UserPlus, path: '/activation', color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Gerir Assinaturas', desc: 'Faturamento e planos ativos', icon: CreditCardIcon, path: '/subscription', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  ];

  const recentActivities: ActivityItem[] = [
    { id: 1, plate: 'LD-45-89', type: 'Mudança de Modo', location: 'Talatona, Luanda', time: 'Há 5 minutos', driver: 'Edlasio Galhardo', speed: '45 km/h', battery: '82%', route: { from: 'Mutamba', to: 'Talatona' } },
    { id: 2, plate: 'LD-12-34', type: 'Excesso de Velocidade', location: 'Viana, Luanda', time: 'Há 12 minutos', driver: 'Carlos Alberto', speed: '110 km/h', battery: '65%', route: { from: 'Cacuaco', to: 'Viana' } },
    { id: 3, plate: 'LD-99-00', type: 'Geo-Cerca Violada', location: 'Benfica, Luanda', time: 'Há 24 minutos', driver: 'Maria Julia', speed: '12 km/h', battery: '91%', route: { from: 'Belas Shopping', to: 'Benfica' } },
    { id: 4, plate: 'LD-77-22', type: 'Ignição Desligada', location: 'Maianga, Luanda', time: 'Há 45 minutos', driver: 'Ricardo Jorge', speed: '0 km/h', battery: '44%', route: { from: 'Alvalade', to: 'Maianga' } },
    { id: 5, plate: 'LD-33-11', type: 'Alerta de Bateria Fraca', location: 'Samba, Luanda', time: 'Há 1 hora', driver: 'Ana Lima', speed: '32 km/h', battery: '12%', route: { from: 'Ilha', to: 'Samba' } },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Painel de Administração</h1>
          <p className="text-gray-500">Visão geral de todo o ecossistema GeoTrack</p>
        </div>
        <div className="flex gap-2 items-center">
          <AdminAIInsights context="dashboard" data={{ stats, recentActivities }} />
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Pesquisar frota/usuário..." 
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 w-full md:w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
            </div>
            <div className={cn("p-3 rounded-lg", stat.bg)}>
              <stat.icon className={stat.color} size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quickActions.map((action, i) => (
          <Link 
            to={action.path} 
            key={i} 
            className="group bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-black transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className={cn("p-4 rounded-2xl transition-transform group-hover:scale-110", action.bg)}>
                <action.icon className={action.color} size={28} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{action.label}</h3>
                <p className="text-sm text-gray-500">{action.desc}</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
              <ArrowRight size={20} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold">Atividade Recente da Frota</h3>
            <button className="text-sm text-blue-600 hover:underline">Ver tudo</button>
          </div>
          <div className="divide-y divide-gray-50">
            {recentActivities.map((activity) => (
              <button 
                key={activity.id} 
                onClick={() => setSelectedActivity(activity)}
                className="w-full text-left p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Activity size={20} className={cn(
                      "text-gray-500",
                      activity.type.includes('Velocidade') && "text-red-500",
                      activity.type.includes('Cerca') && "text-orange-500"
                    )} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Veículo {activity.plate} — {activity.type}</p>
                    <p className="text-xs text-gray-400">{activity.time} • {activity.location}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <h3 className="font-semibold mb-4">Estado dos Servidores</h3>
          <div className="space-y-4">
            {[
              { name: 'Gateway API', status: 'Online', load: '14%' },
              { name: 'Realtime Service', status: 'Online', load: '32%' },
              { name: 'Database Cluster', status: 'Online', load: '45%' },
              { name: 'Push Delivery', status: 'Slight Delay', load: '89%' },
            ].map((srv, i) => (
              <div key={i} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{srv.name}</span>
                  <span className={cn("font-medium", srv.status === 'Online' ? "text-green-600" : "text-yellow-600")}>
                    {srv.status}
                  </span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full", srv.load === '89%' ? 'bg-yellow-500' : 'bg-green-500')} 
                    style={{ width: srv.load }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Detail Modal */}
      <AnimatePresence>
        {selectedActivity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedActivity(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-black text-white text-[10px] font-black uppercase rounded tracking-wider">
                      {selectedActivity.plate}
                    </span>
                    <span className="text-xs font-bold text-gray-400 capitalize">{selectedActivity.type}</span>
                  </div>
                  <h2 className="text-xl font-bold">Relatório de Rota Local</h2>
                </div>
                <button 
                  onClick={() => setSelectedActivity(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Visual Map Representation */}
                <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden border border-gray-200">
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} />
                  
                  {/* Decorative Map Elements */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-center items-center">
                    <div className="w-full h-1 bg-gray-200 rounded-full relative">
                      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-[60%] h-1.5 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                      
                      {/* Start Point */}
                      <div className="absolute top-1/2 -translate-y-1/2 left-0 -ml-2 w-4 h-4 bg-white border-2 border-green-500 rounded-full z-10">
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-gray-500 uppercase">
                          {selectedActivity.route.from}
                        </div>
                      </div>

                      {/* Current Point */}
                      <div className="absolute top-1/2 -translate-y-1/2 left-[60%] -ml-3 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shadow-lg animate-pulse z-20">
                        <Navigation size={12} className="text-white rotate-45" />
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white px-3 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap">
                          {selectedActivity.location}
                        </div>
                      </div>

                      {/* End Point */}
                      <div className="absolute top-1/2 -translate-y-1/2 right-0 -mr-2 w-4 h-4 bg-white border-2 border-gray-300 rounded-full z-10 opacity-50">
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-bold text-gray-400 uppercase">
                           {selectedActivity.route.to}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Lat/Long Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                     <div className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20 text-[10px] font-mono shadow-sm">
                        8.8392° S, 13.2894° E
                     </div>
                     <div className="bg-blue-600 px-3 py-1.5 rounded-lg text-white text-[10px] font-bold shadow-lg">
                        MODO LIVE ATIVO
                     </div>
                  </div>
                </div>

                {/* Specific Vehicle Info */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Motorista</p>
                    <p className="text-sm font-bold text-gray-800 flex items-center gap-2">
                       <User size={14} className="text-blue-500" />
                       {selectedActivity.driver}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Velocidade</p>
                    <p className="text-sm font-bold text-gray-800 flex items-center gap-2">
                       <Activity size={14} className="text-red-500" />
                       {selectedActivity.speed}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bateria Disp.</p>
                    <p className="text-sm font-bold text-gray-800 flex items-center gap-2">
                       <Zap size={14} className="text-green-500" />
                       {selectedActivity.battery}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Tempo Real</p>
                    <p className="text-sm font-bold text-gray-800 flex items-center gap-2">
                       <Clock size={14} className="text-purple-500" />
                       {selectedActivity.time}
                    </p>
                  </div>
                </div>

                <div className="bg-black text-white p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <h4 className="font-bold flex items-center gap-2">
                      <Shield size={18} className="text-green-400" />
                      Intervenção Segura
                    </h4>
                    <p className="text-xs text-white/60 mt-1">Bloqueio remoto disponível para este dispositivo.</p>
                  </div>
                  <button className="px-6 py-2.5 bg-red-600 hover:bg-red-700 rounded-xl text-xs font-black uppercase tracking-widest transition-all">
                    Bloquear Motor
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

const User = ({ size, className }: { size: number; className?: string }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
};
