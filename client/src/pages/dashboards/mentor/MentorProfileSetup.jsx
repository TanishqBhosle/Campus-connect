import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { User, Save, Loader2, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuthStore from '../../../store/useAuthStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const MentorProfileSetup = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    collegeName: '',
    year: '',
    bio: '',
    skills: '',
    linkedIn: '',
    github: ''
  });
  const [success, setSuccess] = useState(false);

  const { token } = useAuthStore();

  const { data: profile, isLoading } = useQuery({
    queryKey: ['mentor-profile'],
    queryFn: async () => {
      const response = await axios.get(`${API_URL}/mentors/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    }
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        collegeName: profile.collegeName || '',
        year: profile.year || '',
        bio: profile.bio || '',
        skills: profile.skills?.join(', ') || '',
        linkedIn: profile.linkedIn || '',
        github: profile.github || ''
      });
    }
  }, [profile]);

  const updateProfile = useMutation({
    mutationFn: async (data) => {
      const response = await axios.put(`${API_URL}/mentors/profile`, {
        ...data,
        skills: data.skills.split(',').map(s => s.trim()).filter(s => s !== ''),
        year: parseInt(data.year)
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['mentor-profile']);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile.mutate(formData);
  };

  if (isLoading) return <div className="p-8 animate-pulse text-slate-400">Loading profile data...</div>;

  return (
    <div className="p-8 max-w-4xl">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900">Mentor Profile</h1>
        <p className="text-slate-500 mt-1">Keep your information updated to attract more students.</p>
      </header>

      {success && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center gap-3"
        >
          <CheckCircle size={20} />
          Profile updated successfully!
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">College Name</label>
            <input 
              type="text" 
              value={formData.collegeName}
              onChange={(e) => setFormData({...formData, collegeName: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
              placeholder="e.g. IIT Delhi"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Year of Study</label>
            <input 
              type="number" 
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
              placeholder="e.g. 3"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Skills (comma separated)</label>
          <input 
            type="text" 
            value={formData.skills}
            onChange={(e) => setFormData({...formData, skills: e.target.value})}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
            placeholder="e.g. React, Node.js, AI, Problem Solving"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Bio / Description</label>
          <textarea 
            value={formData.bio}
            onChange={(e) => setFormData({...formData, bio: e.target.value})}
            rows={4}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
            placeholder="Share your experience and how you can help students..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">LinkedIn URL</label>
            <input 
              type="url" 
              value={formData.linkedIn}
              onChange={(e) => setFormData({...formData, linkedIn: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
              placeholder="https://linkedin.com/in/yourprofile"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">GitHub URL</label>
            <input 
              type="url" 
              value={formData.github}
              onChange={(e) => setFormData({...formData, github: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-green/20 outline-none"
              placeholder="https://github.com/yourprofile"
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button 
            type="submit" 
            disabled={updateProfile.isLoading}
            className="btn-primary flex items-center gap-2 px-10"
          >
            {updateProfile.isLoading ? <Loader2 className="animate-spin" /> : <><Save size={20} /> Save Profile</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MentorProfileSetup;
