
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Suspense, useEffect, useState } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import LoadingFallback from "@/components/LoadingFallback";
import { useAuth } from "@/hooks/useAuth";

// Import pages
import Index from "./pages/Index";
import Events from "./pages/Events";
import Store from "./pages/Store";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import CompletedEvents from "./pages/CompletedEvents";
import CustomerFavorites from "./pages/CustomerFavorites";
import NotFound from "./pages/NotFound";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminCustomers from "./pages/AdminCustomers";
import CustomerDetail from "./pages/CustomerDetail";
import CustomerManagement from "./pages/CustomerManagement";
import AdminEventManagement from "./pages/AdminEventManagement";
import AdminEvents from "./pages/AdminEvents";
import AdminActiveEvents from "./pages/AdminActiveEvents";
import AdminBookings from "./pages/AdminBookings";
import AdminStoreManagement from "./pages/AdminStoreManagement";
import AdminMerchandise from "./pages/AdminMerchandise";
import AdminStripeSettings from "./pages/AdminStripeSettings";
import AdminWaitlist from "./pages/AdminWaitlist";
import AdminPaymentPlans from "./pages/AdminPaymentPlans";
import AdminManagePaymentPlan from "./pages/AdminManagePaymentPlan";

import "./App.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        console.error('Query failed:', error);
        return failureCount < 2;
      },
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function AppContent() {
  const { loading } = useAuth();
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSafeMode, setIsSafeMode] = useState(false);

  useEffect(() => {
    // Check for safe mode parameter
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('safe') === 'true') {
      setIsSafeMode(true);
      console.log('Running in safe mode');
    }

    // Reduce initialization delay and add timeout protection
    const timer = setTimeout(() => {
      setIsInitialized(true);
    }, 50);

    // Failsafe timeout to prevent infinite loading
    const failsafeTimer = setTimeout(() => {
      if (!isInitialized) {
        console.warn('Initialization timeout, forcing app to load');
        setIsInitialized(true);
      }
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(failsafeTimer);
    };
  }, [isInitialized]);

  // In safe mode, skip auth loading
  if (isSafeMode && !isInitialized) {
    return <LoadingFallback message="Starting in safe mode..." />;
  }

  // Normal mode - wait for auth unless taking too long
  if (!isSafeMode && (loading || !isInitialized)) {
    return <LoadingFallback message="Initializing application..." />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/events" element={<Events />} />
        <Route path="/store" element={<Store />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/completed-events" element={<CompletedEvents />} />
        <Route path="/favorites" element={<CustomerFavorites />} />
        
        {/* Admin routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/customers" element={<AdminCustomers />} />
        <Route path="/admin/customers/:id" element={<CustomerDetail />} />
        <Route path="/admin/customer-management" element={<CustomerManagement />} />
        <Route path="/admin/event-management" element={<AdminEventManagement />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/active-events" element={<AdminActiveEvents />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/store" element={<AdminStoreManagement />} />
        <Route path="/admin/merchandise" element={<AdminMerchandise />} />
        <Route path="/admin/stripe-settings" element={<AdminStripeSettings />} />
        <Route path="/admin/waitlist" element={<AdminWaitlist />} />
        <Route path="/admin/payment-plans" element={<AdminPaymentPlans />} />
        <Route path="/admin/payment-plans/:id" element={<AdminManagePaymentPlan />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider 
          attribute="class" 
          defaultTheme="dark" 
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Suspense fallback={<LoadingFallback />}>
              <AppContent />
            </Suspense>
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
