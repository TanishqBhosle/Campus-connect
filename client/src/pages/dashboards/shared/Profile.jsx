import { useState } from 'react';
import useAuthStore from '../../../store/useAuthStore';
import { User, Mail, Shield, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  const { user } = useAuthStore();

  return (
    <div className="p-8 max-w-2xl">
      <header className="mb-10">
        <h1 className="text-3xl font-display font-bold text-slate-900">Account Settings</h1>
        <p className="text-slate-500 mt-1">Manage your personal information and preferences.</p>
      </header>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
        <div className="flex items-center gap-6 pb-8 border-b border-slate-50">
          <div className="w-24 h-24 rounded-3xl bg-slate-100 flex items-center justify-center text-4xl font-bold text-slate-400">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900">{user?.name}</h3>
            <div className="flex items-center gap-2 text-brand-green font-bold text-xs uppercase tracking-widest mt-1">
              <Shield size={14} />
              {user?.role} Account
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <Mail className="text-slate-400" size={20} />
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Email Address</p>
                <p className="font-medium text-slate-700">{user?.email}</p>
              </div>
            </div>
            <CheckCircle className="text-brand-green" size={20} />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <User className="text-slate-400" size={20} />
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Display Name</p>
                <p className="font-medium text-slate-700">{user?.name}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
           <button className="text-slate-400 text-sm hover:text-red-500 transition-colors">
             Looking to deactivate your account? Contact support.
           </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
