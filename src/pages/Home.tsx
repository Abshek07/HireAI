import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Brain, Zap, Users, ArrowRight, Loader2 } from 'lucide-react';
import Hero from '../components/Hero';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Job } from '../types';

const Home = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'jobs'),
      orderBy('postedAt', 'desc'),
      limit(3)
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

  return (
    <div className="min-h-screen">
      <Hero />

      {/* AI Matching Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pastel-purple text-purple-700 text-sm font-semibold mb-6">
                <Brain size={16} />
                <span>Neural Matching Engine</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Beyond Keywords. <br />
                <span className="text-brand-primary">True Potential Matching.</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our AI doesn't just look for keywords on your resume. It analyzes your career trajectory, 
                skill depth, and cultural preferences to find roles where you'll actually thrive.
              </p>
              
              <div className="space-y-6">
                {[
                  { icon: <Zap className="text-brand-primary" />, title: 'Instant Analysis', desc: 'Get matched with 100+ relevant roles in seconds.' },
                  { icon: <Users className="text-brand-secondary" />, title: 'Culture Fit', desc: 'We match you with teams that share your values.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-[40px] pastel-gradient p-8 flex items-center justify-center">
                <div className="glass p-8 rounded-3xl shadow-2xl w-full max-w-md">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-brand-primary/20 animate-pulse" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                      <div className="h-3 bg-slate-100 rounded w-1/2" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {[98, 85, 72].map((score, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${score}%` }}
                            transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                            className="h-full bg-brand-primary" 
                          />
                        </div>
                        <span className="text-xs font-bold text-brand-primary">{score}%</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                    <p className="text-sm font-medium text-slate-500">AI Match Success Rate</p>
                    <p className="text-3xl font-bold text-slate-900">94.2%</p>
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-lg animate-bounce duration-[3000ms]">
                <Sparkles className="text-brand-secondary" size={24} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Roles */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">Latest Opportunities</h2>
              <p className="text-slate-500">Hand-picked roles from top-tier companies.</p>
            </div>
            <Link to="/jobs" className="btn-secondary flex items-center gap-2">
              View All Jobs
              <ArrowRight size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="animate-spin text-brand-primary" size={40} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {jobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recruiter Section */}
      <section className="py-24 px-6 bg-brand-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Hiring? Let AI find your <span className="text-pastel-blue">perfect match.</span></h2>
              <p className="text-lg text-white/80 mb-10">
                Stop sifting through hundreds of unqualified resumes. Our neural matching engine 
                delivers the top 1% of talent directly to your dashboard.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-10">
                <div>
                  <div className="text-3xl font-bold mb-1">65%</div>
                  <div className="text-sm text-white/60 uppercase tracking-wider">Faster Hiring</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">90%</div>
                  <div className="text-sm text-white/60 uppercase tracking-wider">Match Accuracy</div>
                </div>
              </div>
              <Link to="/join" className="btn-secondary bg-white text-brand-primary border-none hover:bg-pastel-blue">
                Start Hiring Now
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="glass bg-white/10 border-white/20 p-8 rounded-[40px] rotate-3">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-white/20" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3 bg-white/20 rounded w-1/2" />
                    <div className="h-2 bg-white/10 rounded w-1/4" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold">Candidate #824</span>
                      <span className="text-[10px] bg-pastel-green text-green-800 px-2 py-0.5 rounded-full font-bold">98% MATCH</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-white w-[98%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Talent Network Highlights */}
      <section className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Join Our Talent Network</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Connect with 50,000+ professionals and get exclusive access to unlisted roles.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: 'Alex Chen', role: 'Staff Engineer @ NeuralSync', img: 'https://i.pravatar.cc/150?u=alex' },
              { name: 'Sarah Miller', role: 'Design Lead @ VividFlow', img: 'https://i.pravatar.cc/150?u=sarah' },
              { name: 'James Wilson', role: 'Product Manager @ CloudScale', img: 'https://i.pravatar.cc/150?u=james' },
              { name: 'Elena Rodriguez', role: 'AI Researcher @ OpenAI', img: 'https://i.pravatar.cc/150?u=elena' },
            ].map((person, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass p-6 rounded-3xl flex items-center gap-4 w-full md:w-auto min-w-[300px]"
              >
                <img src={person.img} alt={person.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{person.name}</h4>
                  <p className="text-xs text-slate-500">{person.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/join" className="btn-primary inline-flex items-center gap-2">
              Join the Network
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
