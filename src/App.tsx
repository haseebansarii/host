import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import CompletedEvents from "./pages/CompletedEvents";
import Contact from "./pages/Contact";
import Store from "./pages/Store";
import NotFound from "./pages/NotFound";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import AdminDashboard from "./pages/AdminDashboard";
import AdminCustomers from "./pages/AdminCustomers";
import AdminBookings from "./pages/AdminBookings";
import AdminEvents from "./pages/AdminEvents";
import AdminPaymentPlans from "./pages/AdminPaymentPlans";
import AdminStoreManagement from "./pages/AdminStoreManagement";
import AdminMerchandise from "./pages/AdminMerchandise";
import AdminEventManagement from "./pages/AdminEventManagement";
import AdminWaitlist from "./pages/AdminWaitlist";
import AdminActiveEvents from "./pages/AdminActiveEvents";
import AdminStripeSettings from "./pages/AdminStripeSettings";
import CustomerDetail from "./pages/CustomerDetail";
import CustomerFavorites from "./pages/CustomerFavorites";
import CustomerManagement from "./pages/CustomerManagement";
import ManageBooking from "./pages/ManageBooking";
import ManagePaymentPlan from "./pages/ManagePaymentPlan";
import EventUpdates from "./pages/EventUpdates";
import EventDetails from "./pages/EventDetails";
import ExtraPayment from "./pages/ExtraPayment";
import AdminManagePlan from "./pages/AdminManagePlan";
import AdminPolls from "./pages/AdminPolls";
import AdminContentModeration from "./pages/AdminContentModeration";
import AdminEventUpdates from "./pages/AdminEventUpdates";
import Support from "./pages/Support";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/events" element={<Events />} />
                <Route path="/completed-events" element={<CompletedEvents />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/store" element={<Store />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/customers" element={<AdminCustomers />} />
                <Route path="/admin/bookings" element={<AdminBookings />} />
                <Route path="/admin/events" element={<AdminEvents />} />
                <Route path="/admin/manage-plan/:id" element={<AdminManagePlan />} />
                <Route path="/admin/manage-plan" element={<AdminManagePlan />} />
                <Route path="/admin/payment-plans" element={<AdminPaymentPlans />} />
                <Route path="/admin/polls" element={<AdminPolls />} />
                <Route path="/admin/moderation" element={<AdminContentModeration />} />
                <Route path="/admin/store" element={<AdminStoreManagement />} />
                <Route path="/admin/merchandise" element={<AdminMerchandise />} />
                <Route path="/admin/event-management" element={<AdminEventManagement />} />
                <Route path="/admin/waitlist" element={<AdminWaitlist />} />
                <Route path="/admin/active-events" element={<AdminActiveEvents />} />
                <Route path="/admin/event-updates" element={<AdminEventUpdates />} />
                <Route path="/admin/stripe-settings" element={<AdminStripeSettings />} />
                <Route path="/customer/:id" element={<CustomerDetail />} />
                <Route path="/customer-favorites" element={<CustomerFavorites />} />
                <Route path="/customer-management" element={<CustomerManagement />} />
                <Route path="/manage-booking" element={<ManageBooking />} />
                <Route path="/manage-payment-plan" element={<ManagePaymentPlan />} />
                <Route path="/event-updates" element={<EventUpdates />} />
                <Route path="/event-details/:id" element={<EventDetails />} />
                <Route path="/extra-payment" element={<ExtraPayment />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/support" element={<Support />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
