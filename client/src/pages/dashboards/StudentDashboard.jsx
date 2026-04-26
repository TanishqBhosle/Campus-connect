import { Routes, Route } from 'react-router-dom';
import Sidebar from '../../components/layout/Sidebar';
import StudentHome from './student/StudentHome';
import StudentBookings from './student/StudentBookings';
import SavedColleges from './student/SavedColleges';
import MentorDiscovery from '../MentorDiscovery';
import ExploreColleges from '../ExploreColleges';
import Profile from './shared/Profile';
import Chat from './shared/Chat';

const StudentDashboard = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="STUDENT" />
      <main className="flex-1 overflow-y-auto">
        <Routes>
          <Route index element={<StudentHome />} />
          <Route path="colleges" element={<ExploreColleges hideNavbar={true} />} />
          <Route path="mentors" element={<MentorDiscovery hideNavbar={true} />} />
          <Route path="bookings" element={<StudentBookings />} />
          <Route path="chat" element={<Chat />} />
          <Route path="saved" element={<SavedColleges />} />
          <Route path="profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
};

export default StudentDashboard;
