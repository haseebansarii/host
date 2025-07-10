import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, DollarSign } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

interface BudgetItem {
  id: string;
  category: string;
  subcategory: string;
  estimatedCost: number;
  actualCost: number;
  isCustom?: boolean;
}

interface FacilitatorCost {
  id: string;
  phase: string;
  description: string;
  cost: number;
}

const AdminBudgetManagement = () => {
  const { user, loading, isAdmin } = useAuth();
  
  const [guestCount, setGuestCount] = useState<number>(20);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: "1", category: "Accommodation", subcategory: "Standard Room", estimatedCost: 8000, actualCost: 7500 },
    { id: "2", category: "Accommodation", subcategory: "Premium Room", estimatedCost: 12000, actualCost: 11800 },
    { id: "3", category: "Accommodation", subcategory: "Luxury Suite", estimatedCost: 18000, actualCost: 17200 },
    { id: "4", category: "Tours & Experiences", subcategory: "Ghost Tour", estimatedCost: 5000, actualCost: 4800 },
    { id: "5", category: "Tours & Experiences", subcategory: "Paranormal Investigation", estimatedCost: 8000, actualCost: 8200 },
    { id: "6", category: "Meals", subcategory: "Breakfast", estimatedCost: 2000, actualCost: 1900 },
    { id: "7", category: "Meals", subcategory: "Lunch", estimatedCost: 3000, actualCost: 2800 },
    { id: "8", category: "Meals", subcategory: "Dinner", estimatedCost: 4000, actualCost: 3900 },
    { id: "9", category: "Transport", subcategory: "Airport Transfer", estimatedCost: 1500, actualCost: 1600 },
    { id: "10", category: "Transport", subcategory: "Local Transport", estimatedCost: 2500, actualCost: 2300 },
    { id: "11", category: "Miscellaneous", subcategory: "Insurance", estimatedCost: 800, actualCost: 750 },
    { id: "12", category: "Miscellaneous", subcategory: "Equipment", estimatedCost: 1200, actualCost: 1100 },
  ]);

  const [facilitatorCosts, setFacilitatorCosts] = useState<FacilitatorCost[]>([
    { id: "1", phase: "Pre-Event", description: "Planning & Preparation", cost: 5000 },
    { id: "2", phase: "During Event", description: "Facilitation & Management", cost: 8000 },
    { id: "3", phase: "Post-Event", description: "Follow-up & Reporting", cost: 2000 },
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

  const addCustomRow = () => {
    const newItem: BudgetItem = {
      id: `custom-${Date.now()}`,
      category: "Custom",
      subcategory: "New Item",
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

  const totalEstimated = budgetItems.reduce((sum, item) => sum + item.estimatedCost, 0);
  const totalActual = budgetItems.reduce((sum, item) => sum + item.actualCost, 0);
  const totalFacilitatorCosts = facilitatorCosts.reduce((sum, cost) => sum + cost.cost, 0);
  const facilitatorCostPerGuest = guestCount > 0 ? totalFacilitatorCosts / guestCount : 0;

  const categories = ["Accommodation", "Tours & Experiences", "Meals", "Transport", "Miscellaneous", "Custom"];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8 animate-fade-in-up">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center">
                  <DollarSign className="w-8 h-8 mr-3" />
                  Budget Management
                </h1>
                <p className="text-muted-foreground">Track event costs and manage budgets</p>
              </div>
            </div>

            {/* Guest Count */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Event Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <Label htmlFor="guestCount">Number of Guests:</Label>
                  <Input
                    id="guestCount"
                    type="number"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value) || 0)}
                    className="w-24"
                    min="1"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Budget Items */}
            <Card className="mb-6">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Budget Breakdown</CardTitle>
                <Button onClick={addCustomRow} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Custom Row
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Category</TableHead>
                      <TableHead>Subcategory</TableHead>
                      <TableHead>Estimated Cost</TableHead>
                      <TableHead>Actual Cost</TableHead>
                      <TableHead>Variance</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgetItems.map((item) => {
                      const variance = item.actualCost - item.estimatedCost;
                      const variancePercentage = item.estimatedCost > 0 ? (variance / item.estimatedCost) * 100 : 0;
                      
                      return (
                        <TableRow key={item.id}>
                          <TableCell>
                            {item.isCustom ? (
                              <Select
                                value={item.category}
                                onValueChange={(value) => updateItem(item.id, "category", value)}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            ) : (
                              item.category
                            )}
                          </TableCell>
                          <TableCell>
                            {item.isCustom ? (
                              <Input
                                value={item.subcategory}
                                onChange={(e) => updateItem(item.id, "subcategory", e.target.value)}
                                placeholder="Enter subcategory"
                              />
                            ) : (
                              item.subcategory
                            )}
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.estimatedCost}
                              onChange={(e) => updateItem(item.id, "estimatedCost", parseFloat(e.target.value) || 0)}
                              className="w-32"
                            />
                          </TableCell>
                          <TableCell>
                            <Input
                              type="number"
                              value={item.actualCost}
                              onChange={(e) => updateItem(item.id, "actualCost", parseFloat(e.target.value) || 0)}
                              className="w-32"
                            />
                          </TableCell>
                          <TableCell>
                            <span className={variance >= 0 ? "text-red-500" : "text-green-500"}>
                              ${Math.abs(variance).toFixed(2)} ({variancePercentage.toFixed(1)}%)
                            </span>
                          </TableCell>
                          <TableCell>
                            {item.isCustom && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => deleteItem(item.id)}
                                className="text-red-500 hover:text-red-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Facilitator/Admin Costs */}
            <Card className="mb-6">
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
                          <Input
                            value={cost.phase}
                            onChange={(e) => updateFacilitatorCost(cost.id, "phase", e.target.value)}
                            placeholder="Enter phase"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            value={cost.description}
                            onChange={(e) => updateFacilitatorCost(cost.id, "description", e.target.value)}
                            placeholder="Enter description"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            value={cost.cost}
                            onChange={(e) => updateFacilitatorCost(cost.id, "cost", parseFloat(e.target.value) || 0)}
                            className="w-32"
                          />
                        </TableCell>
                        <TableCell>
                          ${(cost.cost / guestCount).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteFacilitatorCost(cost.id)}
                            className="text-red-500 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Summary */}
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
                  <CardTitle className="text-lg">Variance</CardTitle>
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