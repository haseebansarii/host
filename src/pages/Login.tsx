
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AuthTabs from "@/components/AuthTabs";
import VerticalSidebar from "@/components/VerticalSidebar";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const Login = () => {
  const { user, loading, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'login';

  useEffect(() => {
    if (user && !loading) {
      if (isAdmin) {
        navigate('/admin');
      } else {
        navigate('/events');
      }
    }
  }, [user, loading, navigate, isAdmin]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <VerticalSidebar />
      <div className="md:ml-16 flex flex-col flex-1">
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <AuthTabs defaultTab={tab} />
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Login;
