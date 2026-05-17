import React from 'react';
import crmImage from '../assets/crm-project.svg';
import financeImage from '../assets/finance-app.svg';
import apiImage from '../assets/api-service.svg';

function Portfolio({ setCurrentPage }) {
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
              <p className="text-sm uppercase tracking-[0.32em] text-fuchsia-300">Portfolio</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Featured projects</h2>
            </div>
            <p className="max-w-xl text-slate-300">
              Explore examples of my backend work, cross-platform apps, and polished project delivery.
            </p>
          </div>
          <div className="mt-10 grid gap-8 xl:grid-cols-3">
            {[
              {
                title: 'Railway CRM',
                subtitle: 'Ruby on Rails, PostgreSQL, Tailwind',
                description: 'A comprehensive management dashboard for teams with authenticated workflows, data insights, and real-time notifications.',
                features: ['User authentication', 'Dashboard analytics', 'Team collaboration', 'Data export'],
                demo: 'https://railway-crm-demo.herokuapp.com',
                github: 'https://github.com/hirwa/railway-crm',
                image: crmImage
              },
              {
                title: 'Flutter Finance App',
                subtitle: 'Flutter, REST API, Firebase',
                description: 'A cross-platform mobile app featuring interactive charts, secure login, expense tracking, and smooth navigation.',
                features: ['Expense tracking', 'Interactive charts', 'Secure authentication', 'Offline support'],
                demo: 'https://flutter-finance-app.web.app',
                github: 'https://github.com/hirwa/flutter-finance',
                image: financeImage
              },
              {
                title: 'Node API Service',
                subtitle: 'Node.js, Express, PostgreSQL',
                description: 'A high-performance backend service with secure endpoints, caching, monitoring, and comprehensive API documentation.',
                features: ['RESTful endpoints', 'Rate limiting', 'API monitoring', 'Database optimization'],
                demo: 'https://node-api-service.onrender.com/docs',
                github: 'https://github.com/hirwa/node-api-service',
                image: apiImage
              }
            ].map((project) => (
              <article key={project.title} className="rounded-3xl bg-slate-900/80 p-7 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-slate-900/95">
                <div className="aspect-video mb-6 overflow-hidden rounded-2xl bg-slate-800/50">
                  <img
                    src={project.image}
                    alt={`${project.title} project screenshot`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">{project.subtitle}</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{project.title}</h3>
                <p className="mt-4 text-slate-300 leading-7">{project.description}</p>
                <div className="mt-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-violet-300 mb-3">Key features</p>
                  <div className="grid gap-2">
                    {project.features.map((feature) => (
                      <span key={feature} className="inline-flex items-center gap-2 text-sm text-slate-400">
                        <span className="inline-flex h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex gap-3">
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:brightness-110">
                    Live demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800/90">
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default Portfolio;