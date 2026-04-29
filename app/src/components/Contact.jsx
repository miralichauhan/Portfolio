'use client'

import { PERSONAL_INFO } from '../constants'

export default function Contact() {
  return (
    <section id="contact" className="bg-slate-900 py-24 relative overflow-hidden">

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-white-400 uppercase tracking-widest font-medium">
              05 — Contact
            </span>
            <h2 className="text-4xl font-bold text-white tracking-tight">
              Get In Touch
            </h2>
          </div>
          <div className="flex-1 h-px bg-slate-700/60 ml-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT — Info */}
          <div className="flex flex-col gap-6">
            <p className="text-slate-300 text-lg leading-relaxed">
             Actively seeking new opportunities—let’s connect! I’m always open to discussions, ideas, or a simple hello.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I'll try my best to get back to you as soon as possible.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-4 mt-4">
              {[
                {
                  label: 'Email',
                  value: PERSONAL_INFO.email,
                  href: `mailto:${PERSONAL_INFO.email}`,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  ),
                },
                
                {
                  label: 'Location',
                  value: PERSONAL_INFO.location,
                  href: null,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                },
                {
                  label: 'GitHub',
                  value: 'https://github.com/miralichauhan',
                  href: PERSONAL_INFO.github,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  ),
                },
                {
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/mirali-chauhan-bb2586195',
                  href: PERSONAL_INFO.linkedin,
                  icon: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 group hover:border-purple-400/30 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg text-white-400/10 border border-purple-400/20 flex items-center justify-center text-white-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-widest block">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-white-400 text-sm font-medium transition-colors no-underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-slate-300 text-sm font-medium">
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        

        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-20 pt-8 border-t border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-slate-500 text-sm">
          © 2026 {PERSONAL_INFO.name}. All rights reserved.
        </span>
        <span className="text-slate-600 text-xs font-mono">
          Built with Next.js + Tailwind CSS
        </span>
      </div>
    </section>
  )
}