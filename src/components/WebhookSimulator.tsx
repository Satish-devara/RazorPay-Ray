import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispute } from '../store/DisputeContext';
import { BellRing, X } from 'lucide-react';
import { Transaction } from '../types';

const generateMockWebhook = (): Transaction => {
  const id = `tx_${Math.floor(1000 + Math.random() * 9000)}`;
  return {
    id,
    customerName: ['Alex Mercer', 'Jordan Lee', 'Taylor Swift', 'Chris Evans'][Math.floor(Math.random() * 4)],
    amount: parseFloat((Math.random() * 500 + 50).toFixed(2)),
    currency: 'USD',
    date: new Date().toISOString(),
    status: 'High Risk',
    winProbability: Math.floor(Math.random() * 30 + 70),
    summary: 'Real-time AI flag: Suspicious velocity from unverified device.',
    aiNarrativeSteps: [
      'Scanning incoming payload...',
      'Velocity check failed (3 tx / min)',
      'Flagging for manual review'
    ],
    evidence: [
      { id: `e_${id}_1`, type: 'DEVICE_FINGERPRINT', title: 'New Device', certainty: 100, description: 'Device never seen before on this account.' }
    ],
    isNew: true
  };
};

export const WebhookSimulator: React.FC = () => {
  const { addWebhookTransaction } = useDispute();
  const [toast, setToast] = useState<Transaction | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const scheduleNext = () => {
      const delay = Math.random() * 20000 + 20000; // Between 20s and 40s
      timeoutRef.current = setTimeout(() => {
        const newTx = generateMockWebhook();
        addWebhookTransaction(newTx);
        setToast(newTx);
        
        setTimeout(() => setToast(null), 6000);
        
        scheduleNext();
      }, delay);
    };

    scheduleNext();
    
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [addWebhookTransaction]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white p-4 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-start gap-4 max-w-sm border border-slate-700"
        >
          <div className="bg-primary/20 p-2.5 rounded-full text-primary mt-0.5">
            <BellRing className="w-5 h-5 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <h4 className="font-semibold text-sm tracking-wide">Live Intercept</h4>
            </div>
            <p className="text-xs text-slate-300 mb-3 font-mono">ID: {toast.id} • ${toast.amount.toFixed(2)}</p>
            <p className="text-xs text-slate-300 bg-slate-800 p-2.5 rounded border border-slate-700 leading-relaxed">{toast.summary}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-slate-400 hover:text-white transition-colors p-1">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
