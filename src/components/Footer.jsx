import React from 'react';
import { Mail, MessageCircle, Share2, Globe } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-10 border-t border-white/5 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="col-span-2 lg:col-span-1">
            <span className="text-3xl font-bold tracking-tighter text-white mb-4 block">
              Gam<span className="text-brand-primary">oft</span>
            </span>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 pe-4">
              AI-powered Lead Management and Sales Automation platform built for modern businesses.
            </p>
            <div className="flex space-x-4 text-slate-400">
               <a href="#" className="hover:text-white transition-colors"><Mail className="w-5 h-5"/></a>
               <a href="#" className="hover:text-white transition-colors"><MessageCircle className="w-5 h-5"/></a>
               <a href="#" className="hover:text-white transition-colors"><Share2 className="w-5 h-5"/></a>
               <a href="#" className="hover:text-white transition-colors"><Globe className="w-5 h-5"/></a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Platform</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Resources</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="mailto:hello@gamoft.ai" className="hover:text-brand-primary transition-colors">hello@gamoft.ai</a></li>
              <li>1-800-GAMOFT-AI</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
          
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Gamoft. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
