import React from 'react';
import { EvidenceMarker } from '../types';
import { MapPin, Package, MessageSquare, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const EvidenceIcon = ({ type }: { type: EvidenceMarker['type'] }) => {
  switch (type) {
    case 'IP_MATCH': return <MapPin className="w-5 h-5" />;
    case 'PROOF_OF_DELIVERY': return <Package className="w-5 h-5" />;
    case 'CHAT_HISTORY': return <MessageSquare className="w-5 h-5" />;
    case 'DEVICE_FINGERPRINT': return <Smartphone className="w-5 h-5" />;
  }
};

export const EvidenceMap: React.FC<{ evidence: EvidenceMarker[] }> = ({ evidence }) => {
  return (
    <div className="relative pt-4">
      {/* Vertical line */}
      <div className="absolute left-[27px] top-8 bottom-0 w-0.5 bg-slate-200"></div>
      
      <div className="space-y-8">
        {evidence.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.3 }}
            className="relative flex items-start gap-6"
          >
            <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-white border-4 border-surface shadow-sm text-primary">
              <EvidenceIcon type={item.type} />
            </div>
            
            <div className="flex-1 bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary transform origin-left scale-y-0 group-hover:scale-y-100 transition-transform duration-300"></div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-semibold text-slate-800">{item.title}</h4>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold tracking-wide",
                  item.certainty >= 95 ? "bg-green-100 text-green-700" :
                  item.certainty >= 80 ? "bg-blue-100 text-blue-700" :
                  "bg-orange-100 text-orange-700"
                )}>
                  {item.certainty}% Match
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
