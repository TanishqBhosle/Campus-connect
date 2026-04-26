import { motion } from 'framer-motion';
import Sidebar from '../../components/layout/Sidebar';
import { Users, ShieldCheck, GraduationCap, AlertCircle, Check, X } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const queryClient = useQueryClient();

  const { data: adminData, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const response = await api.get('/users/admin-stats');
      return response.data;
    }
  });

  const approveMutation = useMutation({
    mutationFn: async ({ mentorId, approve }) => {
      return api.post(`/users/approve-mentor/${mentorId}`, { approve });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['admin-stats']);
      toast.success('Action performed successfully');
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Failed to perform action');
    }
  });

  const stats = [
    { label: 'Total Users', value: adminData?.totalUsers || '0', icon: <Users size={20} />, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Mentors', value: adminData?.totalMentors || '0', icon: <GraduationCap size={20} />, color: 'text-brand-green', bg: 'bg-green-50' },
    { label: 'Pending Approvals', value: adminData?.pendingApprovals || '0', icon: <ShieldCheck size={20} />, color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Total Bookings', value: adminData?.totalBookings || '0', icon: <AlertCircle size={20} />, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="ADMIN" />
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-display font-bold text-slate-900">Admin Command Center</h1>
          <p className="text-slate-500 mt-1">Platform overview and management.</p>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold">Pending Mentor Approvals</h2>
                 <button className="text-sm text-brand-green font-bold">View All</button>
              </div>
              <div className="space-y-4">
                 {adminData?.pendingMentorList?.length > 0 ? adminData.pendingMentorList.map((mentor, i) => (
                   <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center font-bold">
                            {mentor.user.name.charAt(0)}
                         </div>
                         <div>
                            <p className="text-sm font-bold text-slate-900">{mentor.user.name}</p>
                            <p className="text-xs text-slate-500">{mentor.collegeName}</p>
                         </div>
                      </div>
                      <div className="flex gap-2">
                         <button 
                          onClick={() => approveMutation.mutate({ mentorId: mentor.id, approve: false })}
                          className="p-2 bg-white border border-slate-200 text-red-500 rounded-lg hover:bg-red-50"
                         >
                            <X size={16} />
                         </button>
                         <button 
                          onClick={() => approveMutation.mutate({ mentorId: mentor.id, approve: true })}
                          className="p-2 bg-brand-green text-white rounded-lg hover:bg-green-600 shadow-sm"
                         >
                            <Check size={16} />
                         </button>
                      </div>
                   </div>
                 )) : (
                   <div className="text-center py-8 text-slate-400 italic">No pending approvals</div>
                 )}
              </div>
           </section>

           <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-xl font-bold mb-6">System Health</h2>
              <div className="space-y-6">
                 <div>
                    <div className="flex justify-between text-sm mb-2">
                       <span className="text-slate-600">Database Load</span>
                       <span className="font-bold text-green-500">Normal</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-green w-[12%]"></div>
                    </div>
                 </div>
                 <div>
                    <div className="flex justify-between text-sm mb-2">
                       <span className="text-slate-600">Server Uptime</span>
                       <span className="font-bold text-green-500">99.9%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-green w-[99%]"></div>
                    </div>
                 </div>
                 <div className="p-4 bg-blue-50 text-blue-700 rounded-2xl text-xs flex gap-3">
                    <AlertCircle size={16} className="shrink-0" />
                    <p>Production environment is stable. Real-time monitoring enabled.</p>
                 </div>
              </div>
           </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
