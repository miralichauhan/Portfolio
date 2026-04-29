'use client'

import { SKILLS } from '../constants'

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-950 py-24 relative overflow-hidden">

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-white-400 uppercase tracking-widest font-medium">
              02 — Skills
            </span>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              My Tech Stack
            </h2>
          </div>
          <div className="flex-1 h-px bg-slate-700/60 ml-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILLS.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-purple-400/30 rounded-xl p-5 transition-all duration-300"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-200 font-medium text-sm">
                  {skill.name}
                </span>
                <span className="text-white-400 text-xs font-semibold">
                  {skill.level}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-700/60 rounded-full h-1.5">
                <div
                  className="bg-purple-400 h-1.5 rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              {/* Skill number */}
              <div className="mt-3 text-slate-600 text-xs font-mono">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom row — category tags */}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          {['Frontend', 'Backend', 'Database', 'DevOps', 'Tools'].map((cat) => (
            <span
              key={cat}
              className="bg-slate-800 border border-slate-700 text-slate-400 text-xs font-medium px-4 py-2 rounded-full"
            >
              {cat}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}