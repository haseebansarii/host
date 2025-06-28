
import { useState } from "react";

export interface Customer {
  id: number;
  name: string;
  email: string;
  events: number;
  totalSpent: number;
  status: string;
}

export interface Payment {
  id: number;
  customerId: number;
  customer: string;
  event: string;
  amount: number;
  date: string;
  dateDisplay: string;
  status: string;
  invoice: string;
}

export const useAdminData = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: string }>({ key: null, direction: 'asc' });

  // Mock data for demonstration
  const mockCustomers: Customer[] = [
    { id: 1, name: "John Smith", email: "john@example.com", events: 2, totalSpent: 5600, status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", events: 1, totalSpent: 2400, status: "Active" },
    { id: 3, name: "Mike Wilson", email: "mike@example.com", events: 1, totalSpent: 3200, status: "Pending" },
  ];

  // Recent sales sorted by date (descending) - most recent first
  const [mockPayments, setMockPayments] = useState<Payment[]>([
    { id: 3, customerId: 3, customer: "Mike Wilson", event: "USA Road Trip", amount: 800, date: "2025-12-16", dateDisplay: "16 December, 2025", status: "Pending", invoice: "INV-2024-003" },
    { id: 1, customerId: 1, customer: "John Smith", event: "Tasmania Getaway", amount: 800, date: "2025-12-15", dateDisplay: "15 December, 2025", status: "Completed", invoice: "INV-2024-001" },
    { id: 2, customerId: 2, customer: "Sarah Johnson", event: "Tasmania Getaway", amount: 800, date: "2025-12-14", dateDisplay: "14 December, 2025", status: "Completed", invoice: "INV-2024-002" },
  ]);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSort = (key: string) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedPayments = [...mockPayments].sort((a, b) => {
      let aValue: any = a[key as keyof Payment];
      let bValue: any = b[key as keyof Payment];

      // Handle different data types
      if (key === 'amount') {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (key === 'date') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      } else if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setMockPayments(sortedPayments);
    setSortConfig({ key, direction });
  };

  return {
    searchTerm,
    setSearchTerm,
    sortConfig,
    mockCustomers,
    mockPayments,
    filteredCustomers,
    handleSort
  };
};
