import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  ExternalLink, 
  ArrowLeft, 
  CheckCircle2, 
  Target, 
  Layers, 
  Rocket,
  Sparkles,
  Zap,
  Globe,
  Share2,
  ArrowRight
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';

const YoutubeIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const CollegeDetail = () => {
  const { id } = useParams();

  const { data: college, isLoading } = useQuery({
    queryKey: ['college', id],
    queryFn: async () => {
      const response = await api.get(`/colleges/${id}`);
      return response.data;
    }
  });

  if (isLoading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-500 font-bold animate-pulse">Building the institutional profile...</p>
    </div>
  );

  if (!college) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
       <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Institution not found</h1>
       <Link to="/colleges" className="btn-primary">Return to Explorer</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Premium Hero Header */}
      <div className="relative h-[70vh] min-h-[600px] overflow-hidden group">
        <motion.img 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          src={college.image} 
          alt={college.name} 
          className="w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-slate-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/60 via-transparent to-transparent hidden md:block" />
        
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/colleges" className="inline-flex items-center gap-2 text-white/80 hover:text-white font-bold mb-10 transition-all bg-black/20 backdrop-blur-md py-2.5 px-5 rounded-full border border-white/10 hover:bg-black/40">
              <ArrowLeft size={18} /> Back to Explorer
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
              <div className="max-w-3xl">
                <div className="flex items-center gap-3 text-brand-green font-display font-black uppercase tracking-[0.3em] text-sm mb-6">
                  <div className="w-8 h-px bg-brand-green" />
                  <MapPin size={16} className="animate-bounce" />
                  {college.location}
                </div>
                <h1 className="text-6xl md:text-8xl font-display font-extrabold text-white mb-6 leading-[0.9] tracking-tighter drop-shadow-2xl">
                  {college.name.split(' ').map((word, i) => (
                    <span key={i} className={i % 2 !== 0 ? 'gradient-text' : ''}>{word} </span>
                  ))}
                </h1>
                <p className="text-xl md:text-2xl text-slate-100/90 font-medium max-w-2xl leading-relaxed drop-shadow-lg">
                   {college.description}
                </p>
              </div>
              
              <div className="flex flex-col gap-4 min-w-[200px]">
                <a href={college.website} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center justify-center gap-3 py-4.5 px-10 text-lg shadow-2xl shadow-brand-green/30">
                  Visit Campus <Globe size={20} />
                </a>
                <div className="flex gap-4">
                  {college.youtube && (
                    <a href={college.youtube} target="_blank" rel="noopener noreferrer" className="flex-1 p-4.5 bg-red-500 text-white rounded-[1.5rem] hover:bg-red-600 transition-all shadow-xl shadow-red-500/20 flex items-center justify-center">
                      <YoutubeIcon size={24} />
                    </a>
                  )}
                  <button className="flex-1 p-4.5 bg-white text-slate-900 rounded-[1.5rem] hover:bg-slate-100 transition-all shadow-xl flex items-center justify-center">
                    <Share2 size={24} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-20">
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-6">
                 <Rocket size={14} className="text-brand-green" />
                 Academic Philosophy
              </div>
              <h2 className="text-4xl font-display font-extrabold text-slate-900 mb-10 leading-tight">
                 Redefining the <span className="gradient-text">Future</span> of Learning
              </h2>
              <div className="prose prose-slate max-w-none text-xl text-slate-500 leading-relaxed font-medium space-y-6">
                <p>
                  At {college.name}, we've dismantled the traditional ivory tower to create a learning ecosystem that mirrors the dynamic world of modern technology. Our approach is rooted in <strong>applied innovation</strong>—where theory meets real-world execution.
                </p>
                <div className="p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 border-l-brand-green border-l-8 italic relative">
                   <div className="absolute top-8 right-8 opacity-10">
                      <Zap size={60} className="text-brand-green" />
                   </div>
                   "We don't just teach software; we teach students how to be the architects of the next digital era. Every line of code written here is a step towards a global solution."
                </div>
                <p>
                  Our curriculum is fluid, constantly iterating alongside industry leaders to ensure that by the time you graduate, your skills aren't just relevant—they're sought after.
                </p>
              </div>
            </motion.section>

            <motion.section
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-[0.2em] mb-10">
                 <Layers size={14} className="text-brand-green" />
                 Institutional Pillars
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {college.highlights?.map((highlight, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 bg-white rounded-[2rem] border border-slate-100 flex gap-5 group hover:border-brand-green/30 hover:shadow-2xl hover:shadow-slate-100 transition-all duration-500"
                  >
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                       <CheckCircle2 className="text-brand-green" size={24} />
                    </div>
                    <span className="font-display font-extrabold text-slate-800 text-lg leading-snug">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group"
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-green/20 blur-3xl rounded-full" />
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-extrabold mb-8 flex items-center gap-3">
                  <Target className="text-brand-green" /> Ideal Candidate
                </h3>
                <p className="text-slate-300 text-lg font-medium leading-relaxed mb-10 opacity-90">
                  {college.targetStudents}
                </p>
                <div className="pt-10 border-t border-slate-800">
                  <div className="flex items-center gap-2 text-brand-green text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                     <Sparkles size={14} />
                     Tuition Investment
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-display font-black text-white tracking-tighter">{college.fees}</span>
                    <span className="text-slate-500 font-bold">/year</span>
                  </div>
                  <p className="text-slate-500 text-xs mt-4 font-medium leading-relaxed">Includes all high-performance hardware, cloud credits, and private mentorship access.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 group overflow-hidden relative"
            >
              <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-6">Need Insider Info?</h3>
              <p className="text-slate-500 text-lg font-medium mb-10 leading-relaxed">
                Connect with verified students from <span className="text-brand-green font-bold">{college.name}</span> to get the unfiltered perspective on campus life and career support.
              </p>
              <Link to="/mentors" className="btn-secondary w-full py-4 text-center font-bold flex items-center justify-center gap-2 group-hover:bg-slate-900 group-hover:text-white transition-all">
                Talk to a Mentor <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeDetail;
