
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, Edit, Mail, Phone, Search } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useCustomerManagement } from "@/hooks/useCustomerManagement";
import { CustomerListTabs } from "@/components/admin/CustomerListTabs";
import { CustomerBulkActions } from "@/components/admin/CustomerBulkActions";
import CustomerEditDialog from "@/components/admin/CustomerEditDialog";
import { useState } from "react";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const { toast } = useToast();
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);

  const {
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    activeList,
    setActiveList,
    selectedCustomers,
    filteredCustomers,
    handleSelectCustomer,
    handleSelectAll,
    handleEmailSelected,
    getListCounts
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

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowEditDialog(true);
  };

  const handleEmailCustomer = (customer) => {
    const subject = "Message from Paranormal Tours Admin";
    const mailtoLink = `mailto:${customer.email}?subject=${encodeURIComponent(subject)}`;
    
    try {
      window.location.href = mailtoLink;
    } catch (error) {
      navigator.clipboard.writeText(customer.email).then(() => {
        toast({
          title: "Email Copied",
          description: `${customer.email} has been copied to your clipboard.`,
        });
      }).catch(() => {
        toast({
          title: "Email Address",
          description: customer.email,
        });
      });
    }
  };

  const counts = getListCounts();
  const isAllSelected = selectedCustomers.length === filteredCustomers.length && filteredCustomers.length > 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 animate-fade-in-up space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 text-left">Customer Management</h1>
                <p className="text-muted-foreground text-left">Manage all customer accounts and details</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
                  const [field, order] = value.split('-');
                  setSortBy(field);
                  setSortOrder(order as "asc" | "desc");
                }}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                    <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                    <SelectItem value="joinDate-desc">Join Date (Newest)</SelectItem>
                    <SelectItem value="joinDate-asc">Join Date (Oldest)</SelectItem>
                    <SelectItem value="lastActivity-desc">Last Activity (Recent)</SelectItem>
                    <SelectItem value="lastActivity-asc">Last Activity (Oldest)</SelectItem>
                    <SelectItem value="events-desc">Most Events</SelectItem>
                    <SelectItem value="events-asc">Least Events</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Input 
                  placeholder="Search customers..." 
                  className="w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Button size="sm" variant="outline">
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <CustomerListTabs 
            activeList={activeList}
            onListChange={setActiveList}
            counts={counts}
          />

          <CustomerBulkActions
            selectedCount={selectedCustomers.length}
            onEmailSelected={handleEmailSelected}
            onSelectAll={handleSelectAll}
            isAllSelected={isAllSelected}
          />

          <CustomerEditDialog
            open={showEditDialog}
            onOpenChange={setShowEditDialog}
            customer={editingCustomer}
          />

          <div className="grid gap-3">
            {filteredCustomers.map((customer) => (
              <Card key={customer.id} className="bg-card border-border hover:bg-muted/30 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Checkbox
                        checked={selectedCustomers.includes(customer.id)}
                        onCheckedChange={() => handleSelectCustomer(customer.id)}
                      />
                      <CardTitle className="text-lg text-foreground flex items-center text-left">
                        {customer.name}
                      </CardTitle>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        customer.status === 'Active' 
                          ? 'bg-green-500/20 text-green-500' 
                          : customer.status === 'VIP'
                          ? 'bg-purple-500/20 text-purple-500'
                          : 'bg-[#403514] text-[#E7B008]'
                      }`}>
                        {customer.status}
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEmailCustomer(customer)}
                      >
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleEditCustomer(customer)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <div className="grid md:grid-cols-3 gap-4 text-sm text-left">
                    <div className="space-y-2">
                      <p className="text-muted-foreground text-xs font-medium">Contact Information</p>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-3 h-3 text-muted-foreground" />
                          <p className="text-foreground text-xs truncate">{customer.email}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-3 h-3 text-muted-foreground" />
                          <p className="text-foreground text-xs">{customer.phone}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-muted-foreground text-xs font-medium">Account Details</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-xs">Joined: {customer.joinDate}</p>
                        <p className="text-foreground text-xs">Last Activity: {customer.lastActivity}</p>
                        <p className="text-foreground text-xs">Events: {customer.events} | Spent: ${customer.totalSpent}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-muted-foreground text-xs font-medium">Emergency Contact</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-xs">{customer.emergencyContact.name}</p>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-3 h-3 text-muted-foreground" />
                          <p className="text-foreground text-xs">{customer.emergencyContact.phone}</p>
                        </div>
                        <p className="text-muted-foreground text-xs">({customer.emergencyContact.relationship})</p>
                      </div>
                    </div>
                  </div>
                  {customer.eventHistory.length > 0 && (
                    <div className="text-left">
                      <p className="text-muted-foreground text-xs font-medium mb-2">Recent Events</p>
                      <div className="flex flex-wrap gap-1">
                        {customer.eventHistory.slice(0, 2).map((event) => (
                          <span key={event.id} className="px-2 py-1 bg-muted rounded text-xs">
                            {event.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerManagement;
