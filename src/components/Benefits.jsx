import React from 'react';
import { Card } from './ui/Card';
import { Sparkles, TrendingUp, HandCoins, UsersRound } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      title: "Increase Conversions",
      description: "Convert up to 40% more leads with instant, personalized communication across all platforms.",
      icon: <TrendingUp className="w-10 h-10 text-emerald-400" />
    },
    {
      title: "Reduce Manual Work",
      description: "Save 20+ hours per week on repetitive follow-ups and data entry tasks.",
      icon: <Sparkles className="w-10 h-10 text-brand-primary" />
    },
    {
      title: "Seamless Scalability",
      description: "Handle 1,000+ simultaneous conversations without adding headcount to your sales team.",
      icon: <UsersRound className="w-10 h-10 text-blue-400" />
    },
    {
      title: "Better ROI",
      description: "Lower your customer acquisition cost aggressively with smart re-engagement flows.",
      icon: <HandCoins className="w-10 h-10 text-pink-400" />
    }
  ];

  return (
    <section className="py-24 bg-brand-900 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold tracking-tight mb-6">
              Immediate <span className="text-emerald-400">Impact</span>
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              Don't just track your leads. Turn them into loyal, paying customers. Our automated intelligence engine impacts your bottom line from week one.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                 <span className="text-white">Faster Response Time (under 5s)</span>
              </li>
              <li className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                 <span className="text-white">Better Actionable Insights</span>
              </li>
              <li className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                 <span className="text-white">Scalable 24/7 Operations</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, idx) => (
              <Card key={idx} className="bg-emerald-950/20 border-emerald-500/10 hover:border-emerald-500/30">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
