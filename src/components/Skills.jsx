import React from 'react';

function Skills({ setCurrentPage }) {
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
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-violet-300">Skills</p>
              <h2 className="mt-4 text-3xl font-semibold text-white">Tools and technologies</h2>
              <p className="mt-5 text-slate-300 leading-8">
                Expertise in backend and frontend systems, with experience deploying and scaling modern applications.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  { name: 'GD', icon: '💎' },
                  { name: 'UI/UX', icon: '🚂' },
                  { name: 'Node.js', icon: '🟢' },
                  { name: 'React', icon: '⚛️' },
                  { name: 'Flutter', icon: '🦋' },
                  { name: 'PostgreSQL', icon: '🐘' },
                  
                  { name: 'REST APIs', icon: '🔗' },
                  { name: 'Tailwind', icon: '🎨' }
                ].map((skill) => (
                  <span key={skill.name} className="rounded-3xl bg-slate-900/90 px-4 py-3 text-sm text-slate-200 flex items-center gap-3">
                    <span className="text-lg">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-gradient-to-br from-slate-900/90 via-violet-950/90 to-slate-900/80 p-8 ring-1 ring-white/10">
              <h3 className="text-xl font-semibold text-white">Why choose me?</h3>
              <ul className="mt-6 space-y-4 text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  I deliver strong backend systems that scale and remain maintainable.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-violet-400" />
                  I build products with polished UX and smooth deployment workflows.
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
                  I keep code clean, reliable, and ready for real projects.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Skills;