
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import Store from "./pages/Store";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCustomers from "./pages/AdminCustomers";
import AdminBookings from "./pages/AdminBookings";
import AdminPaymentPlans from "./pages/AdminPaymentPlans";
import AdminStoreManagement from "./pages/AdminStoreManagement";
import AdminEvents from "./pages/AdminEvents";
import AdminEventManagement from "./pages/AdminEventManagement";
import AdminMerchandise from "./pages/AdminMerchandise";
import CustomerDetail from "./pages/CustomerDetail";
import CustomerFavorites from "./pages/CustomerFavorites";
import CustomerManagement from "./pages/CustomerManagement";
import CompletedEvents from "./pages/CompletedEvents";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/events" element={<Events />} />
              <Route path="/store" element={<Store />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/favorites" element={<CustomerFavorites />} />
              <Route path="/completed-events" element={<CompletedEvents />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/customers" element={<CustomerManagement />} />
              <Route path="/admin/bookings" element={<AdminBookings />} />
              <Route path="/admin/payment-plans" element={<AdminPaymentPlans />} />
              <Route path="/admin/store" element={<AdminStoreManagement />} />
              <Route path="/admin/events" element={<AdminEvents />} />
              <Route path="/admin/event-management" element={<AdminEventManagement />} />
              <Route path="/admin/merchandise" element={<AdminMerchandise />} />
              <Route path="/admin/customer/:id" element={<CustomerDetail />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
