import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import MentorHome from './mentor/MentorHome';
import MentorRequests from './mentor/MentorRequests';
import MentorProfileSetup from './mentor/MentorProfileSetup';
import Chat from './shared/Chat';

const MentorDashboard = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="MENTOR" />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route index element={<MentorHome />} />
          <Route path="requests" element={<MentorRequests />} />
          <Route path="profile" element={<MentorProfileSetup />} />
          <Route path="chat" element={<Chat />} />
        </Routes>
      </main>
    </div>
  );
};

export default MentorDashboard;
