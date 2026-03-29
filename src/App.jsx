import React from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Benefits } from './components/Benefits';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary/30 text-slate-50 antialiased bg-brand-900">
      
      {/* Navigation placeholder */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 glass bg-brand-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter cursor-pointer">
            Gam<span className="text-brand-primary">oft</span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#" className="hover:text-white transition-colors">Platform</a>
            <a href="#" className="hover:text-white transition-colors">Solutions</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">Resources</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-white hidden sm:block">Log in</a>
            <button className="bg-white text-brand-900 px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors shadow-lg">
              Start Free Trial
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <HowItWorks />
        <Benefits />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
