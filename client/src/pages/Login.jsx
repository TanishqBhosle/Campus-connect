import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import Navbar from '../components/layout/Navbar';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const login = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const result = await login(email.trim(), password.trim());
    if (result.success) {
      setSuccess(true);
      const user = useAuthStore.getState().user;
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
      <div className="flex-1 flex items-center justify-center p-6 pt-32">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 w-full max-w-lg relative overflow-hidden"
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 blur-3xl -z-10" />
          
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-slate-50 text-brand-green text-sm font-bold mb-4">
              <Sparkles size={16} />
              Welcome Back
            </div>
            <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-3">Sign In</h2>
            <p className="text-slate-500 text-lg font-medium">Access your personalized dashboard</p>
          </div>
          
          {success && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-6 bg-green-50 border border-green-100 text-brand-green text-center rounded-2xl"
            >
              <div className="text-2xl mb-2">👋</div>
              <div className="font-bold text-lg">Welcome Back!</div>
              <div className="text-sm opacity-80">Logging you in...</div>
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
          
          <form id="loginForm" name="login" onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="loginEmail" className="block text-sm font-bold text-slate-700 mb-2.5 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  id="loginEmail"
                  type="email" 
                  name="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-12"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2.5 ml-1">
                <label htmlFor="loginPassword" className="block text-sm font-bold text-slate-700">Password</label>
                <Link to="/forgot-password" title="Forgot Password" className="text-xs font-bold text-brand-green hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  id="loginPassword"
                  type="password" 
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-12"
                  placeholder="••••••••"
                  required
                />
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
                <>Sign In <ArrowRight size={20} /></>
              )}
            </button>
          </form>
          
          <div className="mt-10 text-center text-slate-500 font-medium">
            New here? <Link to="/register" className="text-brand-green font-extrabold hover:underline">Create an account</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
