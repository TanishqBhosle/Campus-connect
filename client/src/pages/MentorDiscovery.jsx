import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, ExternalLink, Calendar, Sparkles, Filter, CheckCircle2, ArrowRight, Users } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import BookingModal from '../components/dashboard/BookingModal';
import useAuthStore from '../store/useAuthStore';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const GitHubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedInIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

const MentorDiscovery = ({ hideNavbar = false }) => {
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  const { data: mentors, isLoading } = useQuery({
    queryKey: ['mentors'],
    queryFn: async () => {
      const response = await api.get('/mentors');
      return response.data;
    }
  });

  const filteredMentors = mentors?.filter(mentor => 
    mentor.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.collegeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (isLoading) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-500 font-bold animate-pulse">Scanning the mentor network...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {!hideNavbar && <Navbar />}
      
      <div className={`${hideNavbar ? 'pt-8' : 'pt-32'} pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
           <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-4">
                <Sparkles size={16} />
                Expert Guidance
              </div>
              <h1 className="text-5xl font-display font-extrabold text-slate-900 mb-4 tracking-tight">Connect with <span className="gradient-text">Top Mentors</span></h1>
              <p className="text-slate-500 text-lg font-medium leading-relaxed">Personalized 1-on-1 sessions with students from premier institutions to help you navigate your academic future.</p>
           </div>
        </div>
        
        {/* Advanced Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-16">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={22} />
            <input 
              type="text" 
              placeholder="Search by name, skills, or specific college..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[2rem] shadow-sm shadow-slate-100 outline-none transition-all focus:ring-4 focus:ring-brand-green/10 focus:border-brand-green text-lg font-medium"
            />
          </div>
          <button className="px-8 py-5 bg-white border border-slate-200 rounded-[2rem] font-bold text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={20} />
            Skills
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredMentors?.length > 0 ? filteredMentors.map((mentor, i) => (
              <motion.div 
                key={mentor.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="premium-card group hover:scale-[1.02]"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-green/20 to-blue-500/20 flex items-center justify-center text-brand-green font-display font-black text-2xl border border-white shadow-inner">
                      {mentor.user.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-extrabold text-slate-900 group-hover:text-brand-green transition-colors flex items-center gap-2">
                        {mentor.user.name}
                        <CheckCircle2 size={16} className="text-blue-500" />
                      </h3>
                      <p className="text-slate-500 font-bold text-sm">{mentor.collegeName}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 py-1.5 px-3 bg-amber-50 text-amber-600 rounded-full text-xs font-black">
                    <Star size={14} className="fill-amber-500" />
                    {mentor.rating || '5.0'}
                  </div>
                </div>
                
                <div className="mb-8">
                   <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-3">Specialties</p>
                  <div className="flex flex-wrap gap-2">
                    {mentor.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="px-4 py-2 bg-slate-50 text-slate-600 text-xs font-bold rounded-xl border border-slate-100">
                        {skill}
                      </span>
                    ))}
                    {mentor.skills.length > 3 && (
                      <span className="px-3 py-2 bg-white text-slate-400 text-xs font-bold rounded-xl border border-slate-100">
                        +{mentor.skills.length - 3}
                      </span>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-500 text-sm font-medium mb-8 leading-relaxed line-clamp-3 min-h-[4.5rem]">
                  {mentor.bio || "Helping high school students and juniors understand college admissions and career path optimization."}
                </p>
                
                <div className="flex items-center justify-between pt-8 border-t border-slate-50">
                  <div className="flex items-center gap-4">
                    {mentor.linkedIn && <a href={mentor.linkedIn} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:scale-110 transition-all"><LinkedInIcon size={20} /></a>}
                    {mentor.github && <a href={mentor.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center hover:scale-110 transition-all"><GitHubIcon size={20} /></a>}
                  </div>
                  <button 
                    onClick={() => {
                      if (!isAuthenticated) return toast.error('Please login to book a session');
                      setSelectedMentor(mentor);
                      setIsModalOpen(true);
                    }}
                    className="btn-primary py-3 px-6 text-sm flex items-center gap-2 shadow-lg shadow-brand-green/20"
                  >
                    <Calendar size={18} /> Book Session
                  </button>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-32 premium-card">
                 <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Users size={40} className="text-slate-300" />
                 </div>
                 <h3 className="text-2xl font-display font-extrabold text-slate-900 mb-2">No mentors found</h3>
                 <p className="text-slate-500 font-medium mb-8">We're expanding our network. Check back soon!</p>
                 <Link to="/register" className="inline-flex items-center gap-2 btn-secondary py-3 px-8 font-bold">
                    Become a Mentor <ArrowRight size={18} />
                 </Link>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {selectedMentor && (
        <BookingModal 
          mentor={selectedMentor} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default MentorDiscovery;
