
import { useState, useMemo } from "react";
import { useToast } from "@/hooks/use-toast";

export type CustomerListType = "all" | "next-room" | "vip";

interface Customer {
  id: number;
  name: string;
  email: string;
  events: number;
  totalSpent: number;
  status: string;
  phone: string;
  joinDate: string;
  lastActivity: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  eventHistory: Array<{
    id: number;
    name: string;
    date: string;
    status: string;
    amountPaid: number;
  }>;
}

export const useCustomerManagement = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [activeList, setActiveList] = useState<CustomerListType>("all");
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);

  // Extended mock data including VIP customers (registered but no events)
  const allCustomers: Customer[] = [
    {
      id: 1,
      name: "John Smith",
      email: "john@example.com",
      events: 2,
      totalSpent: 5600,
      status: "Active",
      phone: "+61 2 9876 5432",
      joinDate: "15th January, 2025",
      lastActivity: "20th December, 2025",
      emergencyContact: {
        name: "Jane Smith",
        phone: "+61 2 9876 5433",
        relationship: "Spouse"
      },
      eventHistory: [
        { id: 1, name: "Tasmania Getaway", date: "2025-12-15", status: "Completed", amountPaid: 2800 },
        { id: 2, name: "USA Road Trip", date: "2025-12-20", status: "Upcoming", amountPaid: 2800 }
      ]
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah@example.com",
      events: 1,
      totalSpent: 2400,
      status: "Active",
      phone: "+61 3 8765 4321",
      joinDate: "22nd March, 2025",
      lastActivity: "18th December, 2025",
      emergencyContact: {
        name: "Mike Johnson",
        phone: "+61 3 8765 4322",
        relationship: "Brother"
      },
      eventHistory: [
        { id: 3, name: "Tasmania Getaway", date: "2025-12-14", status: "Completed", amountPaid: 2400 }
      ]
    },
    {
      id: 3,
      name: "Mike Wilson",
      email: "mike@example.com",
      events: 1,
      totalSpent: 3200,
      status: "Pending",
      phone: "+61 7 7654 3210",
      joinDate: "10th May, 2025",
      lastActivity: "15th December, 2025",
      emergencyContact: {
        name: "Lisa Wilson",
        phone: "+61 7 7654 3211",
        relationship: "Wife"
      },
      eventHistory: [
        { id: 4, name: "USA Road Trip", date: "2025-12-16", status: "Pending", amountPaid: 800 }
      ]
    },
    // VIP customers (registered but no events)
    {
      id: 4,
      name: "Emma Davis",
      email: "emma@example.com",
      events: 0,
      totalSpent: 0,
      status: "VIP",
      phone: "+61 4 1234 5678",
      joinDate: "2nd January, 2025",
      lastActivity: "5th January, 2025",
      emergencyContact: {
        name: "Tom Davis",
        phone: "+61 4 1234 5679",
        relationship: "Husband"
      },
      eventHistory: []
    },
    {
      id: 5,
      name: "David Brown",
      email: "david@example.com",
      events: 0,
      totalSpent: 0,
      status: "VIP",
      phone: "+61 8 9876 5432",
      joinDate: "28th December, 2024",
      lastActivity: "30th December, 2024",
      emergencyContact: {
        name: "Mary Brown",
        phone: "+61 8 9876 5433",
        relationship: "Wife"
      },
      eventHistory: []
    }
  ];

  const filteredCustomers = useMemo(() => {
    let customers = allCustomers;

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
        aValue = new Date(aValue.split(' ').reverse().join('-'));
        bValue = new Date(bValue.split(' ').reverse().join('-'));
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
  }, [searchTerm, sortBy, sortOrder, activeList]);

  const handleSelectCustomer = (customerId: number) => {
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
        ? allCustomers.filter(c => c.events > 0)
        : listType === "vip"
        ? allCustomers.filter(c => c.events === 0)
        : allCustomers;
      
      customersToEmail = targetCustomers.map(c => c.id);
    }

    const emails = allCustomers
      .filter(c => customersToEmail.includes(c.id))
      .map(c => c.email)
      .join(";");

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
  };

  const getListCounts = () => ({
    all: allCustomers.length,
    nextRoom: allCustomers.filter(c => c.events > 0).length,
    vip: allCustomers.filter(c => c.events === 0).length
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
    getListCounts
  };
};
