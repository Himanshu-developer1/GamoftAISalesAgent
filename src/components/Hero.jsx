import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Bot, MessageSquare, Zap } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/20 rounded-full blur-[120px] -z-10"></div>
      
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Text Content */}
        <div className="text-center lg:text-left z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass text-brand-primary text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-brand-primary animate-pulse"></span>
            <span>AI-Powered Sales Automation</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            From Lead to Revenue — <br className="hidden lg:block"/>
            <span className="text-gradient">Fully Automated with AI</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-300 mb-8 max-w-2xl mx-auto lg:mx-0">
            Capture, qualify, engage, and convert leads across all channels using one intelligent platform. Let AI handle the grind while you close more deals.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="w-full sm:w-auto group">
              Book a Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">
              See How It Works
            </Button>
          </div>
        </div>

        {/* Visual Diagram */}
        <div className="relative z-10 mt-12 lg:mt-0">
          <div className="relative rounded-2xl glass-card p-2">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/10 to-brand-purple/10 rounded-2xl animate-pulse"></div>
            
            <div className="relative bg-brand-900 rounded-xl p-6 sm:p-8 flex flex-col gap-6">
              {/* Diagram Flow */}
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <MessageSquare className="w-6 h-6 text-blue-400" />
                </div>
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-blue-500/50 animate-[shimmer_2s_infinite]"></div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 pl-8">
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden flex flex-row-reverse">
                  <div className="w-full h-full bg-brand-purple/50 animate-[shimmer_2s_infinite_0.5s]"></div>
                </div>
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-purple/20 flex items-center justify-center border border-brand-purple/30 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                  <Bot className="w-6 h-6 text-brand-purple" />
                </div>
              </div>

              <div className="flex items-center gap-4 text-center">
                <div className="glass px-4 py-2 rounded-lg text-sm flex-1">Website</div>
                <div className="glass px-4 py-2 rounded-lg text-sm flex-1">WhatsApp</div>
                <div className="glass px-4 py-2 rounded-lg text-sm flex-1">Social</div>
              </div>

              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 mt-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-green-400" />
                    <span className="font-medium text-green-400">Deal Closed</span>
                  </div>
                  <span className="text-xl font-bold text-white">$1,200</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
