import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { faceService } from '../services/faceService';

interface FaceScannerProps {
  mode: 'register' | 'authenticate';
  onSuccess: (descriptor?: Float32Array) => void;
  onClose: () => void;
  threshold?: number;
}

const FaceScanner: React.FC<FaceScannerProps> = ({ mode, onSuccess, onClose, threshold = 0.6 }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'loading' | 'preparing' | 'scanning' | 'success' | 'failed'>('loading');
  const [message, setMessage] = useState('A carregar modelos biométricos...');
  const [samples, setSamples] = useState<Float32Array[]>([]);
  const scanTimerRef = useRef<number | null>(null);

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      videoRef.current.srcObject = null;
    }
    if (scanTimerRef.current) window.cancelAnimationFrame(scanTimerRef.current);
  };

  useEffect(() => {
    const init = async () => {
      const ready = await faceService.loadModels();
      if (!ready) {
        setStatus('failed');
        setMessage('Erro ao carregar modelos de IA.');
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user', width: 640, height: 480 } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStatus('scanning');
        setMessage(mode === 'register' ? 'Posicione o rosto no círculo' : 'A validar identidade...');
      } catch (err) {
        setStatus('failed');
        setMessage('Câmara negada. Abra numa nova aba ou verifique as permissões.');
      }
    };

    init();

    return () => {
      stopCamera();
    };
  }, [mode]);

  useEffect(() => {
    if (status !== 'scanning') return;

    const scan = async () => {
      if (!videoRef.current || status !== 'scanning') return;

      const results = await faceService.getFullFaceDescription(videoRef.current);
      
      if (results.length > 0) {
        const descriptor = results[0].descriptor;

        if (mode === 'authenticate') {
          const { matched } = await faceService.matchFace(descriptor, threshold);
          if (matched) {
            setStatus('success');
            setMessage('Autenticado com sucesso!');
            stopCamera(); // Stop camera immediately on success
            setTimeout(() => onSuccess(), 1500);
            return;
          }
        } else {
          // Registration mode: collect samples
          setSamples(prev => {
            const newSamples = [...prev, descriptor];
            setMessage(`Capturando amostras: ${newSamples.length}/5`);
            if (newSamples.length >= 5) {
              // Calculate average
              const avg = new Float32Array(128);
              for (let i = 0; i < 128; i++) {
                avg[i] = newSamples.reduce((acc, s) => acc + s[i], 0) / 5;
              }
              setStatus('success');
              setMessage('Perfil facial registado!');
              stopCamera(); // Stop camera immediately on success
              setTimeout(() => onSuccess(avg), 1500);
              return newSamples;
            }
            return newSamples;
          });
        }
      }

      scanTimerRef.current = window.requestAnimationFrame(scan);
    };

    // Small delay between scans to improve UX
    const timeout = setTimeout(scan, 200);
    return () => clearTimeout(timeout);
  }, [status, mode, threshold, onSuccess]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center p-6 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md aspect-square bg-gray-900 rounded-[2.5rem] overflow-hidden border-2 border-white/10 shadow-2xl">
        <video 
          ref={videoRef} 
          autoPlay 
          muted 
          playsInline 
          className="w-full h-full object-cover scale-x-[-1]" 
        />
        
        {/* Scanning Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 border-4 border-white/20 rounded-full relative">
            <AnimatePresence>
              {(status === 'scanning' || status === 'success') && (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className={`absolute inset-0 rounded-full border-4 ${status === 'success' ? 'border-green-500 bg-green-500/10' : 'border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.5)]'}`}
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
          <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2">
            {status === 'loading' && <Loader2 size={16} className="animate-spin text-blue-400" />}
            {status === 'success' && <CheckCircle2 size={16} className="text-green-400" />}
            {status === 'failed' && <AlertCircle size={16} className="text-red-400" />}
            <span className="text-xs font-bold text-white uppercase tracking-wider">{message}</span>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {status === 'scanning' && mode === 'register' && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <div 
                key={s}
                className={`w-3 h-3 rounded-full transition-colors ${samples.length >= s ? 'bg-green-500' : 'bg-white/20'}`}
              />
            ))}
          </div>
        )}
      </div>

      <p className="mt-8 text-white/40 text-sm font-medium text-center max-w-xs">
        {mode === 'register' 
          ? 'Mantenha o seu rosto imóvel e num ambiente bem iluminado.' 
          : 'Aponte a câmara para o seu rosto para desbloquear.'}
      </p>
    </motion.div>
  );
};

export default FaceScanner;
