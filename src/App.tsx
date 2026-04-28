import React from 'react';
import { TransactionFeed } from './components/TransactionFeed';
import { DisputeCommandCenter } from './components/DisputeCommandCenter';
import { WebhookSimulator } from './components/WebhookSimulator';
import { Shield } from 'lucide-react';

function App() {
  return (
    <div className="h-screen w-screen flex flex-col bg-surface overflow-hidden font-sans">
      {/* Top Navigation */}
      <nav className="h-16 bg-slate-900 text-white flex items-center px-6 justify-between flex-shrink-0 z-20 border-b border-slate-800 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">RazorPay <span className="text-primary font-medium">Ray</span></span>
          <span className="ml-4 px-2.5 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-full border border-slate-700 tracking-wide uppercase">Dispute Shield</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1.5 rounded-full border border-slate-700/50">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)] animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest">Live Engine</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden flex-shrink-0">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" alt="User Avatar" />
          </div>
        </div>
      </nav>

      {/* Main Content Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Transaction Feed */}
        <div className="w-[400px] flex-shrink-0 relative z-10 shadow-lg h-full flex flex-col">
          <TransactionFeed />
        </div>

        {/* Right Content - Dispute Command Center */}
        <div className="flex-1 flex flex-col min-w-0 bg-surface h-full">
          <DisputeCommandCenter />
        </div>
      </main>

      {/* Webhook Toast Simulator */}
      <WebhookSimulator />
    </div>
  );
}

export default App;
