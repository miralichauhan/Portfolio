'use client'

import { useState, useEffect } from 'react'
import { PERSONAL_INFO } from '../constants'

const roles = [
    'Full Stack Developer',
    'Angular/React Developer',
    'Software Engineer',
    'UI/UX Enthusiast',
]

export default function Hero() {
    const [currentRole, setCurrentRole] = useState(0)
    const [displayed, setDisplayed] = useState('')
    const [typing, setTyping] = useState(true)

    // Typing animation effect
    useEffect(() => {
        let timeout
        const fullText = roles[currentRole]

        if (typing) {
            if (displayed.length < fullText.length) {
                timeout = setTimeout(() => {
                    setDisplayed(fullText.slice(0, displayed.length + 1))
                }, 80)
            } else {
                timeout = setTimeout(() => setTyping(false), 1800)
            }
        } else {
            if (displayed.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayed(displayed.slice(0, -1))
                }, 40)
            } else {
                setCurrentRole((prev) => (prev + 1) % roles.length)
                setTyping(true)
            }
        }

        return () => clearTimeout(timeout)
    }, [displayed, typing, currentRole])

    return (
        <section className="min-h-screen bg-slate-950 flex items-center relative overflow-hidden">

            {/* Background grid pattern */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `linear-gradient(#334155 1px, transparent 1px),
            linear-gradient(90deg, #334155 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Blue glow top left */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />

            {/* Blue glow bottom right */}
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-800/10 rounded-full blur-3xl" />

            <div className="max-w-6xl mx-auto px-6 py-20 w-full relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16">

                    {/* LEFT — Text content */}
                    <div className="flex-1 flex flex-col items-start">

                        {/* Available badge */}
                        {/* <div className="flex items-center gap-2 bg-violet-800/80 border border-violet-700 rounded-full px-4 py-1.5 mb-8">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-xs font-medium text-violet-300">
                                Available for work
                            </span>
                        </div> */}


                        <div className="flex items-center gap-2 
  px-5 py-2.5 rounded-full text-sm font-semibold text-white
  bg-gradient-to-r from-indigo-500 to-fuchsia-500
  shadow-lg shadow-fuchsia-500/20
  hover:shadow-fuchsia-400/50 hover:scale-105
  transition-all duration-300 cursor-default"
                        >
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-fuchsia-50"></span>
                            </span>

                            <span>Available for work</span>
                        </div>

                        {/* Name */}
                        <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 tracking-tight">
                            Hi, I'm <br />
                            <span className="text-white-400">
                                {PERSONAL_INFO.name}
                            </span>
                        </h1>

                        {/* Typing animation */}
                        <div className="flex items-center gap-2 mb-6 h-10">
                            <span className="text-xl lg:text-2xl font-medium text-slate-300">
                                {displayed}
                            </span>
                            <span className="w-0.5 h-6 bg-purple-400 animate-pulse" />
                        </div>

                        {/* Bio */}
                        <p className="text-slate-400 text-base lg:text-lg leading-relaxed max-w-xl mb-10">
                            {PERSONAL_INFO.bio}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 mb-12">

                            <button
                                onClick={() =>
                                    document
                                        .getElementById('contact')
                                        ?.scrollIntoView({ behavior: 'smooth' })
                                }
                                className="flex items-center gap-2 text-slate-300 border border-slate-600 hover:border-purple-400 hover:text-white-400 font-semibold px-6 py-3 rounded-lg transition-all duration-200 cursor-pointer bg-transparent font-[inherit] text-sm"
                            >
                                Contact Me
                            </button>

                            {/* Resume Button */}
                            <a
                                href={PERSONAL_INFO.resumeLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-slate-300 border border-slate-600 hover:border-purple-400 hover:text-white-400 font-semibold px-6 py-3 rounded-lg transition-all duration-200 font-[inherit] text-sm no-underline"
                            >
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                                Resume
                            </a>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-slate-500 uppercase tracking-widest">
                                Find me on
                            </span>
                            <div className="w-8 h-px bg-slate-700" />

                            {/* GitHub */}
                            <a
                                href={PERSONAL_INFO.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 hover:border-purple-400 hover:text-white-400 text-slate-400 transition-all duration-200"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                            </a>

                            {/* LinkedIn */}
                            <a href={PERSONAL_INFO.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 flex items-center justify-center rounded-lg border border-slate-700 hover:border-purple-400 hover:text-white-400 text-slate-400 transition-all duration-200"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT — Profile card */}
                    <div className="flex-shrink-0 flex flex-col items-center gap-6">

                        {/* Profile image box */}
                        <div className="relative">
                            <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-2xl border-2 border-slate-700 bg-slate-800 overflow-hidden flex items-center justify-center">
                                {/* Replace this div with your <img> tag */}
                                <div className="flex flex-col items-center gap-3 text-slate-500">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 opacity-30">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    <span className="text-xs text-slate-600">
                                        Add your photo
                                    </span>
                                </div>
                            </div>

                            {/* Blue accent corner */}
                            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-purple-400 rounded-br-2xl" />
                            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-purple-400/40 rounded-tl-2xl" />
                        </div>

                        {/* Stats row */}
                        <div className="flex gap-4">
                            <div className="flex flex-col items-center bg-slate-800/80 border border-slate-700 rounded-xl px-5 py-3">
                                <span className="text-2xl font-bold text-white-400">4+</span>
                                <span className="text-xs text-slate-400 mt-1">Years Exp</span>
                            </div>
                            {/* <div className="flex flex-col items-center bg-slate-800/80 border border-slate-700 rounded-xl px-5 py-3">
                                <span className="text-2xl font-bold text-white-400">10+</span>
                                <span className="text-xs text-slate-400 mt-1">Projects</span>
                            </div> */}
                            <div className="flex flex-col items-center bg-slate-800/80 border border-slate-700 rounded-xl px-5 py-3">
                                <span className="text-2xl font-bold text-white-400">5+</span>
                                <span className="text-xs text-slate-400 mt-1">Technologies</span>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Scroll down indicator */}
                {/* <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                    <span className="text-xs text-slate-500 uppercase tracking-widest">
                        Scroll
                    </span>
                    <div className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent" />
                </div> */}

            </div>
        </section>
    )
}