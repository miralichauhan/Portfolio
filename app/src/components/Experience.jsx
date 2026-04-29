'use client'

import { EXPERIENCES } from '../constants'

export default function Experience() {
  return (
    <section id="experience" className="bg-slate-900 py-24 relative overflow-hidden">

      <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-white-400 uppercase tracking-widest font-medium">
              03 — Experience
            </span>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Work History
            </h2>
          </div>
          <div className="flex-1 h-px bg-slate-700/60 ml-4" />
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-slate-700/60" />

          <div className="flex flex-col gap-8">
            {EXPERIENCES.map((exp, index) => (
              <div key={index} className="relative flex gap-8 group">

                {/* Timeline dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 group-hover:border-purple-400/50 flex items-center justify-center transition-all duration-300">
                    <div className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                  </div>
                </div>

                {/* Content card */}
                <div className="flex-1 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-purple-400/20 rounded-2xl p-6 transition-all duration-300 mb-2">

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {exp.company}
                      </h3>
                      <p className="text-white-400 text-sm font-medium mt-0.5">
                        {exp.role}
                      </p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className="bg-slate-700/80 text-slate-300 text-xs font-medium px-3 py-1 rounded-full">
                        {exp.duration}
                      </span>
                      <span className="text-slate-500 text-xs">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Index number */}
                  <div className="mt-4 text-slate-700 text-xs font-mono">
                    {String(index + 1).padStart(2, '0')} / {String(EXPERIENCES.length).padStart(2, '0')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}