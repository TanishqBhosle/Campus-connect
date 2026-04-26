import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Bookmark, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useAuthStore from '../../../store/useAuthStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const SavedColleges = () => {
  const token = useAuthStore(state => state.token);

  const { data: saved, isLoading } = useQuery({
    queryKey: ['saved-colleges'],
    queryFn: async () => {
      const response = await axios.get(`${API_URL}/colleges/saved`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    }
  });

  if (isLoading) return <div className="p-8 animate-pulse text-slate-400">Loading saved colleges...</div>;

  return (
    <div className="p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900">Saved Colleges</h1>
        <p className="text-slate-500 mt-1">Shortlist the institutions that align with your career goals.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {saved?.length > 0 ? saved.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group"
          >
            <div className="h-40 relative">
              <img src={item.college.image} className="w-full h-full object-cover" alt={item.college.name} />
              <div className="absolute top-4 right-4 p-2 bg-white rounded-xl text-brand-green shadow-lg">
                <Bookmark className="fill-brand-green" size={20} />
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-brand-green text-[10px] font-bold uppercase tracking-widest mb-2">
                <MapPin size={12} /> {item.college.location}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.college.name}</h3>
              <div className="flex items-center justify-between">
                <Link to={`/colleges/${item.college.id}`} className="flex items-center gap-2 text-slate-600 font-bold text-sm hover:text-brand-green transition-colors">
                  View Detail <ArrowRight size={16} />
                </Link>
                <a href={item.college.website} target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-50 rounded-lg hover:bg-green-50 text-slate-400 hover:text-brand-green transition-all">
                  <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
             <Bookmark className="mx-auto mb-4 text-slate-200" size={64} />
             <h3 className="text-lg font-bold text-slate-900">Your list is empty</h3>
             <p className="text-slate-500 mt-2 mb-8">Start exploring colleges and save the ones you love.</p>
             <Link to="/colleges" className="btn-primary py-3 px-8">Explore Colleges</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedColleges;
