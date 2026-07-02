import React, { useState } from 'react';
import { Shield, ScanEye, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import FaceScanner from '../components/FaceScanner';
import { faceService } from '../services/faceService';

const Profile: React.FC = () => {
  const [showScanner, setShowScanner] = useState(false);
  const [hasFaceSaved, setHasFaceSaved] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  React.useEffect(() => {
    faceService.getSavedFace().then(face => setHasFaceSaved(!!face));
  }, []);

  const handleRegisterSuccess = async (descriptor?: Float32Array) => {
    if (descriptor) {
      await faceService.saveFace('Usuario', descriptor);
      setHasFaceSaved(true);
      setShowScanner(false);
      setNotification('Biometria facial registada com sucesso!');
      setTimeout(() => setNotification(null), 3000);
    }
  };

  const handleDeleteBio = async () => {
    if (confirm('Deseja remover o seu registo biométrico?')) {
      const db = await (faceService as any).db;
      await db.delete('face_descriptors', 'user_biometric_profile');
      setHasFaceSaved(false);
      setNotification('Registo biométrico removido.');
      setTimeout(() => setNotification(null), 3000);
    }
  };

  return (
    <div className="space-y-8">
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl z-50"
          >
            <CheckCircle2 size={18} className="text-green-400" />
            <span className="font-bold text-sm tracking-tight">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <section>
        <h2 className="text-2xl font-black mb-6 uppercase tracking-tight">Segurança Biométrica</h2>
        
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8">
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 text-black mb-4">
                  <div className="bg-black text-white p-2 rounded-xl">
                    <Shield size={24} />
                  </div>
                  <h3 className="text-xl font-bold">Face Unlock (Offline)</h3>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed max-w-lg">
                  Utilize o reconhecimento facial para aceder à sua conta de forma rápida e segura. 
                  Os seus dados biométricos são processados e armazenados localmente no seu dispositivo. 
                  <span className="font-bold text-black border-b border-black ml-1">Nunca enviamos fotos para o servidor.</span>
                </p>
              </div>

              <div className={`p-6 rounded-3xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${hasFaceSaved ? 'bg-green-50 border-green-100' : 'bg-gray-50 border-dashed border-gray-200'}`}>
                {hasFaceSaved ? (
                  <>
                    <div className="bg-green-500 text-white p-3 rounded-full">
                      <CheckCircle2 size={32} />
                    </div>
                    <span className="text-[10px] font-black uppercase text-green-600 tracking-widest mt-2">Ativado</span>
                  </>
                ) : (
                  <>
                    <div className="bg-gray-200 text-gray-400 p-3 rounded-full">
                      <ScanEye size={32} />
                    </div>
                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest mt-2">Inativo</span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <button 
                onClick={() => setShowScanner(true)}
                className="flex-1 bg-black text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-gray-900 transition-all shadow-lg shadow-black/10"
              >
                <ScanEye size={20} />
                {hasFaceSaved ? 'Recalibrar Rosto' : 'Registar Rosto'}
              </button>
              
              {hasFaceSaved && (
                <button 
                  onClick={handleDeleteBio}
                  className="px-6 py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
          </div>
          
          <div className="px-8 py-4 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-blue-500"></div>
             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest italic">
               Tecnologia: face-api.js (TinyFaceDetector) • Armazenamento: IndexedDB
             </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100">
           <h4 className="font-bold mb-4 flex items-center gap-2">
             <AlertCircle size={18} className="text-amber-500" />
             Recomendações
           </h4>
           <ul className="space-y-3 text-sm text-gray-500">
             <li className="flex gap-2">
               <span className="text-black font-bold">1.</span>
               Ambiente com boa iluminação frontal.
             </li>
             <li className="flex gap-2">
               <span className="text-black font-bold">2.</span>
               Evite acessórios que cubram o rosto (óculos escuros, máscara).
             </li>
             <li className="flex gap-2">
               <span className="text-black font-bold">3.</span>
               Mantenha o dispositivo ao nível dos olhos.
             </li>
           </ul>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 flex flex-col justify-center">
           <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Sensibilidade do Sensor</span>
                <span className="font-bold">0.6</span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="w-[60%] h-full bg-black"></div>
              </div>
              <p className="text-[10px] text-gray-400 italic">Equilíbrio ideal entre segurança e velocidade.</p>
           </div>
        </div>
      </section>

      <AnimatePresence>
        {showScanner && (
          <FaceScanner 
            mode="register" 
            onSuccess={handleRegisterSuccess} 
            onClose={() => setShowScanner(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
