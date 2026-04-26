import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

const ProtectedRoute = ({ children, role }) => {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    // Redirect to their respective dashboard if they try to access wrong role path
    const dashboardPath = user.role.toLowerCase();
    return <Navigate to={`/${dashboardPath}`} replace />;
  }

  return children;
};

export default ProtectedRoute;
