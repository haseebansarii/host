
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Store from "./pages/Store";
import Contact from "./pages/Contact";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import CompletedEvents from "./pages/CompletedEvents";
import EventItinerary from "./pages/EventItinerary";
import ShareExperience from "./pages/ShareExperience";
import CustomerFavorites from "./pages/CustomerFavorites";
import AdminDashboard from "./pages/AdminDashboard";
import AdminEvents from "./pages/AdminEvents";
import AdminCustomers from "./pages/AdminCustomers";
import AdminBookings from "./pages/AdminBookings";
import AdminStoreManagement from "./pages/AdminStoreManagement";
import AdminMerchandise from "./pages/AdminMerchandise";
import AdminPaymentPlans from "./pages/AdminPaymentPlans";
import CustomerDetail from "./pages/CustomerDetail";
import CustomerManagement from "./pages/CustomerManagement";
import AdminAddCustomer from "./pages/AdminAddCustomer";
import AdminEditCustomer from "./pages/AdminEditCustomer";
import AdminEventItinerary from "./pages/AdminEventItinerary";

const queryClient = new QueryClient();

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <QueryClientProvider client={queryClient}>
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
              <Route path="/store" element={<Store />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/completed-events" element={<CompletedEvents />} />
              <Route path="/event-itinerary/:eventId" element={<EventItinerary />} />
              <Route path="/share-experience/:eventId" element={<ShareExperience />} />
              <Route path="/favorites" element={<CustomerFavorites />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/events" element={<AdminEvents />} />
              <Route path="/admin/events/itinerary/:eventId" element={<AdminEventItinerary />} />
              <Route path="/admin/customers" element={<AdminCustomers />} />
              <Route path="/admin/customer/add" element={<AdminAddCustomer />} />
              <Route path="/admin/customer/edit/:customerId" element={<AdminEditCustomer />} />
              <Route path="/admin/bookings" element={<AdminBookings />} />
              <Route path="/admin/store" element={<AdminStoreManagement />} />
              <Route path="/admin/merchandise" element={<AdminMerchandise />} />
              <Route path="/admin/payment-plans" element={<AdminPaymentPlans />} />
              <Route path="/admin/customer/:customerId" element={<CustomerDetail />} />
              <Route path="/admin/customer-management" element={<CustomerManagement />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
