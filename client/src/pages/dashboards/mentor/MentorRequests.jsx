import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../../api/axios';
import { Check, X, Clock, User, AlertCircle, MessageSquare, Sparkles, Calendar, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../../../store/useAuthStore';
import toast from 'react-hot-toast';
import ChatWindow from '../../../components/dashboard/ChatWindow';

const MentorRequests = () => {
  const queryClient = useQueryClient();
  const [activeChat, setActiveChat] = useState(null);

  const { data: requests, isLoading, isError, error } = useQuery({
    queryKey: ['mentor-requests'],
    queryFn: async () => {
      const response = await api.get('/bookings/mentor');
      return response.data;
    }
  });

  const updateStatus = useMutation({
    mutationFn: async ({ bookingId, status }) => {
      const response = await api.patch(`/bookings/${bookingId}/status`, { status });
      return response.data;
    },
    onSuccess: (data) => {
      toast.success(data.message);
      queryClient.invalidateQueries(['mentor-requests']);
      queryClient.invalidateQueries(['mentor-stats']);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  });

  if (isLoading) return (
    <div className="p-10 flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="w-12 h-12 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
      <p className="text-slate-400 font-bold animate-pulse">Fetching session requests...</p>
    </div>
  );

  if (isError) return (
    <div className="p-10 flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <AlertCircle size={48} className="text-red-500" />
      <p className="text-slate-900 font-bold text-xl">Failed to load requests</p>
      <p className="text-slate-500">{error.response?.data?.message || error.message}</p>
      <button onClick={() => queryClient.invalidateQueries(['mentor-requests'])} className="btn-secondary px-6 py-2 mt-4">Try Again</button>
    </div>
  );

  const pendingRequests = Array.isArray(requests) ? requests.filter(r => r.status === 'PENDING') : [];
  const otherRequests = Array.isArray(requests) ? requests.filter(r => r.status !== 'PENDING') : [];

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <header className="mb-12">
        <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-bold mb-4">
           <Sparkles size={14} />
           Request Manager
        </div>
        <h1 className="text-4xl font-display font-extrabold text-slate-900 tracking-tight">Session <span className="gradient-text">Requests</span></h1>
        <p className="text-slate-500 mt-2 text-lg font-medium">Review and manage your incoming mentorship applications.</p>
      </header>

      {/* Pending Requests */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-2xl font-display font-extrabold text-slate-900 flex items-center gap-3">
             Incoming Queue
             <span className="flex items-center justify-center min-w-[2rem] h-8 px-2 bg-brand-green text-white text-sm font-black rounded-full shadow-lg shadow-brand-green/20">
               {pendingRequests.length}
             </span>
           </h2>
        </div>
        
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode='popLayout'>
            {pendingRequests.map((request, i) => (
              <motion.div 
                key={request.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="premium-card p-8 flex flex-col md:flex-row md:items-center justify-between gap-8 group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-[1.25rem] bg-gradient-to-br from-brand-green/20 to-blue-500/10 flex items-center justify-center font-display font-black text-brand-green text-xl shadow-inner border border-white">
                    {request.student.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xl text-slate-900 group-hover:text-brand-green transition-colors">{request.student.name}</h3>
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-2">
                      <span className="flex items-center gap-1.5 text-xs font-black text-slate-400 uppercase tracking-widest">
                        <Calendar size={14} className="text-brand-green" /> {new Date(request.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs font-black text-slate-400 uppercase tracking-widest">
                        <Clock size={14} className="text-brand-green" /> {request.time}
                      </span>
                    </div>
                    {request.notes && (
                       <p className="mt-4 text-slate-500 text-sm font-medium italic bg-slate-50 p-4 rounded-xl border border-slate-100">
                          "{request.notes}"
                       </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveChat({ id: request.studentId, name: request.student.name })}
                    className="p-4 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                    title="Message Student"
                  >
                    <MessageSquare size={22} />
                  </button>
                  <div className="w-px h-10 bg-slate-100 mx-2 hidden md:block" />
                  <button 
                    onClick={() => updateStatus.mutate({ bookingId: request.id, status: 'ACCEPTED' })}
                    className="flex-1 md:flex-none py-4 px-8 bg-brand-green text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-brand-green/20 transition-all flex items-center justify-center gap-2"
                  >
                    <Check size={20} /> Approve
                  </button>
                  <button 
                    onClick={() => updateStatus.mutate({ bookingId: request.id, status: 'REJECTED' })}
                    className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                    title="Reject"
                  >
                    <X size={22} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {pendingRequests.length === 0 && (
            <div className="text-center py-20 premium-card bg-slate-50/50 border-dashed">
               <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Calendar size={32} className="text-slate-300" />
               </div>
               <h3 className="text-xl font-display font-bold text-slate-400">All caught up!</h3>
               <p className="text-slate-400 text-sm mt-1">No pending session requests at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* History Table */}
      <section>
        <div className="flex items-center justify-between mb-8">
           <h2 className="text-2xl font-display font-extrabold text-slate-900">Recent History</h2>
        </div>
        <div className="premium-card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/80 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-8 py-5">Student</th>
                  <th className="px-8 py-5">Session Details</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {otherRequests.map((req) => (
                  <tr key={req.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-400 text-xs">
                             {req.student.name.charAt(0)}
                          </div>
                          <span className="font-bold text-slate-700">{req.student.name}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-600">{new Date(req.date).toLocaleDateString()}</span>
                          <span className="text-xs text-slate-400 font-medium">{req.time}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        req.status === 'ACCEPTED' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {req.status === 'ACCEPTED' ? <Check size={12} /> : <X size={12} />}
                        {req.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                       <button 
                        onClick={() => setActiveChat({ id: req.studentId, name: req.student.name })}
                        className="p-2.5 bg-white border border-slate-100 text-slate-400 rounded-xl hover:text-brand-green hover:shadow-md transition-all"
                       >
                          <MessageSquare size={18} />
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {otherRequests.length === 0 && (
            <div className="p-12 text-center text-slate-400 font-medium italic">No past session records found.</div>
          )}
        </div>
      </section>

      {activeChat && (
        <ChatWindow 
          receiverId={activeChat.id}
          receiverName={activeChat.name}
          onClose={() => setActiveChat(null)}
        />
      )}
    </div>
  );
};

export default MentorRequests;
