import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, ExternalLink, Bookmark, Info, Sparkles, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const YoutubeIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const ExploreColleges = ({ hideNavbar = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuthStore();

  const { data: colleges, isLoading } = useQuery({
    queryKey: ['colleges'],
    queryFn: async () => {
      const response = await api.get('/colleges');
      return response.data;
    }
  });

  const handleSave = async (collegeId) => {
    if (!user) return toast.error('Please login to save colleges');
    try {
      await api.post('/colleges/save', { collegeId });
      toast.success('College added to your saved list!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save college');
    }
  };

  const filteredColleges = colleges?.filter(college => 
    college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    college.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-500 font-bold animate-pulse">Fetching premium institutions...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {!hideNavbar && <Navbar />}
      
      <div className={`${hideNavbar ? 'pt-8' : 'pt-32'} pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-green-50 text-brand-green text-sm font-bold mb-4">
              <Sparkles size={16} />
              Curated Opportunities
            </div>
            <h1 className="text-5xl font-display font-extrabold text-slate-900 mb-4 tracking-tight">Explore <span className="gradient-text">Future-Ready</span> Colleges</h1>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">Discover institutions focusing on industry-ready skills, practical coding, and real-world innovation.</p>
          </div>
        </div>
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-16">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={22} />
            <input 
              type="text" 
              placeholder="Search by college name, city, or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[2rem] shadow-sm shadow-slate-100 outline-none transition-all focus:ring-4 focus:ring-brand-green/10 focus:border-brand-green text-lg font-medium"
            />
          </div>
          <button className="px-8 py-5 bg-white border border-slate-200 rounded-[2rem] font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <SlidersHorizontal size={20} />
            Filters
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <AnimatePresence mode='popLayout'>
            {filteredColleges?.map((college, i) => (
              <motion.div 
                key={college.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="premium-card group flex flex-col md:flex-row h-full p-0 overflow-hidden"
              >
                <div className="md:w-2/5 relative overflow-hidden h-64 md:h-auto">
                  <div className="absolute top-5 right-5 z-20">
                     <button 
                      onClick={() => handleSave(college.id)}
                      className="p-3.5 bg-white/90 backdrop-blur-md rounded-[1.25rem] text-slate-400 hover:text-brand-green shadow-xl transition-all hover:scale-110 active:scale-95"
                     >
                       <Bookmark size={20} />
                     </button>
                  </div>
                  <img 
                    src={college.image} 
                    alt={college.name} 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                     <Link to={`/colleges/${college.id}`} className="text-white flex items-center gap-2 font-bold translate-y-4 group-hover:translate-y-0 transition-transform">
                        Explore Institution <Info size={18} />
                     </Link>
                  </div>
                </div>
                
                <div className="p-8 md:w-3/5 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex items-center gap-2 text-brand-green text-xs font-bold uppercase tracking-[0.15em] mb-4">
                      <MapPin size={14} className="animate-bounce" />
                      {college.location}
                    </div>
                    <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-4 group-hover:text-brand-green transition-colors leading-tight">{college.name}</h3>
                    <p className="text-slate-500 text-sm font-medium mb-6 leading-relaxed line-clamp-3">{college.description}</p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-50">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <span className="block text-[10px] text-slate-400 uppercase font-black tracking-[0.2em] mb-1">Annual Tuition</span>
                        <span className="text-slate-900 text-lg font-extrabold tracking-tight">{college.fees}</span>
                      </div>
                      <div className="flex gap-3">
                         {college.youtube && (
                           <a href={college.youtube} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
                              <YoutubeIcon size={22} />
                           </a>
                         )}
                         <a href={college.website} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-green-50 text-brand-green flex items-center justify-center hover:bg-brand-green hover:text-white transition-all shadow-sm">
                            <ExternalLink size={22} />
                         </a>
                      </div>
                    </div>
                    
                    <Link 
                      to={`/colleges/${college.id}`}
                      className="w-full flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-brand-green transition-all shadow-xl shadow-slate-100 hover:shadow-brand-green/20 group-hover:translate-y-0"
                    >
                      View Detailed Roadmap <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredColleges?.length === 0 && (
          <div className="text-center py-32">
             <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search size={40} className="text-slate-300" />
             </div>
             <h3 className="text-2xl font-bold text-slate-900 mb-2">No colleges found</h3>
             <p className="text-slate-500 font-medium">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreColleges;
