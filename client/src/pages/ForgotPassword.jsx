import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setIsSubmitted(true);
      toast.success('Reset link sent to your email!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send reset link');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-slate-100 p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <ShieldCheck size={120} />
        </div>

        {!isSubmitted ? (
          <>
            <header className="mb-10 text-center relative z-10">
              <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-bold mb-6">
                 <Sparkles size={14} />
                 Account Security
              </div>
              <h1 className="text-4xl font-display font-extrabold text-slate-900 mb-4 tracking-tight">Forgot <span className="gradient-text">Password?</span></h1>
              <p className="text-slate-500 font-medium leading-relaxed">No worries! Enter your email below and we'll send you a link to reset your password.</p>
            </header>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={20} />
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl outline-none focus:bg-white focus:border-brand-green/20 focus:ring-4 focus:ring-brand-green/5 transition-all font-medium"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-5 bg-brand-green text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand-green/20 hover:bg-brand-dark transition-all active:scale-95 disabled:opacity-50"
              >
                {isLoading ? 'Sending Link...' : 'Send Reset Link'}
              </button>
            </form>
          </>
        ) : (
          <div className="text-center py-10">
             <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <ShieldCheck size={40} className="text-brand-green" />
             </div>
             <h2 className="text-3xl font-display font-extrabold text-slate-900 mb-4">Check your <span className="gradient-text">Email</span></h2>
             <p className="text-slate-500 font-medium leading-relaxed mb-10">
                We have sent a password reset link to <br/>
                <span className="font-bold text-slate-900">{email}</span>.
             </p>
             <Link to="/login" className="btn-secondary w-full py-4 flex items-center justify-center gap-2">
                <ArrowLeft size={18} /> Back to Sign In
             </Link>
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-slate-50 text-center">
           <Link to="/login" className="text-slate-400 hover:text-brand-green font-bold text-sm flex items-center justify-center gap-2 transition-colors">
              <ArrowLeft size={16} /> Back to Sign In
           </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
