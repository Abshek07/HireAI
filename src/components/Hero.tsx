import React from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-pastel-blue/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-pastel-pink/30 rounded-full blur-[100px]" />
        <div className="absolute top-[20%] right-[10%] w-[25%] h-[25%] bg-pastel-purple/30 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold mb-6">
            <Sparkles size={16} />
            <span>AI-Powered Career Matching</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6">
            Your Future, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
              Intelligently Matched.
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
            HireAI uses advanced neural matching to connect top talent with high-growth companies. 
            Find your next role based on skills, culture, and potential.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto glass p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-2 shadow-xl"
        >
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
            <Search className="text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Job title, keywords, or company..."
              className="bg-transparent border-none outline-none w-full text-slate-800 placeholder:text-slate-400"
            />
          </div>
          <div className="hidden md:block w-px h-8 bg-slate-200" />
          <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
            <MapPin className="text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Location (City, State, or Remote)"
              className="bg-transparent border-none outline-none w-full text-slate-800 placeholder:text-slate-400"
            />
          </div>
          <button className="btn-primary w-full md:w-auto">
            Find Jobs
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-12 md:gap-24"
        >
          {[
            { label: 'Active Jobs', value: '12,400+' },
            { label: 'Companies', value: '850+' },
            { label: 'AI Matches', value: '250k+' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
