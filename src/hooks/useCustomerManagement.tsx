import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface Customer {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  eventName: string;
  bookingStatus: string;
  joinDate: string;
  lastActivity: string;
}

interface EmailContent {
  subject: string;
  message: string;
  attachments: any[];
}

export const useCustomerManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedCustomers, setSelectedCustomers] = useState(new Set<number>());
  const [showEmailDialog, setShowEmailDialog] = useState(false);
  const [emailContent, setEmailContent] = useState<EmailContent>({ subject: "", message: "", attachments: [] });
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(null);
  const { toast } = useToast();

  // Mock data for demonstration
  const mockCustomers: Customer[] = [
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

  const handleSelectCustomer = (customerId: number, checked: boolean) => {
    const newSelected = new Set(selectedCustomers);
    if (checked) {
      newSelected.add(customerId);
    } else {
      newSelected.delete(customerId);
    }
    setSelectedCustomers(newSelected);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedCustomers(new Set(filteredCustomers.map(c => c.id)));
    } else {
      setSelectedCustomers(new Set());
    }
  };

  const handleEditCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowEditDialog(true);
  };

  const handleEmailCustomer = (customer: Customer) => {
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

  const handleViewDetails = (customerId: number) => {
    window.location.href = `/customer/${customerId}`;
  };

  const handleDeleteCustomer = (customer: Customer) => {
    setCustomerToDelete(customer);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (customerToDelete) {
      toast({
        title: "Customer Removed",
        description: `${customerToDelete.fullName} has been successfully removed from the system.`,
        variant: "destructive"
      });
      setShowDeleteDialog(false);
      setCustomerToDelete(null);
    }
  };

  const handleSendEmail = () => {
    toast({
      title: "Email Sent",
      description: `Email sent to ${selectedCustomers.size} customers.`,
    });
    setShowEmailDialog(false);
    setSelectedCustomers(new Set());
  };

  return {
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
  };
};