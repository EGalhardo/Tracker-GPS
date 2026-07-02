import React, { useState } from 'react';
import { Map, MapPin, Navigation, Focus, Layers, Compass, List, Filter, Power, Smartphone, Shield, Zap, Info, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import AdminAIInsights from '../components/AdminAIInsights';
import { motion } from 'motion/react';

interface Vehicle {
  id: string;
  plate: string;
  lat: number;
  lng: number;
  speed: number;
  status: 'moving' | 'standby' | 'alert';
  heading: number;
}

const VEHICLES: Vehicle[] = [
  { id: '1', plate: 'LD-45-81', lat: 20, lng: 30, speed: 45, status: 'moving', heading: 45 },
  { id: '2', plate: 'LD-45-82', lat: 60, lng: 45, speed: 0, status: 'standby', heading: 180 },
  { id: '3', plate: 'LD-12-99', lat: 40, lng: 70, speed: 82, status: 'moving', heading: 270 },
];

export default function TrackingMap() {
  const [isActivating, setIsActivating] = useState<number | null>(null);

  const handleRemoteActivation = (id: number) => {
    setIsActivating(id);
    setTimeout(() => setIsActivating(null), 3000);
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-4">
      {/* Search and List Side */}
      <div className="w-full md:w-80 flex flex-col gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold font-sans">Monitoramento Ativo</h3>
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <Smartphone size={16} className="text-gray-400" />
            </div>
          </div>
          <div className="space-y-3 overflow-y-auto max-h-[400px] pr-1 scrollbar-hide">
            {VEHICLES.map((vehicle, i) => (
              <div key={vehicle.id} className="flex flex-col gap-3 p-3 rounded-lg border border-gray-100 hover:border-blue-200 transition-all bg-gray-50/50 group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center relative shadow-sm transition-transform group-hover:scale-110">
                    <Navigation 
                      size={18} 
                      className={cn(
                        vehicle.status === 'moving' ? "text-blue-600" : "text-gray-400"
                      )} 
                      style={{ transform: `rotate(${vehicle.heading}deg)` }}
                    />
                    <div className={cn(
                      "absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
                      vehicle.status === 'moving' ? "bg-green-500" : "bg-gray-400"
                    )} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate font-sans">{vehicle.plate}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight">
                      {vehicle.status === 'moving' ? `${vehicle.speed} km/h` : 'Estacionado'}
                    </p>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleRemoteActivation(i + 1)}
                  disabled={isActivating === (i + 1)}
                  className={cn(
                    "w-full py-2 rounded-lg flex items-center justify-center gap-2 font-bold text-[10px] uppercase tracking-wider transition-all shadow-sm",
                    isActivating === (i + 1)
                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                      : "bg-black text-white hover:bg-gray-800"
                  )}
                >
                  <Compass size={12} className={cn(isActivating === (i + 1) && "animate-spin")} />
                  {isActivating === (i + 1) ? 'Sincronizando...' : 'Localizar'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:flex bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold font-sans">Estatísticas</h3>
            <Activity size={16} className="text-blue-500" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
               <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Ignição On</p>
               <p className="text-xl font-black">2</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
               <p className="text-[10px] font-bold text-gray-400 uppercase mb-1">Fora Área</p>
               <p className="text-xl font-black text-red-500">0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Map View */}
      <div className="flex-1 bg-[#0f172a] rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden flex items-center justify-center">
        
        {/* HIGH-FIDELITY TACTICAL CITY MAP (SVG) */}
        <div className="absolute inset-0 pointer-events-none">
          <svg viewBox="0 0 1000 1000" className="w-full h-full opacity-60">
            <defs>
              {/* Pattern for city blocks */}
              <pattern id="grid-blocks" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <rect x="5" y="5" width="40" height="40" rx="2" fill="#1e293b" />
                <rect x="55" y="5" width="35" height="40" rx="2" fill="#1e293b" />
                <rect x="5" y="55" width="40" height="35" rx="2" fill="#1e293b" />
                <rect x="55" y="55" width="35" height="35" rx="2" fill="#1e293b" />
              </pattern>
              
              {/* Glow for main avenues */}
              <filter id="road-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Base City Grid Layer */}
            <rect x="0" y="0" width="1000" height="1000" fill="url(#grid-blocks)" />

            {/* Secondary Streets (Thin) */}
            <path d="M 0 250 L 1000 250 M 0 750 L 1000 750 M 250 0 L 250 1000 M 750 0 L 750 1000" stroke="#334155" strokeWidth="2" strokeDasharray="5,5" />

            {/* Main Arterial Avenues (Glowing) */}
            <g filter="url(#road-glow)">
              {/* North-South Axis */}
              <path d="M 500 0 L 500 1000" stroke="#475569" strokeWidth="20" />
              <path d="M 500 0 L 500 1000" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" />
              
              {/* East-West Axis */}
              <path d="M 0 500 L 1000 500" stroke="#475569" strokeWidth="20" />
              <path d="M 0 500 L 1000 500" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" />

              {/* Diagonal Connector */}
              <path d="M 0 0 L 1000 1000" stroke="#334155" strokeWidth="15" />
            </g>

            {/* Zone Labels */}
            <g opacity="0.4" fill="#94a3b8" fontSize="12" fontWeight="bold">
              <text x="520" y="40">ZONA NORTE / DISTRITO INDUSTRIAL</text>
              <text x="20" y="480" transform="rotate(-90 20 480)">AVENIDA PRINCIPAL LINHA A</text>
              <text x="520" y="530">AVENIDA CENTRAL SUL</text>
              <text x="800" y="980">SETOR RESIDENCIAL ESTE</text>
            </g>

            {/* Scanner Animation Effect */}
            <motion.rect 
              x="0" y="-10" width="1000" height="2" fill="#3b82f6" opacity="0.3"
              animate={{ y: [0, 1000, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        {/* Floating AI Insights */}
        <div className="absolute top-4 right-4 z-20">
          <AdminAIInsights context="tracking" data={{ vehicles: VEHICLES }} />
        </div>

        {/* VEHICLE MARKERS ON STREETS */}
        <div className="relative w-full h-full">
           {VEHICLES.map((v) => (
             <motion.div
               key={v.id}
               initial={{ left: `${v.lng}%`, top: `${v.lat}%` }}
               animate={v.status === 'moving' ? {
                 // Move following the main grid lines
                 left: [`${v.lng}%`, `${v.lng + 10}%`, `${v.lng}%`],
                 top: [`50%`, `50%`, `50%`] // Snap to main avenue if generic
               } : {}}
               transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -translate-x-1/2 -translate-y-1/2 group z-10"
             >
                {/* Tactical Ring */}
                <div className="absolute inset-0 bg-blue-500/20 rounded-full scale-[3] animate-pulse" />

                {/* Marker */}
                <div className="relative cursor-pointer">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center shadow-2xl border-2 transition-all group-hover:scale-125",
                    v.status === 'moving' 
                      ? "bg-blue-600 border-blue-400" 
                      : "bg-slate-900 border-slate-700"
                  )}>
                    <Navigation 
                      size={24} 
                      className={v.status === 'moving' ? "text-white" : "text-slate-400"} 
                      style={{ transform: `rotate(${v.heading}deg)` }}
                    />
                  </div>
                  
                  {/* Tactical Badge */}
                  <div className="absolute -top-2 -right-2 bg-red-500 text-[8px] font-black p-1 rounded-md text-white shadow-lg">
                    {v.status === 'moving' ? 'LIVE' : 'GPS'}
                  </div>
                  
                  {/* Floating Info UI */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap z-20 translate-y-2 group-hover:translate-y-0">
                    <div className="bg-slate-900/95 backdrop-blur-xl text-white p-4 rounded-2xl text-[10px] shadow-2xl border border-white/10 ring-1 ring-white/5">
                      <div className="flex items-center gap-3 mb-3 border-b border-white/10 pb-3">
                         <div className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                         <div className="flex flex-col">
                           <span className="font-black text-xs tracking-wider">{v.plate}</span>
                           <span className="text-[8px] text-slate-400">TELEMETRIA ATIVA</span>
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-x-6 gap-y-2 opacity-90">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-500 uppercase text-[8px]">Velocidade</span>
                          <span className="text-sm font-black">{v.speed} km/h</span>
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="font-bold text-slate-500 uppercase text-[8px]">Status</span>
                          <span className="text-sm font-black text-blue-400">TRACKING</span>
                        </div>
                        <div className="flex flex-col col-span-2 mt-1 border-t border-white/5 pt-2">
                           <span className="font-bold text-slate-500 uppercase text-[8px]">Coordenadas</span>
                           <span className="text-[9px] font-mono">S 08.8383° E 13.2344°</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-20">
          <button className="bg-white p-3 rounded-xl shadow-lg border border-gray-100 hover:bg-gray-50 transition-all hover:scale-110 active:scale-95">
            <Focus size={20} className="text-gray-600" />
          </button>
          <button className="bg-white p-3 rounded-xl shadow-lg border border-gray-100 hover:bg-gray-50 transition-all hover:scale-110 active:scale-95">
            <Layers size={20} className="text-gray-600" />
          </button>
          <div className="flex flex-col border border-gray-100 rounded-xl overflow-hidden shadow-lg bg-white">
            <button className="p-3 hover:bg-gray-50 border-b border-gray-100 font-bold text-gray-600 hover:text-black transition-colors">+</button>
            <button className="p-3 hover:bg-gray-50 font-bold text-gray-600 hover:text-black transition-colors">-</button>
          </div>
        </div>

         {/* Legend / Status Overlay */}
         <div className="absolute top-6 left-6 flex flex-col gap-2 z-20">
           <div className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-gray-100 flex items-center gap-3">
             <div className="flex -space-x-2">
               {[1, 2, 3].map(i => (
                 <div key={i} className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center overflow-hidden">
                   <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600" />
                 </div>
               ))}
             </div>
             <div className="flex flex-col">
               <span className="text-[10px] font-black uppercase tracking-wider leading-none">3 Rastreadores Online</span>
               <span className="text-[9px] text-green-600 font-bold">Conexão Estável (GPS Fix)</span>
             </div>
           </div>

           <div className="px-3 py-1.5 bg-black/80 backdrop-blur text-white rounded-full flex items-center gap-2 text-[9px] font-bold border border-white/10 w-fit">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              MAPA ILUSTRATIVO EM TEMPO REAL
           </div>
         </div>
      </div>
    </div>
  );
}
