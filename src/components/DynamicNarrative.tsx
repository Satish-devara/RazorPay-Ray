import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface DynamicNarrativeProps {
  steps: string[];
}

export const DynamicNarrative: React.FC<DynamicNarrativeProps> = ({ steps }) => {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);

  useEffect(() => {
    setVisibleSteps(0);
    const interval = setInterval(() => {
      setVisibleSteps(prev => {
        if (prev < steps.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 1500);
    
    return () => clearInterval(interval);
  }, [steps]);

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {steps.map((step, index) => {
          if (index > visibleSteps) return null;
          
          const isComplete = index < visibleSteps;
          const isActive = index === visibleSteps;

          return (
            <motion.div
              key={`${step}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-surface transition-colors"
            >
              <div className="mt-0.5 relative flex-shrink-0">
                {isComplete ? (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                ) : (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                )}
                {index !== steps.length - 1 && (
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[2px] h-6 bg-border" />
                )}
              </div>
              <p className={cn(
                "text-sm font-medium leading-relaxed transition-colors duration-300",
                isComplete ? "text-slate-600" : "text-slate-900",
                isActive && "animate-pulse"
              )}>
                {step}
              </p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
