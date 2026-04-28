import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispute } from '../store/DisputeContext';
import { Search, AlertCircle, Clock, CheckCircle, ShieldAlert } from 'lucide-react';
import { cn } from '../lib/utils';
import { TransactionStatus } from '../types';

const StatusIcon = ({ status }: { status: TransactionStatus }) => {
  switch (status) {
    case 'High Risk': return <ShieldAlert className="w-4 h-4 text-danger" />;
    case 'Needs Attention': return <AlertCircle className="w-4 h-4 text-warning" />;
    case 'Under Review': return <Clock className="w-4 h-4 text-info" />;
    case 'Recovered': return <CheckCircle className="w-4 h-4 text-green-500" />;
  }
};

const StatusColor = (status: TransactionStatus) => {
  switch (status) {
    case 'High Risk': return 'bg-danger/10 text-danger border-danger/20';
    case 'Needs Attention': return 'bg-warning/10 text-warning border-warning/20';
    case 'Under Review': return 'bg-info/10 text-info border-info/20';
    case 'Recovered': return 'bg-green-500/10 text-green-600 border-green-500/20';
  }
};

export const TransactionFeed: React.FC = () => {
  const { transactions, activeTransactionId, setActiveTransactionId } = useDispute();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = transactions.filter(t => 
    t.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full flex flex-col bg-white border-r border-border/50 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-xl font-semibold mb-5 text-slate-800 tracking-tight">Active Disputes</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by ID or name..." 
            className="w-full pl-9 pr-4 py-2.5 bg-surface border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow placeholder:text-slate-400"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar">
        <AnimatePresence>
          {filtered.map(tx => (
            <motion.div
              key={tx.id}
              initial={tx.isNew ? { opacity: 0, y: -20, scale: 0.95 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              layout
              onClick={() => setActiveTransactionId(tx.id)}
              className={cn(
                "group relative p-4 rounded-xl cursor-pointer transition-all duration-200 border",
                activeTransactionId === tx.id 
                  ? "bg-primary/5 border-primary/30 shadow-sm" 
                  : "bg-white border-transparent hover:border-border hover:bg-surface"
              )}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-medium text-slate-900">{tx.customerName}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{tx.id}</p>
                </div>
                <span className="font-semibold text-slate-800 tracking-tight">
                  ${tx.amount.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <div className={cn("flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium", StatusColor(tx.status))}>
                  <StatusIcon status={tx.status} />
                  {tx.status}
                </div>
              </div>
              
              {/* Hover Summary Tooltip */}
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 w-72 p-4 bg-slate-900 text-white rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-200 z-50 transform translate-x-2 group-hover:translate-x-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                  <p className="text-xs font-semibold text-primary/90 uppercase tracking-wider">Ray AI Summary</p>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{tx.summary}</p>
                <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-slate-900 transform rotate-45"></div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
