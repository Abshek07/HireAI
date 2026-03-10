import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Shield, Globe, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-8"
          >
            We're Humanizing <br />
            <span className="text-brand-primary">The Future of Work.</span>
          </motion.h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            HireAI was founded on a simple premise: the job search shouldn't be a black box. 
            We use AI to illuminate opportunities, not just filter them.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {[
            { icon: <Heart className="text-rose-500" />, title: 'Human-First AI', desc: 'Our algorithms are designed to empower people, not replace them.' },
            { icon: <Shield className="text-blue-500" />, title: 'Radical Transparency', desc: 'Know exactly why you matched with a role and how to improve.' },
            { icon: <Globe className="text-emerald-500" />, title: 'Global Opportunity', desc: 'Breaking down geographical barriers to find the best talent.' },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-[40px] text-center"
            >
              <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center mx-auto mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{value.title}</h3>
              <p className="text-slate-500 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative">
            <div className="aspect-square rounded-[60px] pastel-gradient overflow-hidden">
              <img 
                src="https://picsum.photos/seed/team/800/800" 
                alt="Our Team" 
                className="w-full h-full object-cover mix-blend-overlay opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-2xl max-w-xs">
              <p className="text-2xl font-bold text-brand-primary mb-2">2024</p>
              <p className="text-sm text-slate-600 font-medium">Named "Most Innovative Career Platform" by TechDaily.</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-8">Our Journey</h2>
            <div className="space-y-8">
              <p className="text-lg text-slate-600 leading-relaxed">
                What started as a research project at Stanford has grown into a global platform 
                connecting millions of professionals with their dream careers.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Today, HireAI is used by companies ranging from seed-stage startups to Fortune 500 
                enterprises to build diverse, high-performing teams.
              </p>
              <button className="btn-primary flex items-center gap-2">
                Join our mission
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
