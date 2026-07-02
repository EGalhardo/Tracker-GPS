import React from 'react';
import { Smartphone, MapPin, Battery, Signal, Database, RefreshCw, AlertCircle, Power, Play, Square } from 'lucide-react';
import { cn } from '../lib/utils';

export default function DeviceStatus() {
  const [isTracking, setIsTracking] = React.useState(false);
  const [lastSync, setLastSync] = React.useState(new Date().toLocaleTimeString());

  const handleManualSync = () => {
    // Simulate sync
    setLastSync(new Date().toLocaleTimeString());
  };

  return (
    <div className="max-w-md mx-auto h-full flex flex-col pt-4">
      {/* Main Status Container - Now expanded */}
      <div className="bg-black text-white p-10 rounded-[2.5rem] shadow-2xl space-y-8 flex-1 flex flex-col justify-center">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
              <Smartphone size={24} />
            </div>
            <div>
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.2em]">Dispositivo</p>
              <h2 className="text-xl font-black">TRK-992-PX</h2>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10">
            <div className={cn("w-2 h-2 rounded-full animate-pulse", isTracking ? "bg-green-400" : "bg-red-400")} />
            <span className="text-[10px] font-black uppercase tracking-widest text-white/70">
              {isTracking ? "ONLINE" : "OFFLINE"}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-white/50 mb-1">
              <Battery size={16} />
              <span className="text-[10px] uppercase font-bold tracking-wider">Bateria</span>
            </div>
            <p className="text-xl font-bold">88%</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-2 text-white/50 mb-1">
              <Signal size={16} />
              <span className="text-[10px] uppercase font-bold tracking-wider">Sinal GPS</span>
            </div>
            <p className="text-xl font-bold">Excelente</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm py-2 border-b border-white/5">
            <span className="text-white/50">Última Sincronização</span>
            <span className="font-mono">{lastSync}</span>
          </div>
          <div className="flex items-center justify-between text-sm py-2 border-b border-white/5">
            <span className="text-white/50">Modo de Operação</span>
            <span className="font-medium text-blue-400">Escuta On-Demand</span>
          </div>
          <div className="flex items-center justify-between text-sm py-2">
            <span className="text-white/50">Estado do "Ping"</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
              <span className="font-medium text-yellow-500">Aguardando Chamada</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsTracking(!isTracking)}
          className={cn(
            "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95",
            isTracking 
              ? "bg-red-500 hover:bg-red-600 text-white" 
              : "bg-white text-black hover:bg-gray-100"
          )}
        >
          {isTracking ? <Square size={20} /> : <Play size={20} fill="currentColor" />}
          {isTracking ? "PARAR RASTREAMENTO" : "INICIAR RASTREAMENTO"}
        </button>
      </div>

      <p className="text-center text-[10px] text-gray-400 font-medium py-8">
        GeoTrack Engine v1.0.4 • Listening for remote commands...
      </p>
    </div>
  );
}
