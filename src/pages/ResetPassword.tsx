import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResetPassword() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm space-y-6"
      >
        <button
          onClick={() => navigate('/login')}
          className="w-9 h-9 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="text-center space-y-1">
          <h1 className="text-2xl font-black text-[#0D1B2A]">Redefinir Senha</h1>
          <p className="text-gray-400 font-medium text-sm px-4">Escolha uma nova senha para acessar sua conta.</p>
        </div>

        <form onSubmit={handleReset} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Nova Senha</label>
            <input
              type="password"
              placeholder="••••••••••••"
              className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Confirmar Senha</label>
            <input
              type="password"
              placeholder="••••••••••••"
              className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-[#FFC107] text-white font-black rounded-2xl shadow-lg shadow-yellow-500/20 hover:bg-[#FFB300] transition-all"
          >
            {isLoading ? "Atualizando..." : "Redefinir Senha"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
