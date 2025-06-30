
import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import LoadingFallback from '@/components/LoadingFallback';
import AdminDashboard from '@/pages/AdminDashboard';

const SafeAdminDashboard = () => {
  const { user, loading, isAdmin } = useAuth();

  useEffect(() => {
    console.log('SafeAdminDashboard - user:', user?.email, 'loading:', loading, 'isAdmin:', isAdmin);
  }, [user, loading, isAdmin]);

  if (loading) {
    return <LoadingFallback message="Checking authentication..." />;
  }

  if (!user) {
    console.log('No user found, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    console.log('User is not admin, redirecting to dashboard');
    return <Navigate to="/dashboard" replace />;
  }

  return <AdminDashboard />;
};

export default SafeAdminDashboard;
