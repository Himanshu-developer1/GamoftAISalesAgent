import React from 'react';

export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Capture Leads",
      description: "A prospect sends a WhatsApp message or submits a website form. Gamoft instantly logs the profile."
    },
    {
      number: "02",
      title: "AI Qualification",
      description: "Our AI immediately engages the lead, asking qualification questions naturally via the same channel."
    },
    {
      number: "03",
      title: "Smart Routing",
      description: "Qualified leads are directly routed to your sales team's calendar or inbox, fully prepped."
    },
    {
      number: "04",
      title: "Automated Engagement",
      description: "Unresponsive leads are put into a smart re-engagement sequence mimicking natural human follow-ups."
    },
    {
      number: "05",
      title: "Conversion Tracking",
      description: "View exactly which initial source and subsequent pathway led to a closed deal on your dashboard."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">
              How the <span className="text-gradient">Engine</span> Works
            </h2>
            <p className="text-lg text-slate-400 mb-12">
              Transform your chaotic inbox into a streamlined, predictable revenue machine in five simple steps.
            </p>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-primary before:via-brand-purple before:to-transparent">
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-brand-900 bg-brand-primary text-white font-bold text-lg shadow-[0_0_20px_rgba(59,130,246,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                    {step.number}
                  </div>
                  
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-card p-6 ml-6 md:ml-0 transition-all duration-300 hover:shadow-brand-primary/10 hover:-translate-y-1">
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Visual element on right for large screens */}
          <div className="hidden lg:block relative h-[600px] rounded-2xl glass p-1">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/20 to-brand-purple/5 max-h-full rounded-2xl"></div>
            <div className="relative h-full w-full bg-brand-900 rounded-xl overflow-hidden shadow-2xl flex flex-col items-center justify-center">
              <div className="w-64 h-64 border-4 border-brand-primary/20 rounded-full flex flex-col items-center justify-center p-6 relative">
                 <div className="absolute inset-0 border-t-4 border-brand-primary rounded-full animate-spin"></div>
                 <div className="text-center">
                    <div className="text-4xl font-bold text-white">99%</div>
                    <div className="text-sm text-brand-primary font-medium mt-1">Faster Response</div>
                 </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
