import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, DollarSign, Sparkles, ArrowRight, CheckCircle2, Loader2, Briefcase } from 'lucide-react';
import { Job } from '../types';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';

interface JobCardProps {
  job: Job;
  index: number;
}

const JobCard: React.FC<JobCardProps> = ({ job, index }) => {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const handleApply = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      navigate('/join');
      return;
    }

    if (role !== 'seeker') {
      alert("Only job seekers can apply for jobs.");
      return;
    }

    setIsApplying(true);
    try {
      // Create application
      await addDoc(collection(db, 'applications'), {
        jobId: job.id,
        seekerId: user.uid,
        recruiterId: job.recruiterId,
        status: 'pending',
        appliedAt: serverTimestamp(),
        jobTitle: job.title,
        companyName: job.company
      });

      // Update job applicants count
      const jobRef = doc(db, 'jobs', job.id);
      await updateDoc(jobRef, {
        applicantsCount: increment(1)
      });

      setHasApplied(true);
    } catch (error) {
      console.error("Error applying for job:", error);
    } finally {
      setIsApplying(false);
    }
  };

  const formatDate = (date: any) => {
    if (!date) return 'Just now';
    if (typeof date === 'string') return date;
    if (date.toDate) return date.toDate().toLocaleDateString();
    return 'Recently';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white p-6 rounded-3xl border border-slate-100 hover:border-brand-primary/20 hover:shadow-xl hover:shadow-brand-primary/5 transition-all cursor-pointer"
    >
      {job.aiMatchScore && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-pastel-green text-green-700 text-xs font-bold">
          <Sparkles size={12} />
          {job.aiMatchScore}% Match
        </div>
      )}

      <div className="flex items-start gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100 overflow-hidden">
          {job.logo ? (
            <img
              src={job.logo}
              alt={job.company}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <Briefcase className="text-slate-300" size={24} />
          )}
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-primary transition-colors">
            {job.title}
          </h3>
          <p className="text-slate-500 font-medium">{job.company}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <MapPin size={16} className="text-slate-400" />
          {job.location}
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <Clock size={16} className="text-slate-400" />
          {formatDate(job.postedAt)}
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <DollarSign size={16} className="text-slate-400" />
          {job.salary}
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <div className={cn(
            "w-2 h-2 rounded-full",
            job.type === 'Full-time' ? "bg-blue-400" : "bg-orange-400"
          )} />
          {job.type}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {job.tags.map(tag => (
          <span key={tag} className="px-3 py-1 rounded-lg bg-slate-50 text-slate-600 text-xs font-medium">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
        <button className="text-brand-primary font-semibold text-sm flex items-center gap-1 group/btn">
          View Details
          <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
        </button>
        <button 
          onClick={handleApply}
          disabled={isApplying || hasApplied}
          className={cn(
            "btn-primary py-2 px-5 text-sm flex items-center gap-2",
            hasApplied && "bg-green-500 hover:bg-green-600 border-none"
          )}
        >
          {isApplying ? (
            <Loader2 size={16} className="animate-spin" />
          ) : hasApplied ? (
            <>
              <CheckCircle2 size={16} />
              Applied
            </>
          ) : (
            'Apply Now'
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default JobCard;
