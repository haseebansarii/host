import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, Edit, Trash2, Bed, Ticket, Utensils, Car, FileText, Settings } from "lucide-react";
import { BudgetItem, BUDGET_CATEGORIES } from "@/types/budget";
import { getVarianceColor, getActualCostColor } from "@/hooks/useBudgetCalculations";

interface BudgetBreakdownSectionProps {
  budgetItems: BudgetItem[];
  groupedBudgetItems: Record<string, BudgetItem[]>;
  onUpdateItem: (id: string, field: keyof BudgetItem, value: any) => void;
  onAddCustomRow: () => void;
  onAddSubcategory: (category: string) => void;
  onDeleteItem: (id: string) => void;
  onToggleEdit: (id: string) => void;
}

const CATEGORY_ICONS = {
  "Accommodation": Bed,
  "Tours & Experiences": Ticket,
  "Meals": Utensils,
  "Transport": Car,
  "Miscellaneous": FileText,
  "Custom": Settings
};

export const BudgetBreakdownSection = ({
  budgetItems,
  groupedBudgetItems,
  onUpdateItem,
  onAddCustomRow,
  onAddSubcategory,
  onDeleteItem,
  onToggleEdit
}: BudgetBreakdownSectionProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Budget Breakdown</CardTitle>
        <Button onClick={onAddCustomRow} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
          <Plus className="w-4 h-4 mr-2" />
          Add Custom Row
        </Button>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={["Accommodation"]} className="w-full">
          {BUDGET_CATEGORIES.map((category) => {
            const categoryItems = groupedBudgetItems[category.name] || [];
            const categoryEstimated = categoryItems.reduce((sum, item) => sum + (item.estimatedCost * item.nights), 0);
            const categoryActual = categoryItems.reduce((sum, item) => sum + (item.actualCost * item.nights), 0);
            const IconComponent = CATEGORY_ICONS[category.name as keyof typeof CATEGORY_ICONS];
            
            return (
              <AccordionItem key={category.name} value={category.name}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex justify-between items-center w-full mr-4">
                    <span className="flex items-center gap-2">
                      <IconComponent className="w-4 h-4" />
                      {category.name}
                    </span>
                    <div className="flex space-x-4 text-sm text-muted-foreground font-normal">
                      <span>Est: ${categoryEstimated.toFixed(2)}</span>
                      <span className={`${getActualCostColor(categoryEstimated, categoryActual)}`}>
                        Act: ${categoryActual.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Subcategory</TableHead>
                          <TableHead>{category.name === "Accommodation" ? "Nights" : "Qty"}</TableHead>
                          <TableHead className="text-muted-foreground font-normal">Est. Cost</TableHead>
                          <TableHead className="text-muted-foreground font-normal">Act. Cost</TableHead>
                          <TableHead className="text-muted-foreground font-normal">Total Est.</TableHead>
                          <TableHead className="text-muted-foreground font-normal">Total Act.</TableHead>
                          <TableHead className="text-muted-foreground font-normal">Variance</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {categoryItems.map((item) => {
                          const totalEstimated = item.estimatedCost * item.nights;
                          const totalActual = item.actualCost * item.nights;
                          const variance = totalActual - totalEstimated;
                          const variancePercentage = totalEstimated > 0 ? (variance / totalEstimated) * 100 : 0;
                          
                          return (
                            <TableRow key={item.id}>
                              <TableCell className="min-w-0">
                                {item.isEditing ? (
                                  <Input
                                    value={item.subcategory}
                                    onChange={(e) => onUpdateItem(item.id, "subcategory", e.target.value)}
                                    className="bg-muted border-primary"
                                  />
                                ) : (
                                  <span className="truncate">{item.subcategory}</span>
                                )}
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  value={item.nights || ""}
                                  onChange={(e) => onUpdateItem(item.id, "nights", parseInt(e.target.value) || 1)}
                                  className="w-16 bg-muted"
                                  min="1"
                                  placeholder="1"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  value={item.estimatedCost || ""}
                                  onChange={(e) => onUpdateItem(item.id, "estimatedCost", parseFloat(e.target.value) || 0)}
                                  className="w-24 bg-muted"
                                  placeholder="100"
                                  step="0.01"
                                />
                              </TableCell>
                              <TableCell>
                                <Input
                                  type="number"
                                  value={item.actualCost || ""}
                                  onChange={(e) => onUpdateItem(item.id, "actualCost", parseFloat(e.target.value) || 0)}
                                  className="w-24 bg-muted"
                                  placeholder="100"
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
                                    onClick={() => onToggleEdit(item.id)}
                                    className="h-8 w-8 p-0"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-[#8B0000]"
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
                                          onClick={() => onDeleteItem(item.id)}
                                          className="bg-red-600 hover:bg-red-700"
                                        >
                                          Delete
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                    
                    {/* Add Subcategory Button */}
                    <Button
                      onClick={() => onAddSubcategory(category.name)}
                      variant="outline"
                      size="sm"
                      className="w-full border-dashed"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add {category.name} Subcategory
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
};