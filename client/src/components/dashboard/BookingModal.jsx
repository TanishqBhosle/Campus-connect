import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MessageSquare, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import api from '../../api/axios';
import useAuthStore from '../../store/useAuthStore';
import toast from 'react-hot-toast';

const BookingModal = ({ mentor, isOpen, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await api.post('/bookings', {
        mentorId: mentor.id,
        date,
        time,
        notes
      });
      
      setSuccess(true);
      toast.success('Session request sent successfully!');
      setTimeout(() => {
        onClose();
        setTimeout(() => setSuccess(false), 300);
      }, 2500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book session. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl relative z-10"
          >
            <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-brand-green/10 text-brand-green rounded-xl flex items-center justify-center">
                    <Calendar size={20} />
                 </div>
                 <h2 className="text-xl font-display font-extrabold text-slate-900">Book Mentorship</h2>
              </div>
              <button onClick={onClose} className="p-3 hover:bg-white hover:shadow-md rounded-2xl transition-all text-slate-400">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-10">
              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-50 text-brand-green rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <CheckCircle2 size={48} className="animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-display font-extrabold text-slate-900 mb-4">Request Sent!</h3>
                  <p className="text-slate-500 text-lg font-medium">Wait for <span className="text-brand-green font-bold">{mentor.user.name}</span> to confirm the slot.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleBooking} className="space-y-8">
                  <div className="flex items-center gap-5 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                       <Sparkles size={60} />
                    </div>
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-display font-black text-brand-green text-xl shadow-sm border border-slate-200/50">
                      {mentor.user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-display font-extrabold text-slate-900 text-lg leading-tight">{mentor.user.name}</p>
                      <p className="text-xs font-black text-brand-green uppercase tracking-[0.15em] mt-1">{mentor.collegeName}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Preferred Date</label>
                      <div className="relative group">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={20} />
                        <input 
                          type="date" 
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="input-field pl-12 py-4"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Session Time</label>
                      <div className="relative group">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-green transition-colors" size={20} />
                        <input 
                          type="time" 
                          required
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="input-field pl-12 py-4"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-3 ml-1">Notes for Mentor</label>
                    <div className="relative group">
                      <MessageSquare className="absolute left-4 top-4 text-slate-400 group-focus-within:text-brand-green transition-colors" size={20} />
                      <textarea 
                        rows="4"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="input-field pl-12 py-4 resize-none"
                        placeholder="Briefly describe what you'd like to discuss (e.g., application review, life at campus, etc.)"
                      ></textarea>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center gap-3 py-5 text-lg shadow-xl shadow-brand-green/20"
                  >
                    {loading ? <Loader2 className="animate-spin" size={24} /> : <>Send Booking Request <Sparkles size={20} /></>}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
