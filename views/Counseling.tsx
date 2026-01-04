
import React, { useState } from 'react';
import { researchUniversity, generateQuote } from '../services/geminiService';
import { QuoteResult } from '../types';

const Counseling: React.FC = () => {
  // Research Agent State
  const [query, setQuery] = useState('');
  const [researchLoading, setResearchLoading] = useState(false);
  const [researchResult, setResearchResult] = useState<{ text: string, sources: any[] } | null>(null);

  // Quote Form State
  const [formData, setFormData] = useState({ grade: '11th Grade', targetSchools: '', needs: '' });
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<QuoteResult | null>(null);

  const steps = [
    { title: 'Freshman Year', desc: 'Exploration & Course Rigor. Begin building a meaningful extracurricular profile.' },
    { title: 'Sophomore Year', desc: 'Standardized Test Prep (PSAT). Deepening involvement in clubs and leadership.' },
    { title: 'Junior Year', desc: 'SAT/ACT Testing. Identifying potential colleges and visiting campuses.' },
    { title: 'Senior Year', desc: 'Application execution. Crafting the perfect essay and securing recommendations.' },
  ];

  const handleResearch = async () => {
    if (!query.trim()) return;
    setResearchLoading(true);
    try {
      const data = await researchUniversity(query);
      setResearchResult(data);
    } catch (e) {
      console.error(e);
      alert("Research agent failed to connect.");
    } finally {
      setResearchLoading(false);
    }
  };

  const handleGetQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);
    try {
      const result = await generateQuote(formData);
      setQuoteResult(result);
    } catch (e) {
      console.error(e);
      alert("Failed to generate quote. Please try again.");
    } finally {
      setQuoteLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Premium College Counseling</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          From Ivy League strategy to state school applications, VReal Services provides the roadmap to your future.
        </p>
      </div>

      {/* GET A QUOTE SECTION */}
      <section className="mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Get a Tailored Quote</h2>
            <p className="text-gray-600 mb-8">Tell us about your goals and receive a personalized counseling package recommendation instantly.</p>
            
            <form onSubmit={handleGetQuote} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student's Current Grade</label>
                <select 
                  value={formData.grade}
                  onChange={(e) => setFormData({...formData, grade: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option>9th Grade</option>
                  <option>10th Grade</option>
                  <option>11th Grade</option>
                  <option>12th Grade</option>
                  <option>Transfer Student</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Target Universities</label>
                <input 
                  type="text"
                  placeholder="e.g. Ivy League, Top 20 Public, Liberal Arts"
                  value={formData.targetSchools}
                  onChange={(e) => setFormData({...formData, targetSchools: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Specific Needs & Interests</label>
                <textarea 
                  placeholder="e.g. STEM major, scholarship help, essay editing for Common App"
                  rows={3}
                  value={formData.needs}
                  onChange={(e) => setFormData({...formData, needs: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <button 
                type="submit"
                disabled={quoteLoading}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
              >
                {quoteLoading ? 'Calculating Your Package...' : 'Generate My Quote'}
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-center h-full min-h-[400px]">
            {quoteResult ? (
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 rounded-3xl border border-indigo-100 animate-fade-in relative">
                <div className="absolute top-4 right-6 text-xs font-black text-indigo-300 uppercase tracking-tighter">VReal Services Confidential</div>
                <h3 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-2">Recommended Package</h3>
                <h2 className="text-3xl font-black text-gray-900 mb-4">{quoteResult.packageName}</h2>
                <div className="text-4xl font-bold text-indigo-700 mb-6">{quoteResult.estimatedPrice}</div>
                
                <div className="space-y-3 mb-8">
                  <h4 className="font-bold text-gray-800 text-sm border-b border-indigo-200 pb-2 mb-4">Included Services</h4>
                  {quoteResult.includedServices.map((service, i) => (
                    <div key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                      <span className="text-indigo-500 font-bold">•</span>
                      <span>{service}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm border border-indigo-100">
                  <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Strategic Rationale</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{quoteResult.strategicRationale}</p>
                </div>

                <button className="mt-8 w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all">
                  Book This Package
                </button>
              </div>
            ) : (
              <div className="text-center p-12 bg-gray-100/50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Your Quote Awaits</h3>
                <p className="text-gray-500 max-w-xs">Fill out the form to see our AI-tailored recommendation for your academic journey.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* AGENTIC RESEARCH SECTION */}
      <section className="mb-20">
        <div className="bg-indigo-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-bold mb-4">Admissions Research Agent</h2>
              <p className="text-indigo-200 mb-6">
                Our agent uses real-time Google Search to find current application deadlines, SAT/ACT requirements, and university-specific policies.
              </p>
              <div className="space-y-4">
                <input 
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. When is the EA deadline for MIT?"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-indigo-400 outline-none text-white placeholder-white/50"
                />
                <button 
                  onClick={handleResearch}
                  disabled={researchLoading || !query.trim()}
                  className="w-full py-3 bg-white text-indigo-900 rounded-xl font-bold hover:bg-indigo-50 transition-all disabled:opacity-50"
                >
                  {researchLoading ? 'Searching Web...' : 'Run Research Agent'}
                </button>
              </div>
            </div>
            
            <div className="lg:w-2/3 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 min-h-[300px]">
              {researchResult ? (
                <div className="animate-fade-in">
                  <h3 className="font-bold text-xl mb-4 text-indigo-300">Agent Report</h3>
                  <p className="text-gray-100 whitespace-pre-wrap mb-6 leading-relaxed">
                    {researchResult.text}
                  </p>
                  {researchResult.sources.length > 0 && (
                    <div className="border-t border-white/10 pt-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-3">Verified Sources</h4>
                      <div className="flex flex-wrap gap-2">
                        {researchResult.sources.map((chunk: any, i: number) => (
                          chunk.web && (
                            <a 
                              key={i} 
                              href={chunk.web.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-all flex items-center gap-1"
                            >
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                              {chunk.web.title || 'Source'}
                            </a>
                          )
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-indigo-300/50">
                  <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <p>Ask a question to activate the agent...</p>
                </div>
              )}
            </div>
          </div>
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div>
          <h2 className="text-2xl font-bold mb-6">Our Methodology</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div>
                <h4 className="font-bold">Holistic Profile Building</h4>
                <p className="text-gray-600">We help students find unique hooks that make them stand out in a sea of high test scores.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div>
                <h4 className="font-bold">Balanced College Lists</h4>
                <p className="text-gray-600">A data-driven approach to choosing Reach, Match, and Safety schools.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div>
                <h4 className="font-bold">Interview Prep</h4>
                <p className="text-gray-600">Mock interviews with former admissions officers to build confidence and poise.</p>
              </div>
            </div>
          </div>
        </div>
        <div>
           <img src="https://picsum.photos/seed/counseling/600/400" alt="Counseling Session" className="rounded-2xl shadow-xl" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mb-12">The VReal Roadmap</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {steps.map((step, i) => (
          <div key={i} className="relative p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <div className="absolute top-0 right-0 p-4 text-gray-100 text-6xl font-bold -z-10 select-none">{i+9}</div>
            <h3 className="font-bold text-indigo-600 mb-2">{step.title}</h3>
            <p className="text-sm text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-gray-900 rounded-3xl p-12 text-center text-white">
        <h3 className="text-3xl font-bold mb-4">Ready to find your match?</h3>
        <p className="text-gray-400 mb-8 max-w-xl mx-auto">Book an initial diagnostic consultation with VReal Services to evaluate your profile and set a strategy.</p>
        <button className="px-8 py-3 bg-indigo-600 rounded-xl font-bold hover:bg-indigo-700 transition-all">Schedule Consultation</button>
      </div>
    </div>
  );
};

export default Counseling;
