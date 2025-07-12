import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import { FacilitatorCost } from "@/types/budget";

interface FacilitatorPhaseSectionProps {
  phase: string;
  costs: FacilitatorCost[];
  facilitatorCount: number;
  totalGuests: number;
  onUpdateCost: (id: string, field: keyof FacilitatorCost, value: any) => void;
  onUpdateFacilitatorCount: (count: number) => void;
  onAddCost: () => void;
  onDeleteCost: (id: string) => void;
}

export const FacilitatorPhaseSection = ({
  phase,
  costs,
  facilitatorCount,
  totalGuests,
  onUpdateCost,
  onUpdateFacilitatorCount,
  onAddCost,
  onDeleteCost
}: FacilitatorPhaseSectionProps) => {
  const totalPhaseCost = costs.reduce((sum, cost) => {
    const costTotal = cost.isSharedCost ? cost.cost : cost.cost * facilitatorCount;
    return sum + costTotal;
  }, 0);
  const costPerGuest = totalGuests > 0 ? totalPhaseCost / totalGuests : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{phase}</CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            Total: ${totalPhaseCost.toFixed(2)} | Per Guest: ${costPerGuest.toFixed(2)}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor={`facilitators-${phase}`} className="text-sm">Facilitators:</Label>
            <Input
              id={`facilitators-${phase}`}
              type="number"
              value={facilitatorCount}
              onChange={(e) => onUpdateFacilitatorCount(parseInt(e.target.value) || 1)}
              className="w-16 bg-muted"
              min="1"
            />
          </div>
          <Button onClick={onAddCost} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
            <Plus className="w-4 h-4 mr-2" />
            Add Cost
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {costs.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Description</TableHead>
                <TableHead>Cost Type</TableHead>
                <TableHead>Unit Cost</TableHead>
                <TableHead>Total Cost</TableHead>
                <TableHead>Cost Per Guest</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {costs.map((cost) => {
                const totalCost = cost.isSharedCost ? cost.cost : cost.cost * facilitatorCount;
                const costPerGuestForItem = totalGuests > 0 ? totalCost / totalGuests : 0;
                
                return (
                  <TableRow key={cost.id}>
                    <TableCell>
                      <Input
                        value={cost.description}
                        onChange={(e) => onUpdateCost(cost.id, "description", e.target.value)}
                        placeholder="e.g., Flight, Insurance"
                        className="bg-muted"
                      />
                    </TableCell>
                    <TableCell>
                      <Select 
                        value={cost.isSharedCost ? "shared" : "per-facilitator"} 
                        onValueChange={(value) => onUpdateCost(cost.id, "isSharedCost", value === "shared")}
                      >
                        <SelectTrigger className="bg-muted">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="per-facilitator">Per Facilitator</SelectItem>
                          <SelectItem value="shared">Shared Cost</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={cost.cost || ""}
                        onChange={(e) => onUpdateCost(cost.id, "cost", parseFloat(e.target.value) || 0)}
                        className="w-24 bg-muted"
                        placeholder="100"
                        step="1"
                      />
                    </TableCell>
                    <TableCell>${totalCost.toFixed(2)}</TableCell>
                    <TableCell>${costPerGuestForItem.toFixed(2)}</TableCell>
                    <TableCell>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-900/20"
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
                              onClick={() => onDeleteCost(cost.id)}
                              className="bg-red-600 hover:bg-red-700"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No costs added yet</p>
            <Button 
              onClick={onAddCost} 
              variant="outline" 
              className="mt-2"
            >
              Add First Cost
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};