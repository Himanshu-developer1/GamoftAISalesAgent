import React from 'react';
import { AlertCircle, Clock, SearchX, TrendingDown } from 'lucide-react';
import { Card } from './ui/Card';

export function Problem() {
  const problems = [
    {
      icon: <SearchX className="w-8 h-8 text-rose-400" />,
      title: "Scattered Channels",
      description: "Leads slip through the cracks when managing WhatsApp, emails, DMs, and calls separately."
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-400" />,
      title: "Slow Response Time",
      description: "Every minute counts. Delaying your response dramatically decreases your chance of conversion."
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-red-400" />,
      title: "Manual Follow-ups",
      description: "Sales teams burn hours on repetitive follow-ups instead of actually closing deals."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-pink-400" />,
      title: "No Tracking",
      description: "Without analytics, you can't tell which campaigns bring high-intent leads versus tire-kickers."
    }
  ];

  return (
    <section className="py-24 bg-brand-900 border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">
            Why Businesses <span className="text-rose-400">Lose Leads</span>
          </h2>
          <p className="text-lg text-slate-400">
            The modern sales landscape is fragmented. If you rely on humans to instantly reply across five different platforms 24/7, you're losing deals to competitors who use automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, idx) => (
            <Card key={idx} className="flex flex-col items-start bg-rose-950/10 border-rose-500/10 hover:border-rose-500/30">
              <div className="p-3 bg-rose-500/10 rounded-xl mb-4">
                {problem.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{problem.title}</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {problem.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
