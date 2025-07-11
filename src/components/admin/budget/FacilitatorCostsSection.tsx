import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Plus, Trash2 } from "lucide-react";
import { FacilitatorCost, PHASE_OPTIONS } from "@/types/budget";

interface FacilitatorCostsSectionProps {
  facilitatorCosts: FacilitatorCost[];
  totalGuests: number;
  onUpdateCost: (id: string, field: keyof FacilitatorCost, value: any) => void;
  onAddCost: () => void;
  onDeleteCost: (id: string) => void;
}

export const FacilitatorCostsSection = ({
  facilitatorCosts,
  totalGuests,
  onUpdateCost,
  onAddCost,
  onDeleteCost
}: FacilitatorCostsSectionProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Facilitator/Admin Costs</CardTitle>
        <Button onClick={onAddCost} className="bg-[#403514] hover:bg-[#403514]/80 text-[#E7B008]">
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
                    onValueChange={(value) => onUpdateCost(cost.id, "phase", value)}
                  >
                    <SelectTrigger className="bg-muted">
                      <SelectValue placeholder="Select phase" />
                    </SelectTrigger>
                    <SelectContent>
                      {PHASE_OPTIONS.map((phase) => (
                        <SelectItem key={phase} value={phase}>{phase}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Input
                    value={cost.description}
                    onChange={(e) => onUpdateCost(cost.id, "description", e.target.value)}
                    placeholder="Enter description"
                    className="bg-muted"
                  />
                </TableCell>
                <TableCell>
                  <Input
                    type="number"
                    value={cost.cost || ""}
                    onChange={(e) => onUpdateCost(cost.id, "cost", parseFloat(e.target.value) || 0)}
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
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-500/20"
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
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};