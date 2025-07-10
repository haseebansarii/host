import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, Trash2, DollarSign, Edit2, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

interface GuestCategory {
  id: string;
  label: string;
  guestCount: number;
  retailPrice: number;
  isCustom?: boolean;
}

interface BudgetItem {
  id: string;
  category: string;
  subcategory: string;
  quantity: number;
  estimatedCost: number;
  actualCost: number;
  isCustom?: boolean;
  isEditing?: boolean;
}

interface FacilitatorCost {
  id: string;
  phase: string;
  description: string;
  cost: number;
}

const AdminBudgetManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  
  const [guestCategories, setGuestCategories] = useState<GuestCategory[]>([
    { id: "1", label: "Private Room", guestCount: 0, retailPrice: 0 },
    { id: "2", label: "Twin Share", guestCount: 0, retailPrice: 0 },
    { id: "3", label: "Double", guestCount: 0, retailPrice: 0 },
  ]);

  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: "1", category: "Accommodation", subcategory: "Standard Room", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "2", category: "Accommodation", subcategory: "Premium Room", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "3", category: "Accommodation", subcategory: "Luxury Suite", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "4", category: "Tours & Experiences", subcategory: "Ghost Tour", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "5", category: "Tours & Experiences", subcategory: "Paranormal Investigation", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "6", category: "Meals", subcategory: "Breakfast", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "7", category: "Meals", subcategory: "Lunch", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "8", category: "Meals", subcategory: "Dinner", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "9", category: "Transport", subcategory: "Airport Transfer", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "10", category: "Transport", subcategory: "Local Transport", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "11", category: "Miscellaneous", subcategory: "Insurance", quantity: 1, estimatedCost: 0, actualCost: 0 },
    { id: "12", category: "Miscellaneous", subcategory: "Equipment", quantity: 1, estimatedCost: 0, actualCost: 0 },
  ]);

  const [facilitatorCosts, setFacilitatorCosts] = useState<FacilitatorCost[]>([
    { id: "1", phase: "Pre-Event", description: "Planning & Preparation", cost: 0 },
    { id: "2", phase: "During Event", description: "Facilitation & Management", cost: 0 },
    { id: "3", phase: "Post-Event", description: "Follow-up & Reporting", cost: 0 },
  ]);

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
      quantity: 1,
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

  // Calculations
  const totalGuests = guestCategories.reduce((sum, cat) => sum + cat.guestCount, 0);
  const totalEstimated = budgetItems.reduce((sum, item) => sum + (item.estimatedCost * item.quantity), 0);
  const totalActual = budgetItems.reduce((sum, item) => sum + (item.actualCost * item.quantity), 0);
  const totalFacilitatorCosts = facilitatorCosts.reduce((sum, cost) => sum + cost.cost, 0);
  const facilitatorCostPerGuest = totalGuests > 0 ? totalFacilitatorCosts / totalGuests : 0;
  const totalRevenue = guestCategories.reduce((sum, cat) => sum + (cat.guestCount * cat.retailPrice), 0);
  const totalProfit = totalRevenue - totalActual - totalFacilitatorCosts;
  const profitPerGuest = totalGuests > 0 ? totalProfit / totalGuests : 0;

  const categories = ["Accommodation", "Tours & Experiences", "Meals", "Transport", "Miscellaneous", "Custom"];
  const phaseOptions = ["Pre-Event", "During Event", "Post-Event", "Custom"];

  const getVarianceColor = (estimated: number, actual: number) => {
    if (estimated === 0 && actual === 0) return "text-muted-foreground";
    if (actual === 0 && estimated > 0) return "text-yellow-500";
    if (actual === estimated) return "text-green-500";
    return actual > estimated ? "text-red-500" : "text-green-500";
  };

  const groupedBudgetItems = categories.reduce((acc, category) => {
    acc[category] = budgetItems.filter(item => item.category === category);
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

            {/* Guest Categories Configuration */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Guest Categories & Pricing</CardTitle>
                <Button onClick={addGuestCategory} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Category
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {guestCategories.map((category) => (
                    <div key={category.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <Label className="font-medium">Category Label</Label>
                        {category.isCustom && (
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-red-500 hover:text-red-600 hover:bg-red-50">
                                <X className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Guest Category</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete this guest category? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => deleteGuestCategory(category.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        )}
                      </div>
                      <Input
                        value={category.label}
                        onChange={(e) => updateGuestCategory(category.id, "label", e.target.value)}
                        placeholder="e.g. Private Room"
                        className="bg-muted"
                      />
                      <div>
                        <Label>Number of Guests</Label>
                        <Input
                          type="number"
                          value={category.guestCount || ""}
                          onChange={(e) => updateGuestCategory(category.id, "guestCount", parseInt(e.target.value) || 0)}
                          placeholder="e.g. 5"
                          min="0"
                          className="bg-muted"
                        />
                      </div>
                      <div>
                        <Label>Retail Price per Person</Label>
                        <Input
                          type="number"
                          value={category.retailPrice || ""}
                          onChange={(e) => updateGuestCategory(category.id, "retailPrice", parseFloat(e.target.value) || 0)}
                          placeholder="e.g. $2500"
                          min="0"
                          step="0.01"
                          className="bg-muted"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Guests</p>
                      <p className="text-xl font-bold">{totalGuests}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Revenue</p>
                      <p className="text-xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Projected Profit</p>
                      <p className={`text-xl font-bold ${totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${totalProfit.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Profit per Guest</p>
                      <p className={`text-xl font-bold ${profitPerGuest >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        ${profitPerGuest.toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Budget Breakdown by Category */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Budget Breakdown</CardTitle>
                <Button onClick={addCustomRow} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Row
                </Button>
              </CardHeader>
              <CardContent>
                <Accordion type="multiple" defaultValue={["Accommodation"]} className="w-full">
                  {categories.map((category) => {
                    const categoryItems = groupedBudgetItems[category] || [];
                    const categoryEstimated = categoryItems.reduce((sum, item) => sum + (item.estimatedCost * item.quantity), 0);
                    const categoryActual = categoryItems.reduce((sum, item) => sum + (item.actualCost * item.quantity), 0);
                    
                    return (
                      <AccordionItem key={category} value={category}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex justify-between items-center w-full mr-4">
                            <span>{category}</span>
                            <div className="flex space-x-4 text-sm">
                              <span>Est: ${categoryEstimated.toFixed(2)}</span>
                              <span>Act: ${categoryActual.toFixed(2)}</span>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Subcategory</TableHead>
                                <TableHead>Qty</TableHead>
                                <TableHead>Est. Cost</TableHead>
                                <TableHead>Act. Cost</TableHead>
                                <TableHead>Total Est.</TableHead>
                                <TableHead>Total Act.</TableHead>
                                <TableHead>Variance</TableHead>
                                <TableHead>Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {categoryItems.map((item) => {
                                const totalEstimated = item.estimatedCost * item.quantity;
                                const totalActual = item.actualCost * item.quantity;
                                const variance = totalActual - totalEstimated;
                                const variancePercentage = totalEstimated > 0 ? (variance / totalEstimated) * 100 : 0;
                                
                                return (
                                  <TableRow key={item.id}>
                                    <TableCell>
                                      {item.isEditing ? (
                                        <Input
                                          value={item.subcategory}
                                          onChange={(e) => updateItem(item.id, "subcategory", e.target.value)}
                                          className="bg-muted"
                                        />
                                      ) : (
                                        item.subcategory
                                      )}
                                    </TableCell>
                                    <TableCell>
                                      <Input
                                        type="number"
                                        value={item.quantity || ""}
                                        onChange={(e) => updateItem(item.id, "quantity", parseInt(e.target.value) || 1)}
                                        className="w-16 bg-muted"
                                        min="1"
                                        placeholder="1"
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Input
                                        type="number"
                                        value={item.estimatedCost || ""}
                                        onChange={(e) => updateItem(item.id, "estimatedCost", parseFloat(e.target.value) || 0)}
                                        className="w-24 bg-muted"
                                        placeholder="$100"
                                        step="0.01"
                                      />
                                    </TableCell>
                                    <TableCell>
                                      <Input
                                        type="number"
                                        value={item.actualCost || ""}
                                        onChange={(e) => updateItem(item.id, "actualCost", parseFloat(e.target.value) || 0)}
                                        className="w-24 bg-muted"
                                        placeholder="$100"
                                        step="0.01"
                                      />
                                    </TableCell>
                                    <TableCell>${totalEstimated.toFixed(2)}</TableCell>
                                    <TableCell>${totalActual.toFixed(2)}</TableCell>
                                    <TableCell>
                                      <span className={getVarianceColor(totalEstimated, totalActual)}>
                                        ${Math.abs(variance).toFixed(2)} ({Math.abs(variancePercentage).toFixed(1)}%)
                                      </span>
                                    </TableCell>
                                    <TableCell>
                                      <div className="flex space-x-1">
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => toggleEditItem(item.id)}
                                          className="h-8 w-8 p-0"
                                        >
                                          <Edit2 className="h-4 w-4" />
                                        </Button>
                                        {item.isCustom && (
                                          <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                              <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                                              >
                                                <Trash2 className="h-4 w-4" />
                                              </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                              <AlertDialogHeader>
                                                <AlertDialogTitle>Delete Budget Item</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                  Are you sure you want to delete "{item.subcategory}"? This action cannot be undone.
                                                </AlertDialogDescription>
                                              </AlertDialogHeader>
                                              <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction 
                                                  onClick={() => deleteItem(item.id)}
                                                  className="bg-red-600 hover:bg-red-700"
                                                >
                                                  Delete
                                                </AlertDialogAction>
                                              </AlertDialogFooter>
                                            </AlertDialogContent>
                                          </AlertDialog>
                                        )}
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                );
                              })}
                            </TableBody>
                          </Table>
                        </AccordionContent>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
              </CardContent>
            </Card>

            {/* Facilitator/Admin Costs */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Facilitator/Admin Costs</CardTitle>
                <Button onClick={addFacilitatorCost} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Cost
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phase</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Total Cost</TableHead>
                      <TableHead>Cost Per Guest</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {facilitatorCosts.map((cost) => (
                      <TableRow key={cost.id}>
                        <TableCell>
                          <Select
                            value={cost.phase}
                            onValueChange={(value) => updateFacilitatorCost(cost.id, "phase", value)}
                          >
                            <SelectTrigger className="bg-muted">
                              <SelectValue placeholder="Select phase" />
                            </SelectTrigger>
                            <SelectContent>
                              {phaseOptions.map((phase) => (
                                <SelectItem key={phase} value={phase}>{phase}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Input
                            value={cost.description}
                            onChange={(e) => updateFacilitatorCost(cost.id, "description", e.target.value)}
                            placeholder="Enter description"
                            className="bg-muted"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={cost.cost || ""}
                            onChange={(e) => updateFacilitatorCost(cost.id, "cost", parseFloat(e.target.value) || 0)}
                            className="w-32 bg-muted"
                            placeholder="$1000"
                            step="0.01"
                          />
                        </TableCell>
                        <TableCell>
                          ${totalGuests > 0 ? (cost.cost / totalGuests).toFixed(2) : "0.00"}
                        </TableCell>
                        <TableCell>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Facilitator Cost</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete "{cost.description}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => deleteFacilitatorCost(cost.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Total Estimated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-blue-500">${totalEstimated.toFixed(2)}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Total Actual</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-500">${totalActual.toFixed(2)}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Budget Variance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`text-2xl font-bold ${totalActual - totalEstimated >= 0 ? 'text-red-500' : 'text-green-500'}`}>
                    ${Math.abs(totalActual - totalEstimated).toFixed(2)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {totalEstimated > 0 ? (((totalActual - totalEstimated) / totalEstimated) * 100).toFixed(1) : 0}%
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Facilitator Cost/Guest</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-purple-500">${facilitatorCostPerGuest.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">
                    Total: ${totalFacilitatorCosts.toFixed(2)}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default AdminBudgetManagement;