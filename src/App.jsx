import React, { useState } from 'react';
import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About setCurrentPage={setCurrentPage} />;
      case 'services':
        return <Services setCurrentPage={setCurrentPage} />;
      case 'portfolio':
        return <Portfolio setCurrentPage={setCurrentPage} />;
      case 'skills':
        return <Skills setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100 min-h-screen">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(129,140,248,0.22),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.18),_transparent_18%),linear-gradient(180deg,_#020617_0%,_#090b16_65%,_#020617_100%)]" />
      <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/10 blur-3xl" />
      <div className="absolute right-0 top-60 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute left-10 bottom-10 h-36 w-36 rounded-full bg-fuchsia-500/10 blur-3xl" />

      {renderPage()}

      <footer className="border-t border-white/10 bg-slate-950/80 py-6 text-center text-slate-500">
        © 2026 Hirwa  Diane. Full Stack Developer.
      </footer>
    </div>
  );
}

export default App;