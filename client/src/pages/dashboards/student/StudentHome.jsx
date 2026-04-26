import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Star, TrendingUp, ArrowRight, Sparkles, Target, Zap, Users } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import api from '../../../api/axios';
import useAuthStore from '../../../store/useAuthStore';

const StudentHome = () => {
  const user = useAuthStore(state => state.user);

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['student-stats'],
    queryFn: async () => {
      const response = await api.get('/users/student-stats');
      return response.data;
    }
  });

  const stats = [
    { label: 'Active Sessions', value: dashboardData?.activeBookings || '0', icon: <Calendar size={24} />, color: 'text-blue-500', bg: 'bg-blue-50/50' },
    { label: 'Saved Colleges', value: dashboardData?.savedCount || '0', icon: <BookOpen size={24} />, color: 'text-brand-green', bg: 'bg-green-50/50' },
    { label: 'Total Sessions', value: dashboardData?.totalSessions || '0', icon: <Star size={24} />, color: 'text-amber-500', bg: 'bg-amber-50/50' },
    { label: 'Success Rate', value: '100%', icon: <TrendingUp size={24} />, color: 'text-indigo-500', bg: 'bg-indigo-50/50' },
  ];

  return (
    <div className="p-10 max-w-[1600px] mx-auto">
      <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-brand-green/10 text-brand-green text-xs font-bold mb-4">
            <Sparkles size={14} />
            Student Dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
            Welcome back, <span className="gradient-text">{user?.name}</span>! 👋
          </h1>
          <p className="text-slate-500 mt-2 text-lg font-medium">Ready to take the next step in your academic journey?</p>
        </div>
        <div className="flex gap-4">
           <Link to="/student/colleges" className="btn-secondary py-3 px-6 shadow-sm flex items-center gap-2">
              <BookOpen size={18} />
              Explore
           </Link>
           <Link to="/student/mentors" className="btn-primary py-3 px-6 shadow-lg shadow-brand-green/20 flex items-center gap-2">
              <Zap size={18} />
              Find Mentor
           </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="premium-card group"
          >
            <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-display font-extrabold text-slate-900">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="premium-card p-10 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <Target size={120} className="text-brand-green" />
             </div>
             <div className="relative z-10">
                <h2 className="text-2xl font-display font-extrabold mb-8 flex items-center gap-3">
                   Upcoming Roadmap
                   <span className="w-2 h-2 bg-brand-green rounded-full animate-ping" />
                </h2>
                 <div className="space-y-6">
                    {dashboardData?.upcomingSessions?.length > 0 ? dashboardData.upcomingSessions.map((session, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 border border-slate-100 rounded-2xl group hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all cursor-pointer">
                         <div className="flex items-center gap-5">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-slate-400 group-hover:text-brand-green transition-colors">
                               <Calendar size={20} />
                            </div>
                            <div>
                               <h4 className="font-bold text-slate-900">Session with {session.mentor.user.name}</h4>
                               <p className="text-sm text-slate-500">{new Date(session.date).toLocaleDateString()} at {session.time}</p>
                            </div>
                         </div>
                         <ArrowRight size={20} className="text-slate-300 group-hover:text-brand-green transition-colors" />
                      </div>
                    )) : (
                      <div className="text-center py-10 text-slate-400 bg-slate-50/30 rounded-2xl border border-dashed border-slate-200">
                         <p className="font-medium">No upcoming sessions scheduled.</p>
                         <Link to="/student/mentors" className="text-brand-green text-sm font-bold mt-2 inline-block">Find a mentor now →</Link>
                      </div>
                    )}
                 </div>
             </div>
          </section>
        </div>

        <div className="space-y-10">
          <section className="bg-brand-dark p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/20 blur-3xl -z-0" />
             <div className="relative z-10">
                <div className="w-12 h-12 bg-brand-green rounded-xl flex items-center justify-center mb-6">
                   <Users className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-display font-extrabold mb-4">Mentor Network</h3>
                <p className="text-slate-400 text-lg mb-8 leading-relaxed">Access 500+ student mentors from top institutions across the globe.</p>
                <Link to="/student/mentors" className="w-full flex items-center justify-center gap-2 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-brand-green hover:text-white transition-all shadow-xl shadow-brand-dark/20">
                   Find My Mentor <ArrowRight size={18} />
                </Link>
             </div>
          </section>

          <section className="premium-card bg-gradient-to-br from-white to-slate-50/50 p-10">
            <h2 className="text-xl font-display font-extrabold mb-6 flex items-center gap-2">
               <Sparkles className="text-amber-500" size={20} />
               Pro Tip
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed italic">
               "Focus on building a diverse portfolio of projects to stand out in tech institution applications."
            </p>
            <div className="mt-8 flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-slate-200" />
               <div>
                  <p className="text-sm font-bold text-slate-900">Career Team</p>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Advisors</p>
               </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
