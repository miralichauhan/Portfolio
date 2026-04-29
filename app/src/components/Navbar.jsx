'use client'

import { useState, useEffect } from 'react'
import { NAV_LINKS } from '../constants'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [scrolled, setScrolled] = useState(false)
  const [hoveredLink, setHoveredLink] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      const sections = NAV_LINKS.map((l) => document.getElementById(l.id))
      sections.forEach((section) => {
        if (!section) return
        const rect = section.getBoundingClientRect()
        if (rect.top <= 80 && rect.bottom >= 80) {
          setActiveSection(section.id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled
          ? 'border-b border-cyan-400/20 shadow-lg shadow-cyan-500/10'
          : 'border-b border-indigo-500/20'
        }`}
      style={{
        background: scrolled
          ? 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(30, 27, 75, 0.75) 100%)'
          : 'linear-gradient(180deg, #020617 0%, #0f172a 100%)'
      }}
    >
      {/* Glass blur */}
      <div className="absolute inset-0 backdrop-blur-xl bg-slate-900/40" />

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative z-10">

        {/* Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-3 cursor-pointer"
        >
          <div className="p-2 rounded-lg border border-indigo-400/40 bg-indigo-500/10 group-hover:border-cyan-400/60 transition">
            <span className="block w-4 h-0.5 bg-gradient-to-r from-indigo-400 to-cyan-400 mb-1" />
            <span className="block w-3 h-0.5 bg-gradient-to-r from-indigo-400 to-cyan-400 opacity-70" />
          </div>

          <div className="flex flex-col">
            <span className="font-bold text-white text-sm tracking-tight group-hover:text-violet-500 transition">
              Mirali
            </span>
            <span className="text-xs text-indigo-300 opacity-80">
              Software Engineer
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-2 rounded-full border border-indigo-500/20 backdrop-blur-lg">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              onMouseEnter={() => setHoveredLink(link.id)}
              onMouseLeave={() => setHoveredLink(null)}
              className={`relative px-5 py-2 text-sm rounded-full transition-all duration-300
                ${activeSection === link.id
                  ? 'text-white shadow-md'
                  : hoveredLink === link.id
                  ? 'text-violet-500 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white'
                }`}
            >
              {link.label}

              {activeSection === link.id && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex">
          <button
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 text-sm font-semibold rounded-full text-white
              bg-gradient-to-r from-indigo-500 to-violet-500
              shadow-lg shadow-violet-500/20
              hover:shadow-violet-400/50 hover:scale-105
              transition-all duration-300"
          >
            Hire Me →
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 rounded-md hover:bg-indigo-500/20 transition"
        >
          <div className="flex flex-col gap-1.5">
            <span className={`w-5 h-0.5 bg-indigo-300 transition ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-indigo-300 transition ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-indigo-300 transition ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden
        ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-4 py-4 bg-slate-900/95 backdrop-blur-lg border-t border-indigo-500/20">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm transition
                ${activeSection === link.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-cyan-500/10 hover:text-violet-500'
                }`}
            >
              {link.label}
            </button>
          ))}

          <button
            onClick={() => scrollToSection('contact')}
            className="mt-3 w-full py-3 rounded-full text-white font-semibold
              bg-gradient-to-r from-indigo-500 to-violet-500"
          >
            Hire Me
          </button>
        </div>
      </div>
    </header>
  )
}