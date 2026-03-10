import React from 'react';
import { motion } from 'motion/react';
import { Building2, Users, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { MOCK_COMPANIES } from '../data/mockData';
import { Link } from 'react-router-dom';

const Companies = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Top Companies</h1>
          <p className="text-slate-500">Discover high-growth companies building the future.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MOCK_COMPANIES.map((company, i) => (
            <motion.div
              key={company.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass p-8 rounded-[40px] hover:shadow-xl transition-all group"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <img
                  src={company.logo}
                  alt={company.name}
                  className="w-24 h-24 rounded-3xl object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-bold text-slate-900">{company.name}</h2>
                    <a href="#" className="text-slate-400 hover:text-brand-primary transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <Building2 size={16} />
                      {company.industry}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-sm">
                      <Users size={16} />
                      {company.size}
                    </div>
                  </div>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {company.description}
                  </p>

                  <div className="space-y-6">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Milestones</h4>
                    <div className="relative pl-6 space-y-6 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-slate-200">
                      {company.milestones.map((milestone, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[27px] top-1.5 w-2.5 h-2.5 rounded-full bg-brand-primary border-2 border-white shadow-sm" />
                          <div className="text-xs font-bold text-brand-primary mb-1">{milestone.year}</div>
                          <h5 className="font-bold text-slate-900 text-sm">{milestone.title}</h5>
                          <p className="text-xs text-slate-500">{milestone.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-bold text-brand-primary">{company.openRoles}</span>
                      <span className="text-slate-500 ml-1">open roles</span>
                    </div>
                    <Link to="/jobs" className="btn-primary py-2 px-6 text-sm">
                      View Jobs
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;
