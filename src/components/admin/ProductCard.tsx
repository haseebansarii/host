
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Edit, Trash2, Package, Infinity } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  sale_price: number | null;
  on_sale: boolean;
  category: string | null;
  inventory_quantity: number;
  status: string;
  product_options: any;
  image_url: string | null;
}

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
  formatCurrency: (amount: number) => string;
  getStatusColor: (status: string) => string;
}

const ProductCard = ({ product, onEdit, onDelete, formatCurrency, getStatusColor }: ProductCardProps) => {
  const renderStock = () => {
    if (product.inventory_quantity === -1) {
      return (
        <span className="flex items-center text-muted-foreground">
          <Infinity className="w-4 h-4 mr-1 text-gray-500" />
          <span className="text-gray-500">Unlimited</span>
        </span>
      );
    }
    return `Stock: ${product.inventory_quantity}`;
  };

  return (
    <Card className="bg-card border-border hover:shadow-lg transition-shadow">
      <div className="aspect-square bg-muted rounded-t-lg overflow-hidden">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-16 h-16 text-muted-foreground" />
          </div>
        )}
      </div>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-lg">{product.name}</h3>
          <Badge className={`text-xs ${getStatusColor(product.status)}`}>
            {product.status}
          </Badge>
        </div>
        
        {product.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 text-left">
            {product.description}
          </p>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold">
                {product.on_sale && product.sale_price ? formatCurrency(product.sale_price) : formatCurrency(product.price)}
              </span>
              {product.on_sale && product.sale_price && (
                <span className="text-sm text-muted-foreground line-through ml-2">
                  {formatCurrency(product.price)}
                </span>
              )}
            </div>
            {product.on_sale && (
              <Badge variant="destructive" className="text-xs">
                SALE
              </Badge>
            )}
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground text-left">
              {renderStock()}
            </span>
          </div>

          {product.product_options?.sizes && product.product_options.sizes.length > 0 && (
            <div className="text-xs text-muted-foreground text-left">
              Sizes: {product.product_options.sizes.join(', ')}
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 pt-2">
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => onEdit(product)} 
            className="flex-1 flex items-center justify-center"
          >
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                size="sm" 
                variant="outline" 
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Product</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete "{product.name}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={() => onDelete(product.id)} 
                  className="bg-red-500 hover:bg-red-600"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
