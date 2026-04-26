import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Star, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden mesh-gradient">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-brand-green/10 blur-[180px] rounded-full -translate-y-1/2 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-emerald-200/20 blur-[150px] rounded-full translate-y-1/3 -translate-x-1/4 -z-10" />
      
      {/* Floating Shapes */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-20 h-20 bg-white/40 backdrop-blur-md rounded-3xl border border-white/20 hidden lg:block shadow-xl"
      />
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-10 w-24 h-24 bg-brand-green/20 backdrop-blur-md rounded-full border border-white/20 hidden lg:block shadow-xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 py-2 px-5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/50 text-slate-800 text-sm font-bold mb-10 shadow-xl shadow-slate-200/20">
              <span className="flex h-2 w-2 rounded-full bg-brand-green animate-ping" />
              <Sparkles className="text-brand-green" size={16} />
              <span className="tracking-wide">India's Most Trusted College Discovery Platform</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-display font-black text-slate-900 mb-10 leading-[1.05] tracking-tight">
              Unlock Your <span className="gradient-text">Dream College</span> <br />
              With Direct Mentorship.
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-500 max-w-3xl mx-auto mb-14 leading-relaxed font-medium">
              Don't just apply. Get the inside track from seniors at top-tier institutions. Real insights, verified data, and zero confusion.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <Link to="/register" className="btn-primary group px-12 py-6 text-xl flex items-center gap-3">
                Start Your Journey
                <ArrowRight className="group-hover:translate-x-2 transition-transform duration-300" size={24} />
              </Link>

            </div>
          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default Hero;
