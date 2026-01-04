
import React, { useState } from 'react';
import { analyzeEssay } from '../services/geminiService';
import { FeedbackResult } from '../types';

const EssayReview: React.FC = () => {
  const [essay, setEssay] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackResult | null>(null);

  const handleReview = async () => {
    if (!essay || !prompt) return;
    setLoading(true);
    setFeedback(null);
    try {
      const result = await analyzeEssay(essay, prompt);
      setFeedback(result);
    } catch (e) {
      alert("Error analyzing essay. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">AI Essay Analyzer</h1>
        <p className="text-gray-600">Get instant, world-class feedback on your college application essays.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 mb-12">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Essay Prompt</label>
            <input 
              type="text" 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Some students have a background, identity, interest, or talent..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Your Essay Content</label>
            <textarea 
              rows={12}
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Paste your essay here..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <button
            onClick={handleReview}
            disabled={loading || !essay || !prompt}
            className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all ${
              loading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-100'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Narratives...
              </span>
            ) : 'Analyze My Essay'}
          </button>
        </div>
      </div>

      {feedback && (
        <div className="bg-white rounded-3xl shadow-xl p-8 border-l-8 border-indigo-600 animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Analysis Feedback</h2>
            <div className="flex flex-col items-center">
              <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Score</span>
              <span className="text-4xl font-black text-indigo-600">{feedback.score}/10</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-green-50 p-6 rounded-2xl">
              <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"></path></svg>
                Key Strengths
              </h3>
              <ul className="space-y-2">
                {feedback.strengths.map((s, i) => (
                  <li key={i} className="text-green-700 text-sm flex gap-2"><span>•</span> {s}</li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-50 p-6 rounded-2xl">
              <h3 className="font-bold text-orange-800 mb-4 flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"></path></svg>
                Growth Opportunities
              </h3>
              <ul className="space-y-2">
                {feedback.improvements.map((s, i) => (
                  <li key={i} className="text-orange-700 text-sm flex gap-2"><span>•</span> {s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="font-bold text-gray-900 mb-4">Detailed Admissions Review</h3>
            <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{feedback.detailedAnalysis}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default EssayReview;
