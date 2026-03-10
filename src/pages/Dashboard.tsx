import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { Sparkles, Briefcase, TrendingUp, CheckCircle2, Users, FileText, PlusCircle, ArrowRight, Loader2 } from 'lucide-react';
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Job } from '../types';
import JobCard from '../components/JobCard';

const Dashboard = () => {
  const { user, role } = useAuth();
  const isRecruiter = role === 'recruiter';
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    let unsubscribe: () => void;

    if (isRecruiter) {
      const q = query(
        collection(db, 'jobs'),
        where('recruiterId', '==', user.uid),
        orderBy('postedAt', 'desc')
      );
      unsubscribe = onSnapshot(q, (snapshot) => {
        const jobsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
        setJobs(jobsData);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching jobs:", error);
        setLoading(false);
      });
    } else {
      const q = query(
        collection(db, 'applications'),
        where('seekerId', '==', user.uid),
        orderBy('appliedAt', 'desc')
      );
      unsubscribe = onSnapshot(q, (snapshot) => {
        const appsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setApplications(appsData);
        setLoading(false);
      }, (error) => {
        console.error("Error fetching applications:", error);
        setLoading(false);
      });
    }

    return () => unsubscribe && unsubscribe();
  }, [user, isRecruiter]);

  const handlePostJob = async () => {
    if (!user) return;
    
    // Simple demo job posting
    try {
      const newJob = {
        recruiterId: user.uid,
        title: "Senior AI Engineer",
        company: "HireAI Tech",
        location: "San Francisco, CA",
        type: "Full-time",
        salary: "$180k - $240k",
        description: "We are looking for a Senior AI Engineer to join our growing team...",
        tags: ["React", "Node.js", "Python", "LLMs"],
        postedAt: serverTimestamp(),
        applicantsCount: 0
      };
      await addDoc(collection(db, 'jobs'), newJob);
    } catch (error) {
      console.error("Error posting job:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-primary" size={40} />
      </div>
    );
  }

  const SeekerDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { label: 'Applications', value: applications.length.toString(), icon: <Briefcase className="text-brand-primary" /> },
          { label: 'Profile Views', value: '85', icon: <TrendingUp className="text-brand-secondary" /> },
          { label: 'Interviews', value: applications.filter(a => a.status === 'interviewing').length.toString(), icon: <CheckCircle2 className="text-green-500" /> },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold">Your Applications</h2>
          {applications.length > 0 ? (
            <div className="space-y-4">
              {applications.map((app, i) => (
                <div key={app.id} className="glass p-6 rounded-3xl flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-brand-primary">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{app.jobTitle}</h3>
                      <p className="text-xs text-slate-500">{app.companyName} • Applied on {new Date(app.appliedAt?.toDate()).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      app.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      app.status === 'interviewing' ? 'bg-blue-100 text-blue-700' :
                      app.status === 'accepted' ? 'bg-green-100 text-green-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 glass rounded-3xl">
              <p className="text-slate-500">You haven't applied to any jobs yet.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="glass p-8 rounded-[40px] border border-brand-primary/10">
            <div className="flex items-center gap-2 text-brand-primary font-bold mb-4">
              <Sparkles size={20} />
              AI Career Insights
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              Your profile matches 94% of the requirements for "Senior AI Engineer" roles in San Francisco. 
              Consider adding "Kubernetes" to your skills to increase visibility.
            </p>
            <button className="btn-primary w-full py-3 text-sm">
              Optimize Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );

  const RecruiterDashboard = () => (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          { label: 'Active Jobs', value: jobs.length.toString(), icon: <Briefcase className="text-brand-primary" /> },
          { label: 'Total Applicants', value: jobs.reduce((acc, job) => acc + (job.applicantsCount || 0), 0).toString(), icon: <Users className="text-brand-secondary" /> },
          { label: 'Interviews Set', value: '8', icon: <CheckCircle2 className="text-green-500" /> },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-3xl flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center">
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Active Postings</h2>
            <button onClick={handlePostJob} className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
              <PlusCircle size={18} />
              Post New Job
            </button>
          </div>
          <div className="space-y-4">
            {jobs.length > 0 ? (
              jobs.map((job, i) => (
                <div key={job.id} className="glass p-6 rounded-3xl flex items-center justify-between group hover:border-brand-primary/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-brand-primary">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{job.title}</h3>
                      <p className="text-xs text-slate-500">{job.location} • {job.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-center">
                      <div className="text-lg font-bold text-slate-900">{job.applicantsCount || 0}</div>
                      <div className="text-[10px] text-slate-500 uppercase font-bold">Applicants</div>
                    </div>
                    <button className="text-brand-primary font-bold text-sm flex items-center gap-1 group/btn">
                      Manage
                      <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 glass rounded-3xl">
                <p className="text-slate-500">You haven't posted any jobs yet.</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="glass p-8 rounded-[40px] border border-brand-secondary/10">
            <div className="flex items-center gap-2 text-brand-secondary font-bold mb-4">
              <Sparkles size={20} />
              AI Sourcing Pro
            </div>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              We've found 15 new candidates that match your "Senior AI Engineer" role with over 90% accuracy.
            </p>
            <button className="btn-primary bg-brand-secondary border-none w-full py-3 text-sm">
              Review Candidates
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider mb-3">
              {isRecruiter ? 'Recruiter Portal' : 'Candidate Portal'}
            </div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.email?.split('@')[0]}!</h1>
            <p className="text-slate-500">
              {isRecruiter 
                ? "Manage your listings and find the best talent with AI." 
                : "Here's what's happening with your job search today."}
            </p>
          </div>
        </motion.div>

        {isRecruiter ? <RecruiterDashboard /> : <SeekerDashboard />}
      </div>
    </div>
  );
};

export default Dashboard;
