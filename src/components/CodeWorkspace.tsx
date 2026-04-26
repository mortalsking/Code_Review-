import { useState } from 'react';
import { Play, Sparkles, ShieldAlert, CheckCircle2, Lightbulb } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ReviewItem } from '../types';

interface Props {
  onReviewsUpdate: (reviews: ReviewItem[]) => void;
}

const CodeWorkspace = ({ onReviewsUpdate }: Props) => {
  const [code, setCode] = useState('// Paste your code here for review...');
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeCode = async () => {
    if (!code.trim()) return;
    
    setIsAnalyzing(true);
    setReviews([]);
    onReviewsUpdate([]); // Clear global state too
    
    const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
    const PROMPT = `Act as an expert code reviewer. Analyze the following code and return a JSON array of review items.
Each item must have:
- "id": a unique string
- "type": "issue", "suggestion", or "praise"
- "title": A short title
- "description": A concise explanation (max 2 sentences)

Code:
${code}

Return ONLY the valid JSON array. No other text.`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [{ role: 'user', content: PROMPT }],
          temperature: 0.2
        })
      });

      if (!response.ok) throw new Error('API request failed');
      
      const data = await response.json();
      const content = data.choices[0]?.message?.content || '[]';
      
      const jsonStr = content.replace(/```json|```/g, '').trim();
      const aiReviews = JSON.parse(jsonStr);
      
      setReviews(aiReviews);
      onReviewsUpdate(aiReviews); // Update global state
    } catch (error) {
      console.error('Review Error:', error);
      const errorReview: ReviewItem[] = [{
        id: 'error',
        type: 'issue',
        title: 'Analysis Failed',
        description: 'Failed to connect to the AI engine. Please check your API key.'
      }];
      setReviews(errorReview);
      onReviewsUpdate(errorReview);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const isPython = (code.includes('def ') || code.includes('import ') || code.includes('print(') || code.includes('input(')) && !code.includes('function') && !code.includes('const');
  const isCPP = code.includes('#include') || code.includes('std::') || code.includes('int main()');

  return (
    <div className="main-layout">
      <div className="workspace-container">
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <span className="text-sm font-medium text-slate-400 cursor-pointer" onClick={() => { setCode(''); setReviews([]); onReviewsUpdate([]); }}>Clear Editor</span>
            <span className="text-sm font-medium text-slate-600">
              {isCPP ? 'main.cpp' : isPython ? 'script.py' : 'index.js'}
            </span>
          </div>
          <button 
            onClick={analyzeCode}
            disabled={isAnalyzing}
            className="btn-primary flex items-center gap-2"
          >
            {isAnalyzing ? (
              <Sparkles className="animate-spin" size={18} />
            ) : (
              <Play size={18} />
            )}
            {isAnalyzing ? 'Analyzing...' : 'Run AI Review'}
          </button>
        </div>
        
        <textarea
          className="code-editor w-full h-full"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
        />
      </div>

      <div className="glass-panel p-6 flex flex-col gap-4 overflow-y-auto">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="text-cyan-400" size={20} />
          <h2 className="text-lg font-bold">AI Insights</h2>
        </div>

        <AnimatePresence>
          {reviews.length === 0 && !isAnalyzing && (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
              <Terminal size={48} className="opacity-20" />
              <p className="text-center text-sm">Enter code and click "Run AI Review" to begin analysis.</p>
            </div>
          )}

          {isAnalyzing && (
            <div className="flex flex-col gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 bg-white/5 rounded-lg animate-pulse" />
              ))}
            </div>
          )}

          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`review-card ${review.type}`}
            >
              <div className="flex items-center gap-2 mb-1">
                {review.type === 'issue' && <ShieldAlert size={16} className="text-red-400" />}
                {review.type === 'suggestion' && <Lightbulb size={16} className="text-yellow-400" />}
                {review.type === 'praise' && <CheckCircle2 size={16} className="text-green-400" />}
                <span className={`text-sm font-bold uppercase tracking-wider ${
                  review.type === 'issue' ? 'text-red-400' : 
                  review.type === 'suggestion' ? 'text-yellow-400' : 'text-green-400'
                }`}>
                  {review.type}
                </span>
              </div>
              <h3 className="font-semibold text-slate-200 mb-1">{review.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{review.description}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Terminal = ({ size, className }: { size: number, className: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <polyline points="4 17 10 11 4 5"></polyline>
    <line x1="12" y1="19" x2="20" y2="19"></line>
  </svg>
);

export default CodeWorkspace;
