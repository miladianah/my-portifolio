import React from 'react';

function Home({ setCurrentPage }) {
  const navItems = [
    { id: 'about', label: 'About', description: 'Learn about my background and experience' },
    { id: 'services', label: 'Services', description: 'What I can do for your project' },
    { id: 'portfolio', label: 'Portfolio', description: 'Explore my featured projects' },
    { id: 'skills', label: 'Skills', description: 'My technical expertise and tools' },
    { id: 'contact', label: 'Contact', description: 'Get in touch with me' }
  ];

  return (
    <>
      <header className="mx-auto max-w-6xl px-6 py-6 sm:px-8">
        <nav className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-glow backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-violet-300">Hirwa Diane</p>
            <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Full Stack Developer</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 transition hover:bg-slate-800/90 hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Welcome to my portfolio</p>
              <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                I build reliable backend systems and beautiful full stack experiences.
              </h1>
              <p className="mt-6 max-w-2xl text-slate-300 leading-8 sm:text-lg">
                My name is Hirwa Bella Kian Diora. I craft APIs, deploy apps on Railway, and build interfaces with React and Flutter. Ruby, Node, and clean architecture are my daily tools.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => setCurrentPage('portfolio')}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-8 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:brightness-110"
                >
                  View portfolio
                </button>
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/80 px-8 py-3 text-sm text-slate-200 transition hover:bg-slate-800/90"
                >
                  Contact me
                </button>
              </div>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-violet-900/90 via-slate-950/80 to-slate-900/70 p-8 shadow-glow ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.32em] text-violet-300">Quick navigation</p>
              <div className="mt-6 space-y-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className="w-full rounded-3xl bg-slate-900/80 p-5 ring-1 ring-white/10 transition hover:bg-slate-900/95 text-left group"
                  >
                    <p className="text-sm uppercase tracking-[0.28em] text-cyan-300 group-hover:text-fuchsia-300 transition-colors">{item.label}</p>
                    <p className="mt-2 text-slate-300 text-sm">{item.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;