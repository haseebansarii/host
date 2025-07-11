import { useState } from "react";
import { DollarSign } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { GuestCategory, BudgetItem, FacilitatorCost, BUDGET_CATEGORIES } from "@/types/budget";
import { useBudgetCalculations } from "@/hooks/useBudgetCalculations";
import { GuestCategoriesSection } from "@/components/admin/budget/GuestCategoriesSection";
import { BudgetBreakdownSection } from "@/components/admin/budget/BudgetBreakdownSection";
import { FacilitatorCostsSection } from "@/components/admin/budget/FacilitatorCostsSection";
import { SummaryCards } from "@/components/admin/budget/SummaryCards";

const AdminBudgetManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  
  const [guestCategories, setGuestCategories] = useState<GuestCategory[]>([
    { id: "1", label: "Private Room", guestCount: 0, retailPrice: 0 },
    { id: "2", label: "Twin Share", guestCount: 0, retailPrice: 0 },
    { id: "3", label: "Double", guestCount: 0, retailPrice: 0 },
  ]);

  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: "1", category: "Accommodation", subcategory: "Standard Room", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "2", category: "Accommodation", subcategory: "Premium Room", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "3", category: "Accommodation", subcategory: "Luxury Suite", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "4", category: "Tours & Experiences", subcategory: "Ghost Tour", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "5", category: "Tours & Experiences", subcategory: "Paranormal Investigation", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "6", category: "Meals", subcategory: "Breakfast", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "7", category: "Meals", subcategory: "Lunch", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "8", category: "Meals", subcategory: "Dinner", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "9", category: "Transport", subcategory: "Airport Transfer", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "10", category: "Transport", subcategory: "Local Transport", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "11", category: "Miscellaneous", subcategory: "Insurance", nights: 1, estimatedCost: 0, actualCost: 0 },
    { id: "12", category: "Miscellaneous", subcategory: "Equipment", nights: 1, estimatedCost: 0, actualCost: 0 },
  ]);

  const [facilitatorCosts, setFacilitatorCosts] = useState<FacilitatorCost[]>([
    { id: "1", phase: "Pre-Event Planning", description: "Planning & Preparation", cost: 0 },
    { id: "2", phase: "During Trip", description: "Facilitation & Management", cost: 0 },
    { id: "3", phase: "After Trip", description: "Follow-up & Reporting", cost: 0 },
  ]);

  const calculations = useBudgetCalculations(guestCategories, budgetItems, facilitatorCosts);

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

  // Guest Category Functions
  const addGuestCategory = () => {
    const newCategory: GuestCategory = {
      id: `guest-${Date.now()}`,
      label: "Custom Category",
      guestCount: 0,
      retailPrice: 0,
      isCustom: true,
    };
    setGuestCategories([...guestCategories, newCategory]);
  };

  const updateGuestCategory = (id: string, field: keyof GuestCategory, value: any) => {
    setGuestCategories(guestCategories.map(cat => 
      cat.id === id ? { ...cat, [field]: value } : cat
    ));
  };

  const deleteGuestCategory = (id: string) => {
    setGuestCategories(guestCategories.filter(cat => cat.id !== id));
  };

  // Budget Item Functions
  const addCustomRow = () => {
    const newItem: BudgetItem = {
      id: `custom-${Date.now()}`,
      category: "Custom",
      subcategory: "New Item",
      nights: 1,
      estimatedCost: 0,
      actualCost: 0,
      isCustom: true,
    };
    setBudgetItems([...budgetItems, newItem]);
  };

  const deleteItem = (id: string) => {
    setBudgetItems(budgetItems.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof BudgetItem, value: any) => {
    setBudgetItems(budgetItems.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const toggleEditItem = (id: string) => {
    setBudgetItems(budgetItems.map(item => 
      item.id === id ? { ...item, isEditing: !item.isEditing } : item
    ));
  };

  // Facilitator Cost Functions
  const addFacilitatorCost = () => {
    const newCost: FacilitatorCost = {
      id: `facilitator-${Date.now()}`,
      phase: "Custom",
      description: "New Cost",
      cost: 0,
    };
    setFacilitatorCosts([...facilitatorCosts, newCost]);
  };

  const deleteFacilitatorCost = (id: string) => {
    setFacilitatorCosts(facilitatorCosts.filter(cost => cost.id !== id));
  };

  const updateFacilitatorCost = (id: string, field: keyof FacilitatorCost, value: any) => {
    setFacilitatorCosts(facilitatorCosts.map(cost => 
      cost.id === id ? { ...cost, [field]: value } : cost
    ));
  };

  const groupedBudgetItems = BUDGET_CATEGORIES.reduce((acc, category) => {
    acc[category.name] = budgetItems.filter(item => item.category === category.name);
    return acc;
  }, {} as Record<string, BudgetItem[]>);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-8 animate-fade-in-up">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center">
                  <DollarSign className="w-8 h-8 mr-3" />
                  Budget Management
                </h1>
                <p className="text-muted-foreground">Track event costs and manage budgets for multi-day travel events</p>
              </div>
            </div>

            <GuestCategoriesSection
              guestCategories={guestCategories}
              onUpdateCategory={updateGuestCategory}
              onAddCategory={addGuestCategory}
              onDeleteCategory={deleteGuestCategory}
              totalGuests={calculations.totalGuests}
              totalRevenue={calculations.totalRevenue}
              totalProfit={calculations.totalProfit}
              profitPerGuest={calculations.profitPerGuest}
              singleSupplement={calculations.singleSupplement}
            />

            <BudgetBreakdownSection
              budgetItems={budgetItems}
              groupedBudgetItems={groupedBudgetItems}
              onUpdateItem={updateItem}
              onAddCustomRow={addCustomRow}
              onDeleteItem={deleteItem}
              onToggleEdit={toggleEditItem}
            />

            <FacilitatorCostsSection
              facilitatorCosts={facilitatorCosts}
              totalGuests={calculations.totalGuests}
              onUpdateCost={updateFacilitatorCost}
              onAddCost={addFacilitatorCost}
              onDeleteCost={deleteFacilitatorCost}
            />

            <SummaryCards
              totalEstimated={calculations.totalEstimated}
              totalActual={calculations.totalActual}
              facilitatorCostPerGuest={calculations.facilitatorCostPerGuest}
              totalFacilitatorCosts={calculations.totalFacilitatorCosts}
            />
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default AdminBudgetManagement;