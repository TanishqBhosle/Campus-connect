import { useQuery } from '@tanstack/react-query';
import api from '../../../api/axios';
import { motion } from 'framer-motion';
import { Users, Calendar, MessageSquare, Star } from 'lucide-react';
import useAuthStore from '../../../store/useAuthStore';

const MentorHome = () => {
  const { user } = useAuthStore();

  const { data: stats } = useQuery({
    queryKey: ['mentor-stats'],
    queryFn: async () => {
      const response = await api.get('/mentors/stats');
      return response.data;
    }
  });

  const { data: bookings } = useQuery({
    queryKey: ['mentor-bookings-preview'],
    queryFn: async () => {
      const response = await api.get('/bookings/mentor');
      return response.data;
    }
  });

  const upcomingSessions = bookings?.filter(b => b.status === 'ACCEPTED').slice(0, 3) || [];

  const dashboardStats = [
    { label: 'Pending Requests', value: stats?.pending || '0', icon: <Calendar size={20} />, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total Mentees', value: stats?.totalMentees || '0', icon: <Users size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Sessions', value: stats?.totalSessions || '0', icon: <Star size={20} />, color: 'text-brand-green', bg: 'bg-green-50' },
    { label: 'Messages', value: stats?.messageCount || '0', icon: <MessageSquare size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="p-8">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900">Mentor Dashboard</h1>
        <p className="text-slate-500 mt-1">Manage your sessions and connect with aspiring students.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {dashboardStats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm"
          >
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-full">
              <h2 className="text-xl font-bold mb-6">Upcoming Sessions</h2>
              {upcomingSessions.length > 0 ? (
                <div className="space-y-4">
                  {upcomingSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center font-bold text-brand-green border border-slate-200">
                          {session.student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{session.student.name}</p>
                          <p className="text-xs text-slate-500">{new Date(session.date).toLocaleDateString()} at {session.time}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-1 bg-green-100 text-green-600 rounded-md">Upcoming</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400">
                   <Calendar className="mx-auto mb-4 opacity-10" size={48} />
                   <p>No upcoming sessions scheduled.</p>
                </div>
              )}
           </section>
        </div>
        
        <div className="space-y-8">
           <div className="bg-brand-dark p-8 rounded-[2rem] text-white">
              <h3 className="text-xl font-bold mb-4">Profile Visibility</h3>
              <p className="text-slate-400 text-sm mb-6">
                {stats?.isApproved 
                  ? "Your profile is currently live and visible to students." 
                  : "Your profile is pending approval and hidden from discovery."}
              </p>
              <div className="flex items-center gap-2">
                 <div className={`w-3 h-3 ${stats?.isApproved ? 'bg-green-500' : 'bg-yellow-500'} rounded-full animate-pulse`} />
                 <span className={`text-xs font-bold uppercase tracking-widest ${stats?.isApproved ? 'text-green-500' : 'text-yellow-500'}`}>
                   {stats?.isApproved ? 'Live' : 'Pending Approval'}
                 </span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MentorHome;
