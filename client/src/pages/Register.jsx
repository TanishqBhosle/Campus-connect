import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2, GraduationCap, Users, Sparkles } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import Navbar from '../components/layout/Navbar';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT'
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const register = useAuthStore(state => state.register);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const result = await register({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password.trim(),
    });

    if (result.success) {
      setSuccess(true);
      const user = useAuthStore.getState().user;
      // Delay navigation to allow browser to trigger "Save Password" prompt
      setTimeout(() => {
        navigate(`/${user.role.toLowerCase()}`);
      }, 1500);
    } else {
      setError(result.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 pt-32 pb-16">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 w-full max-w-xl relative overflow-hidden"
        >
          <div className="text-center mb-10">
             <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-slate-50 text-brand-green text-sm font-bold mb-4">
              <Sparkles size={16} />
              Join the Community
            </div>
            <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-3">Create Account</h2>
            <p className="text-slate-500 text-lg font-medium">Start your journey with CollegeConnect</p>
          </div>
          
          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-6 bg-green-50 border border-green-100 text-brand-green text-center rounded-2xl"
            >
              <div className="text-2xl mb-2">🎉</div>
              <div className="font-bold text-lg">Registration Successful!</div>
              <div className="text-sm opacity-80">Redirecting you to your dashboard...</div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-2xl flex items-center gap-3"
            >
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              {error}
            </motion.div>
          )}
          
          <form id="registerForm" name="register" onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-bold text-slate-700 mb-2.5 ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    id="fullName"
                    type="text" 
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="input-field pl-12"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="emailAddress" className="block text-sm font-bold text-slate-700 mb-2.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    id="emailAddress"
                    type="email" 
                    name="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="input-field pl-12"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-slate-700 mb-2.5 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  id="password"
                  type="password" 
                  name="password"
                  autoComplete="new-password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="input-field pl-12"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Register As</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'STUDENT'})}
                  className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                    formData.role === 'STUDENT' 
                      ? 'border-brand-green bg-green-50/50 text-brand-green shadow-md shadow-green-100' 
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                  }`}
                >
                  <GraduationCap size={24} />
                  <span className="font-bold">Student</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'MENTOR'})}
                  className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                    formData.role === 'MENTOR' 
                      ? 'border-brand-green bg-green-50/50 text-brand-green shadow-md shadow-green-100' 
                      : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                  }`}
                >
                  <Users size={24} />
                  <span className="font-bold">Mentor</span>
                </button>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-3 py-4.5 text-lg shadow-xl shadow-brand-green/20"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>Create Account <ArrowRight size={20} /></>
              )}
            </button>
          </form>
          
          <div className="mt-10 text-center text-slate-500 font-medium">
            Already have an account? <Link to="/login" className="text-brand-green font-extrabold hover:underline">Sign in</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
