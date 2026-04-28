import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AutoResponseProps {
  transactionId: string;
}

const getTemplate = (id: string) => `Dear Bank Representative,\n\nWe are formally challenging the chargeback for transaction ${id}. Our AI systems, Ray Dispute Shield, have analyzed the transaction data and found substantial evidence supporting the validity of this charge.\n\nAttached is the comprehensive evidence map including IP verification and proof of delivery.\n\nSincerely,\nRazorpay Dispute Operations`;

export const AutoResponse: React.FC<AutoResponseProps> = ({ transactionId }) => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = getTemplate(transactionId);

  useEffect(() => {
    setDisplayedText('');
    let currentIndex = 0;
    
    // Typewriter effect
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 15); // ms per character

    return () => clearInterval(interval);
  }, [transactionId, fullText]);

  return (
    <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 shadow-inner mt-6">
      <div className="flex items-center justify-between mb-4 border-b border-slate-200 pb-3">
        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Ray AI Response Draft
        </h4>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-300"></div>
        </div>
      </div>
      <div className="font-mono text-[13px] text-slate-700 whitespace-pre-wrap min-h-[160px] leading-relaxed">
        {displayedText}
        <motion.span 
          animate={{ opacity: [1, 0] }} 
          transition={{ duration: 0.8, repeat: Infinity }}
          className="inline-block w-2 h-4 bg-primary ml-1 align-middle"
        />
      </div>
    </div>
  );
};
