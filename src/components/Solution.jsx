import React from 'react';
import { ArrowRight, Box, Filter, GitMerge, MessageCircle, Target, RefreshCw } from 'lucide-react';

export function Solution() {
  const steps = [
    { name: "Capture", icon: <Box className="w-5 h-5" /> },
    { name: "Qualify", icon: <Filter className="w-5 h-5" /> },
    { name: "Route", icon: <GitMerge className="w-5 h-5" /> },
    { name: "Engage", icon: <MessageCircle className="w-5 h-5" /> },
    { name: "Close", icon: <Target className="w-5 h-5" /> },
    { name: "Retain", icon: <RefreshCw className="w-5 h-5" /> }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            One Platform. <span className="text-gradient">Complete Sales Automation.</span>
          </h2>
          <p className="text-lg text-slate-400">
            Stop stitching together five different tools. Gamoft handles the entire workflow natively—powered by contextual AI.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-2 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-brand-primary/20 via-brand-purple/20 to-brand-primary/20 -translate-y-1/2 z-0"></div>

          {steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className="relative z-10 flex flex-col items-center group">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-slate-300 group-hover:text-white group-hover:scale-110 group-hover:border-brand-primary/50 transition-all duration-300 shadow-lg mb-4">
                  {step.icon}
                </div>
                <span className="font-medium text-sm text-slate-300 tracking-wide uppercase">
                  {step.name}
                </span>
              </div>
              
              {idx < steps.length - 1 && (
                <div className="lg:hidden text-brand-primary/50 my-2">
                  <ArrowRight className="w-6 h-6 rotate-90 lg:rotate-0" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
