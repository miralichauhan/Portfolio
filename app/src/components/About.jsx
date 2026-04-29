'use client'

import { PERSONAL_INFO, SKILLS } from '../constants'

export default function About() {
  return (
    <section id="about" className="bg-slate-900 py-24 relative overflow-hidden">

      {/* Background accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-white-400 uppercase tracking-widest font-medium">
              01 — About
            </span>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Who I Am
            </h2>
          </div>
          <div className="flex-1 h-px bg-slate-700/60 ml-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — Text */}
          <div className="flex flex-col gap-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              I am a passionate{' '}
              <span className="text-white-400 font-medium">
                Full Stack Developer
              </span>{' '}
              who loves building scalable, high-performance web applications
              with clean architecture and modern technologies.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I enjoy solving real-world problems through code, learning new
              technologies, and contributing to meaningful projects. I'm always
              open to new opportunities and collaborations.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Currently based in{' '}
              <span className="text-slate-300 font-medium">
                {PERSONAL_INFO.location}
              </span>
              , I work with a diverse stack and love exploring new tools that
              make development faster and more enjoyable.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {[
                { label: 'Name',     value: PERSONAL_INFO.name     },
                { label: 'Role',     value: PERSONAL_INFO.role     },
                { label: 'Email',    value: PERSONAL_INFO.email    },
                { label: 'Location', value: PERSONAL_INFO.location },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4"
                >
                  <span className="text-xs text-white-400 uppercase tracking-widest block mb-1">
                    {item.label}
                  </span>
                  <span className="text-slate-200 text-sm font-medium truncate block">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-2">
              <a
                href={PERSONAL_INFO.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white-400 hover:bg-purple-400 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 text-sm no-underline"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download CV
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 border border-slate-600 hover:border-purple-400 hover:text-white-400 font-semibold px-6 py-3 rounded-lg transition-all duration-200 text-sm no-underline"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          {/* RIGHT — Stats + Tech tags */}
          <div className="flex flex-col gap-6">

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { num: '4+',  label: 'Years Experience' },
                { num: '10+', label: 'Projects Built'   },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5 flex flex-col items-center text-center"
                >
                  <span className="text-3xl font-bold text-white-400">
                    {stat.num}
                  </span>
                  <span className="text-xs text-slate-400 mt-1 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Stack Tags */}
            <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-widest">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <span
                    key={skill.name}
                    className="bg-slate-700/60 hover:text-white-400/20 hover:border-purple-400/50 border border-slate-600/50 text-slate-300 hover:text-purple-300 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Currently learning */}
            <div className="text-white-400/10 border border-purple-400/20 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-xs text-white-400 uppercase tracking-widest font-medium">
                  Currently Learning
                </span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
              Exploring new technologies and continuously enhancing my skills in system design, cloud architecture, and AI integration.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}