import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, LogOut, LayoutDashboard, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../store/useAuthStore';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="group flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-lg shadow-brand-green/20 group-hover:rotate-12 transition-transform">
                <span className="text-white font-display font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-display font-bold tracking-tight">
                College<span className="text-brand-green">Connect</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">

            
            <div className="h-6 w-[1px] bg-slate-200" />

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link 
                  to={`/${user.role.toLowerCase()}`} 
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 text-slate-900 font-bold hover:bg-brand-green hover:text-white transition-all shadow-sm hover:shadow-md"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                <button 
                  onClick={logout}
                  className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <Link to="/login" className="text-slate-600 hover:text-brand-green font-bold transition-colors">Sign In</Link>
                <Link to="/register" className="btn-primary">
                  Get Started
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
             <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">

              {isAuthenticated ? (
                 <Link to={`/${user.role.toLowerCase()}`} className="block px-4 py-3 text-brand-green font-bold">Dashboard</Link>
              ) : (
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Link to="/login" className="px-4 py-3 text-center text-slate-600 font-bold border border-slate-200 rounded-xl">Login</Link>
                  <Link to="/register" className="px-4 py-3 text-center bg-brand-green text-white font-bold rounded-xl">Join</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
