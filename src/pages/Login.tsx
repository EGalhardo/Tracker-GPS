import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Facebook, Mail, Apple, ScanEye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import FaceScanner from '../components/FaceScanner';
import { AnimatePresence } from 'motion/react';

interface LoginProps {
  onLogin?: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showFaceScanner, setShowFaceScanner] = useState(false);
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email');
    const password = formData.get('password');

    if (email && password) {
      setIsLoading(true);
      // Simulate login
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
          <h1 className="text-2xl font-black text-[#0D1B2A]">Log In</h1>
          <p className="text-gray-400 font-medium text-sm">Hi! Welcome back, you've been missed</p>
        </div>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Email</label>
            <input
              name="email"
              type="text"
              placeholder="example@gmail.com"
              className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-700 ml-1">Password</label>
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••••••"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 transition-all pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <Link to="/reset-password" onClick={(e) => { e.stopPropagation(); }} className="text-xs font-bold text-[#FF9800] hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-black text-white font-black rounded-2xl shadow-lg shadow-black/10 hover:bg-gray-900 transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? "Logging In..." : "Log In"}
          </button>

          <button
            type="button"
            onClick={() => setShowFaceScanner(true)}
            className="w-full py-3.5 bg-white border-2 border-black/5 text-black font-bold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
          >
            <ScanEye size={20} />
            Entrar com Rosto
          </button>
        </form>

        <AnimatePresence>
          {showFaceScanner && (
            <FaceScanner 
              mode="authenticate" 
              onSuccess={() => {
                setShowFaceScanner(false);
                onLogin?.();
                navigate('/');
              }} 
              onClose={() => setShowFaceScanner(false)} 
            />
          )}
        </AnimatePresence>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest text-gray-300 bg-white px-2 italic">
            Or Log In With
          </div>
        </div>

        <div className="flex justify-center gap-4">
          {[Facebook, Mail, Apple].map((Icon, idx) => (
            <button key={idx} className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors">
              <Icon size={20} className={idx === 1 ? "text-red-500" : idx === 0 ? "text-blue-600" : "text-black"} />
            </button>
          ))}
        </div>

        <div className="text-center font-medium">
          <span className="text-xs text-gray-400">Don't have an account? </span>
          <Link to="/signup" className="text-xs font-bold text-[#FF9800] hover:underline">Sign Up</Link>
        </div>
      </motion.div>
    </div>
  );
}
