import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Brain, AlertTriangle, TrendingUp, ShieldCheck, X, RefreshCw, Activity, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface AdminAIInsightsProps {
  context: 'dashboard' | 'users' | 'subscriptions' | 'audit' | 'devices' | 'plans' | 'tracking';
  data: any;
}

export default function AdminAIInsights({ context, data }: AdminAIInsightsProps) {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen && !insight && !isLoading) {
      generateInsight();
    }
  }, [isOpen]);

  const generateInsight = async () => {
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      let prompt = "";
      if (context === 'dashboard') {
        prompt = `Analise os seguintes dados do painel admin de um sistema de rastreamento veicular e forneça 3 insights estratégicos curtos (máximo 2 frases cada). Dados: ${JSON.stringify(data)}. Foque em anomalias, saúde do sistema e tendências de uso.`;
      } else if (context === 'users') {
        prompt = `Analise a seguinte lista de usuários e forneça uma avaliação de risco e sugestões de ativação. Identifique padrões suspeitos ou usuários que precisam de atenção imediata. Dados: ${JSON.stringify(data)}.`;
      } else if (context === 'subscriptions') {
        prompt = `Analise estes dados de assinaturas. Identifique risco de churn (cancelamento), oportunidades de upsell e projeção de receita. Dados: ${JSON.stringify(data)}.`;
      } else if (context === 'audit') {
        prompt = `Analise estes logs de auditoria. Identifique atividades suspeitas, possíveis falhas de segurança ou violações de política. Dados: ${JSON.stringify(data)}.`;
      } else if (context === 'devices') {
        prompt = `Analise o status destes dispositivos de rastreamento (GPS). Identifique quais precisam de manutenção, quais estão offline há muito tempo e preveja falhas. Dados: ${JSON.stringify(data)}.`;
      } else if (context === 'plans') {
        prompt = `Analise os planos atuais e suas funcionalidades. Sugira otimizações de preço ou novas funcionalidades baseadas nas tendências de mercado de SaaS de rastreamento. Dados: ${JSON.stringify(data)}.`;
      } else if (context === 'tracking') {
        prompt = `Analise a atividade global da frota no mapa. Identifique zonas de risco, eficiência de rotas (baseado em velocidades/movimento) e comportamento geral. Dados: ${JSON.stringify(data)}.`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt + " Responda sempre em português de Angola/Portugal, de forma profissional e direta.",
        config: {
          systemInstruction: "Você é um analista de nível sênior. Seus insights devem ser baseados em dados reais, apontando problemas e sugerindo soluções.",
        }
      });

      setInsight(response.text || "Não foi possível gerar insights no momento.");
    } catch (error) {
      console.error("AI Error:", error);
      setInsight("Erro ao contactar o assistente de IA. Verifique sua conexão.");
    } finally {
      setIsLoading(false);
    }
  };

  const getIcon = () => {
    if (context === 'dashboard') return <Sparkles size={20} className="text-blue-500" />;
    if (context === 'users') return <ShieldCheck size={20} className="text-purple-500" />;
    if (context === 'audit') return <ShieldCheck size={20} className="text-red-500" />;
    if (context === 'devices') return <Activity size={20} className="text-orange-500" />;
    if (context === 'plans') return <Brain size={20} className="text-indigo-500" />;
    if (context === 'tracking') return <MapPin size={20} className="text-emerald-500" />;
    return <TrendingUp size={20} className="text-green-500" />;
  };

  const getTitle = () => {
    if (context === 'dashboard') return "Insights Estratégicos (IA)";
    if (context === 'users') return "Análise de Risco e Ativação (IA)";
    if (context === 'subscriptions') return "Previsões Billing (IA)";
    if (context === 'audit') return "Segurança e Auditoria (IA)";
    if (context === 'devices') return "Saúde dos Dispositivos (IA)";
    if (context === 'plans') return "Otimização de Planos (IA)";
    if (context === 'tracking') return "Monitoramento Operacional (IA)";
    return "Insights de IA";
  };

  return (
    <div className="relative z-40">
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-all"
      >
        <Brain size={18} />
        <span>Insights de IA</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <div className="flex items-center gap-3">
                  {getIcon()}
                  <h3 className="font-bold text-lg">{getTitle()}</h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 min-h-[300px] flex flex-col">
                {isLoading ? (
                  <div className="flex-1 flex flex-col items-center justify-center gap-4 py-12">
                     <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                     <p className="text-sm font-medium text-gray-500 animate-pulse font-sans">
                        O analista Gemini está processando seus dados...
                     </p>
                  </div>
                ) : (
                  <div className="flex-1">
                    <div className="prose prose-sm max-w-none text-gray-600 font-sans leading-relaxed whitespace-pre-wrap">
                      {insight}
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                    <AlertTriangle size={12} className="text-yellow-500" />
                    As sugestões da IA devem ser validadas
                  </div>
                  <button
                    onClick={generateInsight}
                    disabled={isLoading}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-2 text-xs font-bold"
                  >
                    <RefreshCw size={14} className={cn(isLoading && "animate-spin")} />
                    Atualizar Análise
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
