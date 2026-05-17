import React from 'react';

function Contact({ setCurrentPage }) {
  return (
    <>
      <header className="mx-auto max-w-6xl px-6 py-6 sm:px-8">
        <nav className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-slate-950/75 p-6 shadow-glow backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-violet-300">Hirwa Diane</p>
            <p className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Full Stack Developer</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'Services' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'skills', label: 'Skills' }
            ].map((item) => (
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
        <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950/90 via-slate-900/80 to-violet-950/80 p-10 shadow-glow backdrop-blur-xl">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">Contact</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Let's build your next system together</h2>
              <p className="mt-5 text-slate-300 leading-8">
                Reach out for backend development, API design, deployment on Railway, or a polished Flutter/Ruby solution.
              </p>
            </div>
            <div className="space-y-4 rounded-[2rem] bg-slate-900/85 p-8 ring-1 ring-white/10">
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-violet-300">Email</p>
                <p className="mt-2 text-lg font-medium text-white">hirwa@gmail.com</p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Location</p>
                <p className="mt-2 text-lg font-medium text-white">Remote / Global</p>
              </div>
              <div className="rounded-3xl bg-slate-950/90 p-5">
                <p className="text-sm uppercase tracking-[0.28em] text-fuchsia-300">Social</p>
                <div className="mt-2 flex gap-4">
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">GitHub</a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors">Twitter</a>
                </div>
              </div>
              <a href="mailto:hirwa@gmail.com" className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition hover:brightness-110">
                Email me now
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Contact;