import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  User, 
  Calendar, 
  MessageSquare, 
  Bookmark, 
  LogOut,
  Users,
  ChevronRight,
  School,
  Sparkles,
  Settings
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';

const Sidebar = ({ role }) => {
  const location = useLocation();
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);

  const menuItems = {
    STUDENT: [
      { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '/student' },
      { name: 'Colleges', icon: <School size={20} />, path: '/student/colleges' },
      { name: 'Mentors', icon: <Users size={20} />, path: '/student/mentors' },
      { name: 'My Bookings', icon: <Calendar size={20} />, path: '/student/bookings' },
      { name: 'Messages', icon: <MessageSquare size={20} />, path: '/student/chat' },
      { name: 'Saved', icon: <Bookmark size={20} />, path: '/student/saved' },
    ],
    MENTOR: [
      { name: 'Overview', icon: <LayoutDashboard size={20} />, path: '/mentor' },
      { name: 'Booking Requests', icon: <Calendar size={20} />, path: '/mentor/requests' },
      { name: 'My Profile', icon: <User size={20} />, path: '/mentor/profile' },
      { name: 'Messages', icon: <MessageSquare size={20} />, path: '/mentor/chat' },
    ],
    ADMIN: [
      { name: 'Analytics', icon: <LayoutDashboard size={20} />, path: '/admin' },
      { name: 'User Management', icon: <Users size={20} />, path: '/admin/users' },
      { name: 'Institution Approvals', icon: <School size={20} />, path: '/admin/approvals' },
    ]
  };

  const currentMenu = menuItems[role] || [];

  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0 z-40">
      <div className="p-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center shadow-lg shadow-brand-green/20">
            <span className="text-white font-display font-bold text-xl">C</span>
          </div>
          <span className="text-xl font-display font-bold tracking-tight">
            Connect<span className="text-brand-green">Hub</span>
          </span>
        </Link>
      </div>
      
      <div className="flex-1 px-6 space-y-1.5 py-4 overflow-y-auto">
        <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Main Menu</p>
        {currentMenu.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'bg-brand-green text-white font-bold shadow-lg shadow-brand-green/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span className="text-sm">{item.name}</span>
              </div>
              {isActive && <motion.div layoutId="active-pill"><ChevronRight size={16} /></motion.div>}
            </Link>
          );
        })}
        
        <div className="pt-8">
          <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Account</p>
          <Link
            to={`/${role.toLowerCase()}/profile`}
            className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all ${
              location.pathname.includes('/profile') 
                ? 'bg-brand-green text-white font-bold shadow-lg shadow-brand-green/20' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <Settings size={20} />
            <span className="text-sm">Account Settings</span>
          </Link>
        </div>
      </div>
      
      <div className="p-6">
        <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-brand-green/5 blur-2xl -z-10" />
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center font-bold text-brand-green shadow-sm text-lg">
              {user?.name?.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">{user?.name}</p>
              <span className="text-[10px] font-black text-brand-green uppercase tracking-widest">{role}</span>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white text-red-500 border border-red-50 rounded-xl transition-all font-bold text-xs hover:bg-red-50 hover:border-red-100 shadow-sm"
          >
            <LogOut size={14} />
            Logout Session
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
