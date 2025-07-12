import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, X } from "lucide-react";
import { GuestCategory } from "@/types/budget";

interface GuestCategoriesSectionProps {
  guestCategories: GuestCategory[];
  onUpdateCategory: (id: string, field: keyof GuestCategory, value: any) => void;
  onAddCategory: () => void;
  onDeleteCategory: (id: string) => void;
  totalGuests: number;
  totalRevenue: number;
  totalProfit: number;
  profitPerGuest: number;
  profitPerCategory: Array<GuestCategory & { estimatedProfitPerGuest: number; actualProfitPerGuest: number }>;
  singleSupplement: number;
}

export const GuestCategoriesSection = ({
  guestCategories,
  onUpdateCategory,
  onAddCategory,
  onDeleteCategory,
  totalGuests,
  totalRevenue,
  totalProfit,
  profitPerGuest,
  profitPerCategory,
  singleSupplement
}: GuestCategoriesSectionProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Guest Categories & Pricing</CardTitle>
        <Button onClick={onAddCategory} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
          <Plus className="w-4 h-4 mr-2" />
          Add Custom Category
        </Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {guestCategories.map((category) => {
            const categoryProfit = profitPerCategory.find(p => p.id === category.id);
            
            return (
              <div key={category.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="font-medium">Category Label</Label>
                  {category.isCustom && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/20">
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
                            onClick={() => onDeleteCategory(category.id)}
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
                  onChange={(e) => onUpdateCategory(category.id, "label", e.target.value)}
                  placeholder="e.g. Private Room"
                  className="bg-muted"
                />
                <div>
                  <Label>Number of Guests</Label>
                  <Input
                    type="number"
                    value={category.guestCount || ""}
                    onChange={(e) => onUpdateCategory(category.id, "guestCount", parseInt(e.target.value) || 0)}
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
                    onChange={(e) => onUpdateCategory(category.id, "retailPrice", parseFloat(e.target.value) || 0)}
                    placeholder="e.g. $2500"
                    min="0"
                    step="0.01"
                    className="bg-muted"
                  />
                </div>
                
                {/* Profit per guest for this category - Estimate vs Actual */}
                {categoryProfit && category.guestCount > 0 && (
                  <div className="pt-2 border-t">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <p className="text-xs text-muted-foreground">Est. Profit/Guest</p>
                        <p className={`text-sm font-bold ${categoryProfit.estimatedProfitPerGuest >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${categoryProfit.estimatedProfitPerGuest.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Act. Profit/Guest</p>
                        <p className={`text-sm font-bold ${categoryProfit.actualProfitPerGuest >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          ${categoryProfit.actualProfitPerGuest.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {singleSupplement > 0 && (
          <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <h4 className="font-medium text-yellow-600 mb-2">Single Supplement Calculation</h4>
            <p className="text-sm text-muted-foreground">
              Single Supplement: <span className="font-medium text-yellow-600">${singleSupplement.toFixed(2)}</span>
              <br />
              <span className="text-xs">Difference between private room cost and shared room cost per person</span>
            </p>
          </div>
        )}
        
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
  );
};