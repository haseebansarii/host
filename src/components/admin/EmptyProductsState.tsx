
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Plus } from "lucide-react";

interface EmptyProductsStateProps {
  searchTerm: string;
  onAddNew: () => void;
}

const EmptyProductsState = ({ searchTerm, onAddNew }: EmptyProductsStateProps) => {
  return (
    <Card className="bg-card border-border">
      <CardContent className="p-12 text-center">
        <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">No Products Found</h3>
        <p className="text-muted-foreground mb-4">
          {searchTerm ? 'No products match your search criteria.' : 'Get started by adding your first product.'}
        </p>
        <Button onClick={onAddNew}>
          <Plus className="w-4 h-4 mr-2" />
          Add Your First Product
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyProductsState;
