import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Users, Search, Mail, ArrowLeft, Edit, Eye, Plus, Trash2, Upload, Store, ChevronLeft, ChevronRight } from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { formatAustralianDate } from "@/utils/dateFormat";
import CustomerEditDialog from "@/components/admin/CustomerEditDialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const CustomerManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedCustomers, setSelectedCustomers] = useState(new Set());
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [emailContent, setEmailContent] = useState({ subject: "", message: "", attachments: [] });
  const { toast } = useToast();
  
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

  // Mock data for demonstration
  const mockCustomers = [
    { 
      id: 1, 
      fullName: "John Smith", 
      email: "john@example.com", 
      phone: "+61 400-015-123",
      eventName: "Tasmania Getaway",
      bookingStatus: "Paid in full",
      joinDate: "2025-01-15T00:00:00Z",
      lastActivity: "2025-12-20T00:00:00Z"
    },
    { 
      id: 2, 
      fullName: "Sarah Johnson", 
      email: "sarah@example.com", 
      phone: "+61 400-015-456",
      eventName: "Tasmania Getaway",
      bookingStatus: "Payment Plan",
      joinDate: "2025-03-22T00:00:00Z", 
      lastActivity: "2025-12-18T00:00:00Z"
    },
    { 
      id: 3, 
      fullName: "Mike Wilson", 
      email: "mike@example.com", 
      phone: "+61 400-015-789",
      eventName: "USA Road Trip",
      bookingStatus: "Payment Plan",
      joinDate: "2025-05-10T00:00:00Z",
      lastActivity: "2025-12-15T00:00:00Z"
    },
    { 
      id: 4, 
      fullName: "Emma Davis", 
      email: "emma@example.com", 
      phone: "+61 400-015-321",
      eventName: "Vietnam Adventure",
      bookingStatus: "Cancelled",
      joinDate: "2025-02-08T00:00:00Z",
      lastActivity: "2025-11-30T00:00:00Z"
    },
    { 
      id: 5, 
      fullName: "Tom Anderson", 
      email: "tom@example.com", 
      phone: "+61 400-015-654",
      eventName: "Tasmania Getaway",
      bookingStatus: "Paid in full",
      joinDate: "2025-04-12T00:00:00Z",
      lastActivity: "2025-12-22T00:00:00Z"
    },
    { 
      id: 6, 
      fullName: "Lisa Chen", 
      email: "lisa@example.com", 
      phone: "+61 400-015-987",
      eventName: "Ghost Hunter Hoodie - XL",
      bookingStatus: "Paid in full",
      joinDate: "2025-03-15T00:00:00Z",
      lastActivity: "2025-12-10T00:00:00Z"
    },
    { 
      id: 7, 
      fullName: "David Williams", 
      email: "david@example.com", 
      phone: "+61 400-015-234",
      eventName: "Paranormal Investigation Kit",
      bookingStatus: "Paid in full",
      joinDate: "2025-01-20T00:00:00Z",
      lastActivity: "2025-12-05T00:00:00Z"
    },
    { 
      id: 8, 
      fullName: "Rachel Brown", 
      email: "rachel@example.com", 
      phone: "+61 400-015-567",
      eventName: "EMF Detector - Professional",
      bookingStatus: "Paid in full",
      joinDate: "2025-02-25T00:00:00Z",
      lastActivity: "2025-11-28T00:00:00Z"
    }
  ];

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.eventName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowEditDialog(true);
  };

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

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

  const handleViewDetails = (customerId) => {
    // Navigate to customer detail page - using Link component for proper routing
    window.location.href = `/customer/${customerId}`;
  };

  const handleDeleteCustomer = (customer) => {
    setCustomerToDelete(customer);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (customerToDelete) {
      // In real app, this would delete from database
      toast({
        title: "Customer Removed",
        description: `${customerToDelete.fullName} has been successfully removed from the system.`,
        variant: "destructive"
      });
      setShowDeleteDialog(false);
      setCustomerToDelete(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Paid in full":
        return <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/20">{status}</Badge>;
      case "Payment Plan":
        return <Badge className="bg-blue-500/20 text-blue-500 hover:bg-blue-500/20">{status}</Badge>;
      case "Cancelled":
        return <Badge className="bg-[#371E1E] text-[#BA1F1F] hover:bg-[#371E1E]">{status}</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={() => window.history.back()}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Customer Management</h1>
                <p className="text-muted-foreground">Manage all customer accounts and details</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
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
              {selectedCustomers.size > 0 && (
                <Button 
                  className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                  onClick={() => setShowEmailDialog(true)}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email {selectedCustomers.size} Selected
                </Button>
              )}
              <Button 
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                onClick={() => setShowEmailDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Customer
              </Button>
            </div>
          </div>

          <CustomerEditDialog
            open={showEditDialog}
            onOpenChange={setShowEditDialog}
            customer={editingCustomer}
          />

          {/* Clean Table Layout */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Customer Database ({filteredCustomers.length} customers)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                     <TableHead>
                       <div className="flex items-start space-x-3">
                         <div className="flex flex-col items-start space-y-1 -mt-1">
                           <input
                             type="checkbox"
                             onChange={(e) => {
                               if (e.target.checked) {
                                 setSelectedCustomers(new Set(filteredCustomers.map(c => c.id)));
                               } else {
                                 setSelectedCustomers(new Set());
                               }
                             }}
                             checked={selectedCustomers.size === filteredCustomers.length && filteredCustomers.length > 0}
                             className="mr-1"
                           />
                           <span className="text-xs text-muted-foreground">Select All</span>
                         </div>
                         <span className="-ml-2">Full Name</span>
                       </div>
                     </TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={selectedCustomers.has(customer.id)}
                            onChange={(e) => {
                              const newSelected = new Set(selectedCustomers);
                              if (e.target.checked) {
                                newSelected.add(customer.id);
                              } else {
                                newSelected.delete(customer.id);
                              }
                              setSelectedCustomers(newSelected);
                            }}
                          />
                          <span>{customer.fullName}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{customer.email}</TableCell>
                      <TableCell className="text-muted-foreground">{customer.phone}</TableCell>
                      <TableCell>
                        <div className="flex items-center justify-center space-x-2">
                            <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEmailCustomer(customer)}
                            title="Email Customer"
                          >
                            <Mail className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEditCustomer(customer)}
                            title="Edit Customer"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleViewDetails(customer.id)}
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteCustomer(customer)}
                            className="text-red-500 hover:text-red-700 hover:bg-[#371E1E]"
                            title="Remove Customer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {/* Pagination */}
              <div className="flex justify-end mt-4 pt-4 border-t">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>Page 1 of 3</span>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email Compose Dialog */}
          <Dialog open={showEmailDialog} onOpenChange={setShowEmailDialog}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Compose Email to Customers</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={emailContent.subject}
                    onChange={(e) => setEmailContent({...emailContent, subject: e.target.value})}
                    placeholder="Email subject"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    value={emailContent.message}
                    onChange={(e) => setEmailContent({...emailContent, message: e.target.value})}
                    placeholder="Email message"
                    rows={6}
                  />
                </div>
                <div>
                  <Label>Attachments & Product Sharing</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4">
                    <Button variant="outline" size="sm" className="mr-2 mb-2">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload Image
                    </Button>
                    <Button variant="outline" size="sm" className="mr-2 mb-2">
                      <Store className="w-4 h-4 mr-2" />
                      Share Product
                    </Button>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Recipients: {selectedCustomers.size} selected customers
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowEmailDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                  onClick={() => {
                    toast({
                      title: "Email Sent",
                      description: `Email sent to ${selectedCustomers.size} customers.`,
                    });
                    setShowEmailDialog(false);
                    setSelectedCustomers(new Set());
                  }}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent className="bg-[#371E1E] border-[#371E1E]">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-[#BA1F1F]">Delete Customer</AlertDialogTitle>
                <AlertDialogDescription className="text-[#BA1F1F]">
                  Are you sure you want to delete {customerToDelete?.fullName}? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="text-[#BA1F1F] border-[#BA1F1F]">Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={confirmDelete}
                  className="bg-[#BA1F1F] text-white hover:bg-red-700"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerManagement;