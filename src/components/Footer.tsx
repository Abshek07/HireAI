import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Linkedin, Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                <Sparkles size={24} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">
                Hire<span className="text-brand-primary">AI</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">
              The next generation of career matching. Powered by AI, designed for humans.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-primary hover:text-white transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">For Candidates</h4>
            <ul className="space-y-4">
              <li><Link to="/jobs" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Browse Jobs</Link></li>
              <li><Link to="/join" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Talent Network</Link></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Career Advice</a></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">AI Resume Builder</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">For Employers</h4>
            <ul className="space-y-4">
              <li><Link to="/companies" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Company Profiles</Link></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Post a Job</a></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Recruiting Solutions</a></li>
              <li><a href="#" className="text-slate-500 text-sm hover:text-brand-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Stay Updated</h4>
            <p className="text-slate-500 text-sm mb-4">Get the latest roles and AI insights delivered to your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-sm outline-none focus:border-brand-primary/30"
              />
              <button className="bg-brand-primary text-white p-2 rounded-xl hover:shadow-lg transition-all">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">
            © 2026 HireAI Technologies Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 text-xs hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="text-slate-400 text-xs hover:text-slate-600">Terms of Service</a>
            <a href="#" className="text-slate-400 text-xs hover:text-slate-600">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
