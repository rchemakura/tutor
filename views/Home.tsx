
import React from 'react';

const Home: React.FC<{ onNavigate: (v: string) => void }> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6">
              Unlock Your <span className="text-indigo-600">Ivy League</span> Potential.
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              VReal Services provides personalized 1-on-1 tutoring for high school subjects and expert college counseling for the most competitive applications.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                onClick={() => onNavigate('tutoring')}
                className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
              >
                Find a Tutor
              </button>
              <button 
                onClick={() => onNavigate('counseling')}
                className="px-8 py-4 bg-white text-indigo-600 border-2 border-indigo-600 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all"
              >
                College Counseling
              </button>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-1">98%</p>
              <p className="text-indigo-300">Acceptance Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">1550+</p>
              <p className="text-indigo-300">Avg SAT Score</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">10k+</p>
              <p className="text-indigo-300">Essays Reviewed</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-1">24/7</p>
              <p className="text-indigo-300">AI Tutor Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Comprehensive Student Success</h2>
            <p className="mt-4 text-gray-600">Everything you need from 9th grade through graduation with VReal Services.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 flex items-center justify-center rounded-lg mb-6 text-2xl font-bold">1</div>
              <h3 className="text-xl font-bold mb-4">Academic Tutoring</h3>
              <p className="text-gray-600 mb-6">Expert help in AP Biology, Calculus BC, Physics, and more. Master your course load with specialists.</p>
              <button onClick={() => onNavigate('tutoring')} className="text-indigo-600 font-semibold hover:underline">Learn more &rarr;</button>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 flex items-center justify-center rounded-lg mb-6 text-2xl font-bold">2</div>
              <h3 className="text-xl font-bold mb-4">College Admissions</h3>
              <p className="text-gray-600 mb-6">Strategic planning, school selection, and application management to maximize your admissions odds.</p>
              <button onClick={() => onNavigate('counseling')} className="text-blue-600 font-semibold hover:underline">Learn more &rarr;</button>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 flex items-center justify-center rounded-lg mb-6 text-2xl font-bold">3</div>
              <h3 className="text-xl font-bold mb-4">Essay Feedback</h3>
              <p className="text-gray-600 mb-6">Use our AI-powered analyzer to polish your Common App and supplemental essays to perfection.</p>
              <button onClick={() => onNavigate('essay-review')} className="text-purple-600 font-semibold hover:underline">Analyze Essay &rarr;</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-indigo-50 rounded-3xl p-12 flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <img 
                  src="https://picsum.photos/seed/student/600/400" 
                  alt="Happy Student" 
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="md:w-1/2">
                <div className="text-indigo-600 text-5xl mb-6">“</div>
                <p className="text-2xl text-gray-800 font-medium mb-6 italic">
                  "VReal Services didn't just help me with my grades; they helped me tell my story. I got into Stanford because of the essay support I received here."
                </p>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">Sarah Jenkins</h4>
                  <p className="text-gray-600">Class of 2024, Stanford University</p>
                </div>
              </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Home;
