import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuthStore from '../../../store/useAuthStore';
import { useEffect } from 'react';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const StudentBookings = () => {
  const { user, token } = useAuthStore();
  const queryClient = useQueryClient();

  const { data: bookings, isLoading } = useQuery({
    queryKey: ['student-bookings'],
    queryFn: async () => {
      const response = await axios.get(`${API_URL}/bookings/student`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    }
  });

  useEffect(() => {
    if (!user) return;
    
    const socket = io(SOCKET_URL);
    socket.emit('join', user.id);

    socket.on('booking_updated', (data) => {
      toast.success(`Booking update: Mentor ${data.mentorName} ${data.status.toLowerCase()} your session!`, {
        duration: 5000,
        icon: data.status === 'ACCEPTED' ? '✅' : '❌'
      });
      queryClient.invalidateQueries(['student-bookings']);
    });

    return () => socket.close();
  }, [user, queryClient]);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'ACCEPTED': return 'bg-green-100 text-green-700';
      case 'REJECTED': return 'bg-red-100 text-red-700';
      case 'PENDING': return 'bg-yellow-100 text-yellow-700';
      case 'COMPLETED': return 'bg-blue-100 text-blue-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  if (isLoading) return <div className="p-8 animate-pulse text-slate-400">Loading your bookings...</div>;

  return (
    <div className="p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900">My Mentorship Sessions</h1>
        <p className="text-slate-500 mt-1">Track your bookings and upcoming guidance sessions.</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {bookings?.length > 0 ? bookings.map((booking, i) => (
          <motion.div 
            key={booking.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center font-bold text-slate-400">
                {booking.mentor.user.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">{booking.mentor.user.name}</h3>
                <p className="text-sm text-slate-500">{booking.mentor.collegeName}</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                    <Calendar size={14} /> {new Date(booking.date).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                    <Clock size={14} /> {booking.time}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto">
              <div className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusStyle(booking.status)}`}>
                {booking.status}
              </div>
              
              {booking.status === 'ACCEPTED' && (
                <button className="btn-primary py-2 px-6 text-sm">
                  Join Room
                </button>
              )}
            </div>
          </motion.div>
        )) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
             <AlertCircle className="mx-auto mb-4 text-slate-300" size={48} />
             <h3 className="text-lg font-bold text-slate-900">No Bookings Found</h3>
             <p className="text-slate-500 mt-2">You haven't booked any sessions yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentBookings;
