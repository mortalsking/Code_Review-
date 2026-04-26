import { TrendingUp, BookOpen, Target, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ReviewItem } from '../types';

interface Props {
  reviews: ReviewItem[];
}

const GrowthHub = ({ reviews }: Props) => {
  const issues = reviews.filter(r => r.type === 'issue').length;
  const suggestions = reviews.filter(r => r.type === 'suggestion').length;
  const praises = reviews.filter(r => r.type === 'praise').length;

  // Dynamic progress calculation
  const codeHealth = Math.max(0, 100 - (issues * 15));
  const standards = Math.min(100, (praises * 20) + (suggestions * 5));
  const bestPractices = Math.min(100, (praises * 25));

  const milestones = [
    { 
      title: 'Code Health', 
      status: issues > 0 ? 'Action Required' : reviews.length > 0 ? 'Optimal' : 'Pending', 
      progress: reviews.length > 0 ? codeHealth : 0, 
      icon: <Target size={18} />,
      color: issues > 0 ? 'text-red-400' : 'text-green-400'
    },
    { 
      title: 'Modern Standards', 
      status: suggestions > 0 ? 'Refining' : reviews.length > 0 ? 'Mastered' : 'Pending', 
      progress: reviews.length > 0 ? standards : 0, 
      icon: <TrendingUp size={18} />,
      color: 'text-cyan-400'
    },
    { 
      title: 'Best Practices', 
      status: praises > 0 ? 'Applied' : 'Planning', 
      progress: reviews.length > 0 ? bestPractices : 0, 
      icon: <BookOpen size={18} />,
      color: 'text-purple-400'
    },
  ];

  return (
    <div className="p-8 border-t border-slate-800 bg-slate-900/50">
      <div className="flex items-center gap-3 mb-8">
        <Award className="text-purple-400" size={28} />
        <div>
          <h2 className="text-2xl font-bold">Path to Mastery</h2>
          <p className="text-slate-400 text-sm">Real-time skill assessment based on your current code quality.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-panel p-6 hover:border-purple-500/30 transition-all duration-500"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 bg-white/5 rounded-lg ${milestone.color}`}>
                {milestone.icon}
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                milestone.status === 'Optimal' || milestone.status === 'Mastered' ? 'bg-green-500/20 text-green-400' : 
                milestone.status === 'Action Required' ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-500'
              }`}>
                {milestone.status}
              </span>
            </div>
            <h3 className="font-bold text-slate-200 mb-2">{milestone.title}</h3>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${milestone.progress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className={`h-full bg-gradient-to-r from-cyan-400 to-purple-500`}
              />
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-[10px] text-slate-500 font-medium">SKILL SCORE</span>
              <span className="text-[10px] text-slate-200 font-bold">{milestone.progress}%</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GrowthHub;
