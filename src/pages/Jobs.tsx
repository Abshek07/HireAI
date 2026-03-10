import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Filter, SlidersHorizontal, Sparkles, Loader2 } from 'lucide-react';
import JobCard from '../components/JobCard';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Job } from '../types';

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'jobs'),
      orderBy('postedAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const jobsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
      setJobs(jobsData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching jobs:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
    job.location.toLowerCase().includes(locationQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Next Role</h1>
          <p className="text-slate-500">Explore thousands of opportunities powered by AI matching.</p>
        </div>

        {/* Filters & Search */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-3 space-y-6">
            <div className="glass p-2 rounded-2xl flex flex-col md:flex-row items-center gap-2 shadow-lg">
              <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
                <Search className="text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Job title, keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none w-full text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <div className="hidden md:block w-px h-8 bg-slate-200" />
              <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
                <MapPin className="text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Location..."
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  className="bg-transparent border-none outline-none w-full text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <button className="btn-primary w-full md:w-auto">
                Search
              </button>
            </div>

            {/* Results */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="animate-spin text-brand-primary" size={40} />
              </div>
            ) : filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredJobs.map((job, i) => (
                  <JobCard key={job.id} job={job} index={i} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 glass rounded-3xl">
                <p className="text-slate-500">No jobs found matching your criteria.</p>
              </div>
            )}
            
            {/* Pagination Placeholder */}
            {filteredJobs.length > 0 && (
              <div className="flex justify-center mt-12">
                <button className="btn-secondary">Load More Jobs</button>
              </div>
            )}
          </div>

          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-6 rounded-3xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                <button className="text-brand-primary text-sm font-semibold">Reset</button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Job Type</h4>
                  <div className="space-y-3">
                    {['Full-time', 'Part-time', 'Contract', 'Remote'].map(type => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded border-slate-200 text-brand-primary focus:ring-brand-primary" />
                        <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Salary Range</h4>
                  <div className="space-y-3">
                    {['$50k - $100k', '$100k - $150k', '$150k - $200k', '$200k+'].map(range => (
                      <label key={range} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded border-slate-200 text-brand-primary focus:ring-brand-primary" />
                        <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <div className="p-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/10">
                    <div className="flex items-center gap-2 text-brand-primary font-bold text-sm mb-2">
                      <Sparkles size={16} />
                      AI Insights
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Based on your profile, you are a strong match for **Senior AI Engineer** roles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
