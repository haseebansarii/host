import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/hooks/useAuth";
import { Suspense, lazy } from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import LoadingSpinner from "@/components/LoadingSpinner";

// Core pages - loaded immediately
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

// Admin pages - lazy loaded
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminManagement = lazy(() => import("./pages/AdminManagement"));
const AdminCustomers = lazy(() => import("./pages/AdminCustomers"));
const AdminBookings = lazy(() => import("./pages/AdminBookings"));
const AdminEvents = lazy(() => import("./pages/AdminEvents"));
const AdminPaymentPlans = lazy(() => import("./pages/AdminPaymentPlans"));
const AdminStoreManagement = lazy(() => import("./pages/AdminStoreManagement"));
const AdminMerchandise = lazy(() => import("./pages/AdminMerchandise"));
const AdminEventManagement = lazy(() => import("./pages/AdminEventManagement"));
const AdminWaitlist = lazy(() => import("./pages/AdminWaitlist"));
const AdminActiveEvents = lazy(() => import("./pages/AdminActiveEvents"));
const AdminStripeSettings = lazy(() => import("./pages/AdminStripeSettings"));
const AdminManagePlan = lazy(() => import("./pages/AdminManagePlan"));
const AdminCreatePaymentPlan = lazy(() => import("./pages/AdminCreatePaymentPlan"));
const AdminPolls = lazy(() => import("./pages/AdminPolls"));
const AdminContentModeration = lazy(() => import("./pages/AdminContentModeration"));
const AdminEventUpdates = lazy(() => import("./pages/AdminEventUpdates"));
const AdminPushNotifications = lazy(() => import("./pages/AdminPushNotifications"));
const AdminForms = lazy(() => import("./pages/AdminForms"));
const AdminBudgetManagement = lazy(() => import("./pages/AdminBudgetManagement"));

// Customer pages - lazy loaded
const CustomerDetail = lazy(() => import("./pages/CustomerDetail"));
const CustomerFavorites = lazy(() => import("./pages/CustomerFavorites"));
const CustomerManagement = lazy(() => import("./pages/CustomerManagement"));
const ManageBooking = lazy(() => import("./pages/ManageBooking"));
const ManagePaymentPlan = lazy(() => import("./pages/ManagePaymentPlan"));
const PaymentPlanSetup = lazy(() => import("./pages/PaymentPlanSetup"));
const EventUpdates = lazy(() => import("./pages/EventUpdates"));
const EventDetails = lazy(() => import("./pages/EventDetails"));
const ExtraPayment = lazy(() => import("./pages/ExtraPayment"));
const Support = lazy(() => import("./pages/Support"));
const Settings = lazy(() => import("./pages/Settings"));
const PersonalDetails = lazy(() => import("./pages/PersonalDetails"));

const queryClient = new QueryClient();

function App() {
  return (
    <ErrorBoundary>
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
                  
                  {/* Admin routes with lazy loading */}
                  <Route path="/admin" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminDashboard />
                    </Suspense>
                  } />
                  <Route path="/admin/management" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminManagement />
                    </Suspense>
                  } />
                  <Route path="/admin/customers" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminCustomers />
                    </Suspense>
                  } />
                  <Route path="/admin/bookings" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminBookings />
                    </Suspense>
                  } />
                  <Route path="/admin/events" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminEvents />
                    </Suspense>
                  } />
                  <Route path="/admin/manage-plan/:id" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminManagePlan />
                    </Suspense>
                  } />
                  <Route path="/admin/manage-plan" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminManagePlan />
                    </Suspense>
                  } />
                   <Route path="/admin/payment-plans" element={
                     <Suspense fallback={<LoadingSpinner variant="page" />}>
                       <AdminPaymentPlans />
                     </Suspense>
                   } />
                   <Route path="/admin/create-payment-plan" element={
                     <Suspense fallback={<LoadingSpinner variant="page" />}>
                       <AdminCreatePaymentPlan />
                     </Suspense>
                   } />
                  <Route path="/admin/polls" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminPolls />
                    </Suspense>
                  } />
                  <Route path="/admin/moderation" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminContentModeration />
                    </Suspense>
                  } />
                  <Route path="/admin/store" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminStoreManagement />
                    </Suspense>
                  } />
                  <Route path="/admin/merchandise" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminMerchandise />
                    </Suspense>
                  } />
                  <Route path="/admin/event-management" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminEventManagement />
                    </Suspense>
                  } />
                  <Route path="/admin/waitlist" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminWaitlist />
                    </Suspense>
                  } />
                  <Route path="/admin/active-events" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminActiveEvents />
                    </Suspense>
                  } />
                  <Route path="/admin/event-updates" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminEventUpdates />
                    </Suspense>
                  } />
                  <Route path="/admin/forms" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminForms />
                    </Suspense>
                  } />
                  <Route path="/admin/stripe-settings" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminStripeSettings />
                    </Suspense>
                  } />
                  <Route path="/admin/push-notifications" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminPushNotifications />
                    </Suspense>
                  } />
                  <Route path="/admin/budget-management" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <AdminBudgetManagement />
                    </Suspense>
                  } />
                  
                  
                  {/* Customer routes with lazy loading */}
                  <Route path="/customer/:id" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <CustomerDetail />
                    </Suspense>
                  } />
                  <Route path="/customer-favorites" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <CustomerFavorites />
                    </Suspense>
                  } />
                  <Route path="/customer-management" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <CustomerManagement />
                    </Suspense>
                  } />
                  <Route path="/manage-booking" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <ManageBooking />
                    </Suspense>
                  } />
                   <Route path="/manage-payment-plan" element={
                     <Suspense fallback={<LoadingSpinner variant="page" />}>
                       <ManagePaymentPlan />
                     </Suspense>
                   } />
                   <Route path="/event/:eventId/payment-plan" element={
                     <Suspense fallback={<LoadingSpinner variant="page" />}>
                       <PaymentPlanSetup />
                     </Suspense>
                   } />
                  <Route path="/event-updates" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <EventUpdates />
                    </Suspense>
                  } />
                   <Route path="/event/:id" element={
                     <Suspense fallback={<LoadingSpinner variant="page" />}>
                       <EventDetails />
                     </Suspense>
                   } />
                  <Route path="/extra-payment" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <ExtraPayment />
                    </Suspense>
                  } />
                  <Route path="/personal-details" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <PersonalDetails />
                    </Suspense>
                  } />
                  <Route path="/settings" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <Settings />
                    </Suspense>
                  } />
                  <Route path="/support" element={
                    <Suspense fallback={<LoadingSpinner variant="page" />}>
                      <Support />
                    </Suspense>
                  } />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </BrowserRouter>
            </TooltipProvider>
          </ThemeProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
