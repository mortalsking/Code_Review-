import { Terminal, Cpu, Zap } from 'lucide-react';

const ReviewHeader = () => {
  return (
    <header className="w-full h-16 glass-panel flex items-center justify-between px-8 border-t-0 border-x-0 rounded-none mb-8">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center neon-glow">
          <Terminal className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold gradient-text tracking-tight">CodePulse AI</h1>
      </div>
      
      <div className="flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2 text-slate-400">
          <Cpu size={16} className="text-cyan-400 animate-pulse-subtle" />
          <span>Core Engine: v2.4</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <Zap size={16} className="text-yellow-400" />
          <span>Analysis: Active</span>
        </div>
      </div>
    </header>
  );
};

export default ReviewHeader;
