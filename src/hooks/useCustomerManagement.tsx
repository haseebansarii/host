
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export type CustomerListType = "all" | "next-room" | "vip";

interface Customer {
  id: string;
  name: string;
  email: string;
  events: number;
  totalSpent: number;
  status: string;
  phone?: string;
  joinDate: string;
  lastActivity: string;
  isAdmin: boolean;
}

export const useCustomerManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [activeList, setActiveList] = useState<CustomerListType>("all");
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);

  // Fetch real user profiles from Supabase
  const { data: profiles = [], isLoading } = useQuery({
    queryKey: ['customer-profiles'],
    queryFn: async () => {
      console.log('Fetching customer profiles...');
      
      // Get all user profiles
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*');

      if (profilesError) {
        console.error('Error fetching profiles:', profilesError);
        throw profilesError;
      }

      // Get booking data to determine customer activity
      const { data: bookingsData, error: bookingsError } = await supabase
        .from('bookings')
        .select('*');

      if (bookingsError) {
        console.error('Error fetching bookings:', bookingsError);
        // Don't throw here, just log the error and continue with empty bookings
      }

      // Get auth users to get email addresses
      const { data: authData, error: usersError } = await supabase.auth.admin.listUsers();
      const users = authData?.users || [];
      
      if (usersError) {
        console.error('Error fetching auth users:', usersError);
        // Continue without auth data if needed
      }

      console.log('Profiles data:', profilesData);
      console.log('Bookings data:', bookingsData);
      console.log('Auth users:', users);

      // Combine data to create customer objects
      const customers: Customer[] = (profilesData || []).map(profile => {
        // Find corresponding auth user for email
        const authUser = users.find(user => user.id === profile.id);
        
        // Count bookings for this user
        const userBookings = (bookingsData || []).filter(booking => 
          booking.email === authUser?.email
        );

        // Calculate total spent
        const totalSpent = userBookings.reduce((sum, booking) => 
          sum + (booking.amount_paid || 0), 0
        );

        return {
          id: profile.id,
          name: profile.full_name || authUser?.email || 'Unknown User',
          email: authUser?.email || '',
          events: userBookings.length,
          totalSpent: Number(totalSpent),
          status: userBookings.length > 0 ? 'Active' : 'VIP',
          phone: authUser?.phone || '',
          joinDate: new Date(profile.created_at || '').toLocaleDateString('en-AU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          lastActivity: new Date(profile.updated_at || profile.created_at || '').toLocaleDateString('en-AU', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          isAdmin: profile.is_admin || false
        };
      });

      return customers;
    }
  });

  const filteredCustomers = useMemo(() => {
    if (isLoading) return [];
    
    let customers = profiles;

    // Filter by list type
    if (activeList === "next-room") {
      customers = customers.filter(customer => customer.events > 0);
    } else if (activeList === "vip") {
      customers = customers.filter(customer => customer.events === 0);
    }

    // Filter by search term
    customers = customers.filter(customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort customers
    customers.sort((a, b) => {
      let aValue: any = a[sortBy as keyof Customer];
      let bValue: any = b[sortBy as keyof Customer];

      if (sortBy === "joinDate" || sortBy === "lastActivity") {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return customers;
  }, [profiles, searchTerm, sortBy, sortOrder, activeList, isLoading]);

  const handleSelectCustomer = (customerId: string) => {
    setSelectedCustomers(prev => 
      prev.includes(customerId) 
        ? prev.filter(id => id !== customerId)
        : [...prev, customerId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCustomers.length === filteredCustomers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filteredCustomers.map(c => c.id));
    }
  };

  const handleEmailSelected = (listType?: CustomerListType) => {
    let customersToEmail = selectedCustomers;
    
    if (listType) {
      const targetCustomers = listType === "next-room" 
        ? profiles.filter(c => c.events > 0)
        : listType === "vip"
        ? profiles.filter(c => c.events === 0)
        : profiles;
      
      customersToEmail = targetCustomers.map(c => c.id);
    }

    const emails = profiles
      .filter(c => customersToEmail.includes(c.id))
      .map(c => c.email)
      .filter(email => email) // Remove empty emails
      .join(";");

    if (emails) {
      try {
        window.location.href = `mailto:${emails}?subject=Message from Paranormal Tours`;
      } catch (error) {
        navigator.clipboard.writeText(emails).then(() => {
          toast({
            title: "Email Addresses Copied",
            description: `${customersToEmail.length} email addresses copied to clipboard.`,
          });
        });
      }
    } else {
      toast({
        title: "No Email Addresses",
        description: "No valid email addresses found for selected customers.",
        variant: "destructive"
      });
    }
  };

  const getListCounts = () => ({
    all: profiles.length,
    nextRoom: profiles.filter(c => c.events > 0).length,
    vip: profiles.filter(c => c.events === 0).length
  });

  return {
    searchTerm,
    setSearchTerm,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    activeList,
    setActiveList,
    selectedCustomers,
    setSelectedCustomers,
    filteredCustomers,
    handleSelectCustomer,
    handleSelectAll,
    handleEmailSelected,
    getListCounts,
    isLoading
  };
};
