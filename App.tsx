
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Tutoring from './views/Tutoring';
import Counseling from './views/Counseling';
import EssayReview from './views/EssayReview';

const App: React.FC = () => {
  const [view, setView] = useState('home');

  const renderView = () => {
    switch (view) {
      case 'home':
        return <Home onNavigate={setView} />;
      case 'tutoring':
        return <Tutoring />;
      case 'counseling':
        return <Counseling />;
      case 'essay-review':
        return <EssayReview />;
      default:
        return <Home onNavigate={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <Navbar activeView={view} onNavigate={setView} />
      <main className="flex-1">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
