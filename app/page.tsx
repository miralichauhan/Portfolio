import Image from "next/image";
import Navbar from './src/components/Navbar';
import Hero from './src/components/Hero';
import Skills from './src/components/Skills'
import About from './src/components/About'
import Experience from './src/components/Experience'
import Contact from './src/components/Contact'

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center 
  bg-gradient-to-b from-white via-purple-50 to-pink-50 
  font-sans dark:from-black dark:via-purple-950 dark:to-black">

  <main className="flex flex-1 w-full max-w-6xl flex-col items-center justify-between 
    py-32 px-16 
    bg-white/80 dark:bg-black/70 
    backdrop-blur-xl 
    border border-purple-200/50 dark:border-purple-800/40 
    rounded-2xl shadow-lg shadow-purple-200/40 
    dark:shadow-purple-900/30 
    sm:items-start">
       <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Contact />
      </main>
    </div>
  );
}
