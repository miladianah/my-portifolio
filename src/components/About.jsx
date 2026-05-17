import React from 'react';
import profileImage from '../assets/dd.png';

function About({ setCurrentPage }) {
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
              { id: 'services', label: 'Services' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' }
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
        <section className="rounded-[2rem] border border-white/10 bg-slate-950/85 p-10 shadow-glow backdrop-blur-xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.32em] text-fuchsia-300">About me</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Reliable backend systems, meaningful apps.</h2>
              <p className="mt-5 text-slate-300 leading-8">
                I focus on backend development and full stack delivery. My work brings together robust APIs, clean server architecture, and polished user experiences. I enjoy solving complex problems with Ruby, Node, and modern frontend tools.
              </p>
            </div>
            <div className="w-full lg:w-96 h-64 bg-gradient-to-br from-violet-900/90 via-slate-950/80 to-slate-900/70 rounded-[2rem] ring-1 ring-white/10 flex items-center justify-center overflow-hidden">
              <img
                src={profileImage}
                alt="Hirwa Bella Kian Diora - Full Stack Developer"
                className="w-full h-full object-cover rounded-[2rem]"
              />
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-slate-900/85 p-6 ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.28em] text-violet-300">Experience</p>
              <p className="mt-3 text-slate-300">Multiple backend and cross-platform projects with teams and solo clients.</p>
            </div>
            <div className="rounded-3xl bg-slate-900/85 p-6 ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Approach</p>
              <p className="mt-3 text-slate-300">Design APIs first, build secure services, and ensure a refined interface for every user.</p>
            </div>
            <div className="rounded-3xl bg-slate-900/85 p-6 ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.28em] text-fuchsia-300">Favorite stack</p>
              <p className="mt-3 text-slate-300">Ruby / Rails, Node.js, React, Flutter, PostgreSQL, Railway.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default About;