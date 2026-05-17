import React from 'react';
import servicesBg from '../assets/services-bg.svg';

function Services({ setCurrentPage }) {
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
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-cyan-300">What I offer</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Services for modern products</h2>
            </div>
            <p className="max-w-xl text-slate-300">
              From backend architecture to deployment and UI refinement, I deliver the full stack services required for a strong product launch.
            </p>
          </div>

          <div className="mt-8 mb-10 flex justify-center">
            <div className="w-full max-w-md h-48 rounded-2xl overflow-hidden bg-slate-800/50">
              <img
                src={servicesBg}
                alt="Services illustration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'API Development',
                icon: '🔧',
                detail: 'Build robust REST and GraphQL APIs with secure authentication, validations, and performance optimizations.'
              },
              {
                title: 'Cloud Deployment',
                icon: '☁️',
                detail: 'Deploy apps on Railway, configure pipelines, and keep services stable in production.'
              },
              {
                title: 'Flutter Interfaces',
                icon: '📱',
                detail: 'Create polished cross-platform apps for mobile and desktop with smooth UX and responsive design.'
              }
            ].map((service) => (
              <article key={service.title} className="rounded-3xl bg-slate-900/80 p-7 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-slate-900/95">
                <div className="text-4xl mb-4">{service.icon}</div>
                <p className="text-sm uppercase tracking-[0.28em] text-violet-300">{service.title}</p>
                <p className="mt-4 text-slate-300 leading-7">{service.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default Services;