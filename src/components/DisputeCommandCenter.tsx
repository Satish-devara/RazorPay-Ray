import React, { useEffect, useState } from 'react';
import { useDispute } from '../store/DisputeContext';
import { RadialProgress } from './RadialProgress';
import { DynamicNarrative } from './DynamicNarrative';
import { AutoResponse } from './AutoResponse';
import { EvidenceMap } from './EvidenceMap';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Shield, FileText, Activity, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const DisputeCommandCenter: React.FC = () => {
  const { transactions, activeTransactionId, resolveTransaction } = useDispute();
  const activeTx = transactions.find(t => t.id === activeTransactionId);

  const [isResolving, setIsResolving] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(k => k + 1);
  }, [activeTransactionId]);

  if (!activeTx) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-surface">
        <Shield className="w-16 h-16 mb-4 opacity-20" />
        <p className="text-lg font-medium">Select a transaction to view Ray AI Analysis</p>
      </div>
    );
  }

  const handleResolve = () => {
    setIsResolving(true);
    setTimeout(() => {
      resolveTransaction(activeTx.id);
      setIsResolving(false);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#528FF0', '#3b82f6', '#10b981', '#f97316']
      });
    }, 800);
  };

  const isResolved = activeTx.status === 'Recovered';

  return (
    <div className="flex-1 flex flex-col bg-surface overflow-hidden relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMCwwLDAsMC4wNSkiLz48L3N2Zz4=')] opacity-50 pointer-events-none"></div>

      {/* Header */}
      <div className="bg-white border-b border-border p-6 px-10 flex justify-between items-center z-10 shadow-sm relative">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dispute <span className="text-slate-400 font-normal">#{activeTx.id}</span></h1>
            {isResolved && (
              <span className="px-2.5 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-widest flex items-center gap-1 shadow-sm">
                <Check className="w-3 h-3" /> Recovered
              </span>
            )}
          </div>
          <p className="text-slate-500 font-medium text-sm">
            Customer: <span className="text-slate-800">{activeTx.customerName}</span> <span className="mx-2 opacity-30">•</span> Amount: <span className="text-slate-800 font-semibold">${activeTx.amount.toFixed(2)} {activeTx.currency}</span>
          </p>
        </div>
        
        <div className="flex gap-4">
          <button 
            disabled={isResolved || isResolving}
            onClick={handleResolve}
            className={`relative overflow-hidden group flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-white transition-all duration-300 shadow-lg ${
              isResolved ? 'bg-green-500 cursor-default shadow-green-500/20' : 'bg-primary hover:bg-blue-600 hover:-translate-y-0.5 shadow-primary/30 hover:shadow-primary/40'
            }`}
          >
            {isResolving ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                <Activity className="w-5 h-5" />
              </motion.div>
            ) : isResolved ? (
              <Check className="w-5 h-5" />
            ) : (
              <Shield className="w-5 h-5" />
            )}
            {isResolving ? 'Resolving...' : isResolved ? 'Recovered Successfully' : 'Resolve with Ray AI'}
            
            {!isResolved && !isResolving && (
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
            )}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 flex gap-8 custom-scrollbar z-10 relative">
        {/* Left Column - Ray AI Analysis */}
        <div className="flex-[3] space-y-8 max-w-4xl">
          <section className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            
            <div className="flex items-start justify-between mb-8 relative z-10">
              <div>
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 tracking-tight">
                  <Activity className="w-6 h-6 text-primary" />
                  Ray AI Diagnostic
                </h3>
                <p className="text-sm text-slate-500 mt-1.5 font-medium">Real-time analysis engine running...</p>
              </div>
              <div className="-mt-4">
                <RadialProgress score={activeTx.winProbability} />
              </div>
            </div>

            <div className="mb-8 relative z-10">
              <div className="bg-orange-50 border border-orange-200 text-orange-800 p-4 rounded-xl flex gap-3 shadow-inner">
                <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5 text-orange-600" />
                <p className="text-sm font-medium leading-relaxed">{activeTx.summary}</p>
              </div>
            </div>

            <div className="relative z-10">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5">Live Reasoning Sequence</h4>
              <AnimatePresence mode="wait">
                <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <DynamicNarrative steps={activeTx.aiNarrativeSteps} />
                </motion.div>
              </AnimatePresence>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div key={key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ delay: 0.2 }}>
                <AutoResponse transactionId={activeTx.id} />
              </motion.div>
            </AnimatePresence>
          </section>
        </div>

        {/* Right Column - Evidence Map */}
        <div className="flex-[2] min-w-[320px]">
          <section className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm h-full">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2 tracking-tight">
              <FileText className="w-6 h-6 text-primary" />
              Evidence Map
            </h3>
            <p className="text-sm text-slate-500 mb-8 pb-6 border-b border-slate-100 font-medium leading-relaxed">
              Data points correlated across 14 internal systems and partner APIs.
            </p>
            
            <AnimatePresence mode="wait">
              <motion.div key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EvidenceMap evidence={activeTx.evidence} />
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </div>
    </div>
  );
};
