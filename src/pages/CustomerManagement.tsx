import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import CustomerEditDialog from "@/components/admin/CustomerEditDialog";
import CustomerManagementHeader from "@/components/admin/CustomerManagementHeader";
import CustomerTable from "@/components/admin/CustomerTable";
import EmailComposeDialog from "@/components/admin/EmailComposeDialog";
import CustomerDeleteDialog from "@/components/admin/CustomerDeleteDialog";
import { useCustomerManagement } from "@/hooks/useCustomerManagement";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const {
    searchTerm,
    setSearchTerm,
    editingCustomer,
    showEditDialog,
    setShowEditDialog,
    selectedCustomers,
    showEmailDialog,
    setShowEmailDialog,
    emailContent,
    setEmailContent,
    showDeleteDialog,
    setShowDeleteDialog,
    customerToDelete,
    filteredCustomers,
    handleSelectCustomer,
    handleSelectAll,
    handleEditCustomer,
    handleEmailCustomer,
    handleViewDetails,
    handleDeleteCustomer,
    confirmDelete,
    handleSendEmail
  } = useCustomerManagement();
  
  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <CustomerManagementHeader
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedCustomers={selectedCustomers}
            onEmailSelected={() => setShowEmailDialog(true)}
            onAddCustomer={() => setShowEmailDialog(true)}
          />

          <CustomerEditDialog
            open={showEditDialog}
            onOpenChange={setShowEditDialog}
            customer={editingCustomer}
          />

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Customer Database ({filteredCustomers.length} customers)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CustomerTable
                customers={filteredCustomers}
                selectedCustomers={selectedCustomers}
                onSelectCustomer={handleSelectCustomer}
                onSelectAll={handleSelectAll}
                onEmailCustomer={handleEmailCustomer}
                onEditCustomer={handleEditCustomer}
                onViewDetails={handleViewDetails}
                onDeleteCustomer={handleDeleteCustomer}
              />
            </CardContent>
          </Card>

          <EmailComposeDialog
            open={showEmailDialog}
            onOpenChange={setShowEmailDialog}
            emailContent={emailContent}
            setEmailContent={setEmailContent}
            selectedCustomers={selectedCustomers}
            onSend={handleSendEmail}
          />

          <CustomerDeleteDialog
            open={showDeleteDialog}
            onOpenChange={setShowDeleteDialog}
            customer={customerToDelete}
            onConfirm={confirmDelete}
          />
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerManagement;