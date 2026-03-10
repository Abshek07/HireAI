import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Github, Mail, ArrowRight, CheckCircle2, AlertCircle, User, Briefcase } from 'lucide-react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

const JoinPortal = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('seeker');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setRole } = useAuth();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate('/dashboard');
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Save user profile to Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          fullName: fullName,
          role: selectedRole,
          createdAt: serverTimestamp()
        });
        
        setRole(selectedRole);
        navigate('/dashboard');
      }
    } catch (err: any) {
      if (isLogin) {
        setError("Email or password is incorrect.");
      } else {
        if (err.code === 'auth/email-already-in-use') {
          setError("User already exists. Please sign in.");
        } else {
          setError(err.message);
          console.error("Auth error:", err.code, err.message);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pastel-blue/30 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pastel-pink/30 rounded-full blur-[100px] animate-pulse delay-1000" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold mb-6">
            <Sparkles size={16} />
            <span>Join the Elite 1%</span>
          </div>
          <h1 className="text-5xl font-bold mb-8 leading-tight">
            Unlock Your <br />
            <span className="text-brand-primary">Career Potential.</span>
          </h1>
          
          <div className="space-y-6 mb-10">
            {[
              'Personalized AI Career Roadmap',
              'Exclusive Access to Stealth Roles',
              'Direct Connections to Hiring Managers',
              'AI-Optimized Resume Analysis'
            ].map((benefit, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-pastel-green flex items-center justify-center text-green-600">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-slate-700 font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 p-6 glass rounded-3xl">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i}
                  src={`https://i.pravatar.cc/100?u=${i}`} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover"
                  alt="User"
                />
              ))}
            </div>
            <p className="text-sm text-slate-500">
              <span className="font-bold text-slate-900">50,000+</span> professionals already joined.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass p-10 rounded-[40px] shadow-2xl"
        >
          <h2 className="text-2xl font-bold mb-8">{isLogin ? 'Welcome Back' : 'Create Your Account'}</h2>
          
          <form onSubmit={handleAuth} className="space-y-6">
            {error && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 text-sm flex items-center gap-3">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            {!isLogin && (
              <div className="grid grid-cols-2 gap-4">
                <button 
                  type="button"
                  onClick={() => setSelectedRole('seeker')}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                    selectedRole === 'seeker' ? "border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary" : "border-slate-100 bg-slate-50 hover:bg-slate-100"
                  )}
                >
                  <User size={24} className={selectedRole === 'seeker' ? "text-brand-primary" : "text-slate-400"} />
                  <span className={cn("text-sm font-bold", selectedRole === 'seeker' ? "text-brand-primary" : "text-slate-600")}>Job Seeker</span>
                </button>
                <button 
                  type="button"
                  onClick={() => setSelectedRole('recruiter')}
                  className={cn(
                    "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                    selectedRole === 'recruiter' ? "border-brand-primary bg-brand-primary/5 ring-1 ring-brand-primary" : "border-slate-100 bg-slate-50 hover:bg-slate-100"
                  )}
                >
                  <Briefcase size={24} className={selectedRole === 'recruiter' ? "text-brand-primary" : "text-slate-400"} />
                  <span className={cn("text-sm font-bold", selectedRole === 'recruiter' ? "text-brand-primary" : "text-slate-600")}>Recruiter</span>
                </button>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all font-medium text-sm">
                <Github size={18} />
                GitHub
              </button>
              <button type="button" className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all font-medium text-sm">
                <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
                Google
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute w-full h-px bg-slate-100" />
              <span className="relative bg-white px-4 text-xs text-slate-400 font-bold uppercase tracking-widest">Or with email</span>
            </div>

            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setError(null);
                    }}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 outline-none focus:border-brand-primary/30 transition-all"
                    required
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 outline-none focus:border-brand-primary/30 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);
                  }}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3 outline-none focus:border-brand-primary/30 transition-all"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : (isLogin ? 'Sign In' : 'Join Portal')}
              <ArrowRight size={18} />
            </button>

            <p className="text-center text-sm text-slate-500">
              {isLogin ? "Don't have an account?" : "Already have an account?"} 
              <button 
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError(null);
                }}
                className="text-brand-primary font-bold ml-1"
              >
                {isLogin ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default JoinPortal;
