
import React from 'react';

interface NavbarProps {
  onNavigate: (view: string) => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-indigo-600 p-2 rounded-lg">
              <span className="text-white font-bold text-xl">VR</span>
            </div>
            <span className="ml-3 text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500">
              VReal Services
            </span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            {['Home', 'Tutoring', 'Counseling', 'Essay Review'].map((item) => {
              const view = item.toLowerCase().replace(' ', '-');
              return (
                <button
                  key={item}
                  onClick={() => onNavigate(view === 'home' ? 'home' : view)}
                  className={`${
                    activeView === (view === 'home' ? 'home' : view)
                      ? 'text-indigo-600 border-b-2 border-indigo-600'
                      : 'text-gray-600 hover:text-indigo-500'
                  } px-1 py-4 text-sm font-medium transition-all`}
                >
                  {item}
                </button>
              );
            })}
            <button className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
