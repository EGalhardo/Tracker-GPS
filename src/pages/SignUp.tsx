import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Facebook, Mail, Apple } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface SignUpProps {
  onLogin?: () => void;
}

export default function SignUp({ onLogin }: SignUpProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');

    if (name && email && password) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        onLogin?.();
        navigate('/');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm space-y-6"
      >
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-black text-[#0D1B2A]">Criar Conta</h1>
          <p className="text-gray-400 font-medium text-sm">Preencha seus dados abaixo ou registre-se com uma conta social.</p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Nome</label>
            <input
              name="name"
              type="text"
              placeholder="Ex: João Silva"
              className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all font-medium"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Email</label>
            <input
              name="email"
              type="text"
              placeholder="exemplo@gmail.com"
              className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all font-medium"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Palavra-passe</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all pr-12 font-medium"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-1">
            <input type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-200 text-[#FFC107] focus:ring-[#FFC107]" required />
            <label htmlFor="terms" className="text-[10px] font-bold text-gray-500 tracking-tight">
              Concordo com os <span className="text-[#FF9800] underline">Termos e Condições</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-[#FFE082] text-white font-black rounded-2xl shadow-lg shadow-yellow-500/10 hover:bg-[#FFD54F] transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? "Criando..." : "Criar Conta"}
          </button>
        </form>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest text-gray-300 bg-white px-2 italic">
            Ou Registre-se Com
          </div>
        </div>

        <div className="flex justify-center gap-4">
          {[Facebook, Mail, Apple].map((Icon, idx) => (
            <button key={idx} className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Icon size={18} className={idx === 1 ? "text-red-500" : idx === 0 ? "text-blue-600" : "text-black"} />
            </button>
          ))}
        </div>

        <div className="text-center font-medium">
          <span className="text-xs text-gray-400">Já tem uma conta? </span>
          <Link to="/login" className="text-xs font-bold text-[#FF9800] hover:underline">Log In</Link>
        </div>
      </motion.div>
    </div>
  );
}
