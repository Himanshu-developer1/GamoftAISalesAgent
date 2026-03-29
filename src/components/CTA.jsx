import React from 'react';
import { Button } from './ui/Button';
import { Rocket } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-5xl mx-auto rounded-[2.5rem] p-12 lg:p-20 relative overflow-hidden text-center glass border border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 via-brand-purple/20 to-brand-primary/20 opacity-50 z-0"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-10"></div>
        
        <div className="relative z-20">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-8 shadow-xl border border-white/20">
             <Rocket className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            See Your Sales Process on Autopilot
          </h2>
          
          <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Join hundreds of businesses automating their growth. Stop missing out on hot leads while you sleep.
          </p>
          
          <Button size="lg" className="px-10 py-5 text-lg font-bold shadow-[0_0_40px_rgba(59,130,246,0.5)]">
            Book a Demo
          </Button>
          <p className="text-sm text-slate-400 mt-4">
             No credit card required. Free 14-day trial.
          </p>
        </div>
      </div>
    </section>
  );
}
