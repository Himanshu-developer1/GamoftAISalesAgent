import React from 'react';
import { Card } from './ui/Card';
import { Smartphone, Brain, Navigation, MessageSquarePlus, LineChart, ShieldCheck } from 'lucide-react';

export function Features() {
  const features = [
    {
      title: "Multi-channel Lead Capture",
      description: "Seamlessly integrate Web forms, WhatsApp, Calls, and Social Media DMs into a unified inbox.",
      icon: <Smartphone className="w-6 h-6 text-brand-primary" />
    },
    {
      title: "Lead Intelligence",
      description: "Automatically score leads out of 100 based on intent signals, ensuring you focus on high-value prospects.",
      icon: <Brain className="w-6 h-6 text-brand-purple" />
    },
    {
      title: "Smart Routing",
      description: "Instantly assign leads to the right human agent or AI bot based on language, territory, or complexity.",
      icon: <Navigation className="w-6 h-6 text-blue-400" />
    },
    {
      title: "Engagement Engine",
      description: "Trigger contextual auto-replies, tailored drip sequences, and smart follow-ups 24/7.",
      icon: <MessageSquarePlus className="w-6 h-6 text-emerald-400" />
    },
    {
      title: "Sales Automation",
      description: "Equip your AI agent to pitch products, handle common objections, and qualify prospects out of the box.",
      icon: <ShieldCheck className="w-6 h-6 text-rose-400" />
    },
    {
      title: "Unified Analytics",
      description: "Monitor agent performance, ROI per channel, and conversion bottlenecks from a real-time dashboard.",
      icon: <LineChart className="w-6 h-6 text-orange-400" />
    }
  ];

  return (
    <section className="py-24 bg-brand-900 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass text-brand-primary text-sm font-medium mb-6">
            Everything You Need
          </div>
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Engineered for <span className="text-white">Growth</span>
          </h2>
          <p className="text-lg text-slate-400">
            Powerful features working in harmony to transform your lead management from a cost center to a revenue driver.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <Card key={idx} className="group">
              <div className="w-12 h-12 rounded-lg bg-brand-800 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
