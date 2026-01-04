
import React, { useState, useEffect, useRef } from 'react';
import { chatWithTutor } from '../services/geminiService';
import { Message } from '../types';

const SUBJECTS = ['Math (AP Calculus)', 'Physics', 'Biology', 'Chemistry', 'History', 'English Literature'];

const Tutoring: React.FC = () => {
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hi! I'm your AI subject tutor. How can I help you with ${SUBJECTS[0]} today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const result = await chatWithTutor(messages, input, subject);
      setMessages(prev => [...prev, { role: 'model', text: result || 'I am sorry, I am having trouble connecting.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Error communicating with AI tutor.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Sidebar: Settings */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold mb-4">Subject Selection</h2>
            <div className="space-y-2">
              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSubject(s);
                    setMessages([{ role: 'model', text: `Switched to ${s}. What's on your mind?` }]);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                    subject === s ? 'bg-indigo-600 text-white font-semibold' : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <h3 className="font-bold text-indigo-900 mb-2">Private 1-on-1 Sessions</h3>
            <p className="text-sm text-indigo-700 mb-4">Want more than an AI? Book a session with our human experts starting at $75/hr.</p>
            <button className="w-full bg-white text-indigo-600 py-2 rounded-lg font-bold shadow-sm hover:shadow-md transition-all">
              Book a Trial
            </button>
          </div>
        </div>

        {/* Right Content: Chat Interface */}
        <div className="lg:col-span-2 flex flex-col h-[700px] bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-indigo-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold">VR</div>
              <div>
                <h3 className="font-bold">VReal StudyBuddy</h3>
                <p className="text-xs text-indigo-600">Specializing in {subject}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Online</span>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-3 rounded-2xl ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100'
                }`}>
                  <p className="whitespace-pre-wrap text-sm md:text-base leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder={`Ask a question about ${subject}...`}
                className="flex-1 px-4 py-3 bg-gray-100 border-transparent rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              />
              <button 
                onClick={handleSendMessage}
                disabled={!input.trim() || isTyping}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 disabled:opacity-50 transition-all"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tutoring;
