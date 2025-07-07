
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Store, ArrowLeft, Plus, Edit, Trash2, Upload, DollarSign, Tag, Copy } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { useState } from "react";

const AdminStoreManagement = () => {
  const [activeTab, setActiveTab] = useState("events");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const { toast } = useToast();

  const mockProducts = [
    {
      id: 1,
      name: "Paranormal Investigation Kit",
      price: 89.99,
      salePrice: 69.99,
      onSale: true,
      category: "Equipment",
      stock: 15,
      image: "/placeholder-product.jpg"
    },
    {
      id: 2,
      name: "Ghost Hunter T-Shirt",
      price: 24.99,
      salePrice: null,
      onSale: false,
      category: "Apparel",
      stock: 32,
      image: "/placeholder-product.jpg"
    }
  ];

  const mockEvents = [
    {
      id: 1,
      name: "Tasmania Paranormal Getaway",
      price: 2400,
      paymentPlans: ["4-Payment Plan", "3-Payment Plan"],
      capacity: 12,
      booked: 8,
      status: "Active"
    }
  ];

  const handleEdit = (item) => {
    console.log("Editing:", item);
    toast({
      title: "Edit Event",
      description: `Edit functionality for ${item.name} will be implemented here.`,
    });
  };

  const handleDuplicate = (item) => {
    console.log("Duplicating:", item);
    toast({
      title: "Duplicate Event",
      description: `${item.name} has been duplicated successfully.`,
    });
  };

  const handleManagePlans = (item) => {
    console.log("Managing plans for:", item);
    // Navigate to payment plans management
    window.location.href = `/admin/payment-plans/${item.id}`;
  };

  const handleDelete = (item) => {
    setItemToDelete(item);
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      toast({
        title: "Item Deleted",
        description: `${itemToDelete.name} has been removed.`,
        variant: "destructive"
      });
      setShowDeleteDialog(false);
      setItemToDelete(null);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 animate-fade-in-up">
            <div className="flex items-center">
              <Link to="/admin" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Store Management</h1>
                <p className="text-muted-foreground">Manage products, events, and merchandise</p>
              </div>
            </div>
          </div>

          {/* Removed the sort buttons as requested */}

          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Products & Merchandise</h2>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </div>

              <div className="grid gap-6">
                {mockProducts.map((product) => (
                  <Card key={product.id} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-6">
                        <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center">
                          <Upload className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-semibold">{product.name}</h3>
                            <div className="flex items-center space-x-2">
                              {product.onSale && (
                                <span className="px-2 py-1 bg-red-500/20 text-red-500 rounded-full text-xs">
                                  ON SALE
                                </span>
                              )}
                              <Button size="sm" variant="outline">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="outline">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                          <div className="grid md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Price</p>
                              <p className="flex items-center">
                                {product.onSale && (
                                  <span className="line-through text-muted-foreground mr-2">
                                    ${product.price}
                                  </span>
                                )}
                                <span className={product.onSale ? "text-red-500 font-semibold" : ""}>
                                  ${product.salePrice || product.price}
                                </span>
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Category</p>
                              <p>{product.category}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Stock</p>
                              <p>{product.stock} units</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Status</p>
                              <p className="text-green-500">Active</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === "events" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold flex items-center">
                <Store className="w-6 h-6 mr-2" />
                Events
              </h2>
                <Button 
                  className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                  onClick={() => {
                    // Navigate to event management page
                    window.location.href = '/admin/event-management';
                  }}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </div>

              <div className="grid gap-6">
                {mockEvents.map((event) => (
                  <Card key={event.id} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">{event.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            event.status === 'Active' 
                              ? 'bg-green-500/20 text-green-500' 
                              : 'bg-muted/20 text-muted-foreground'
                          }`}>
                            {event.status}
                          </span>
                          <Button size="sm" variant="outline" onClick={() => handleEdit(event)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDuplicate(event)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDelete(event)}
                            className="text-red-500 hover:text-red-700 hover:bg-[#371E1E]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Price</p>
                          <p className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />
                            ${event.price}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Capacity</p>
                          <p>{event.booked}/{event.capacity} booked</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Payment Plans</p>
                          <div className="flex flex-wrap gap-1">
                            {event.paymentPlans.map((plan, index) => (
                              <span key={index} className="px-2 py-1 bg-muted rounded text-xs">
                                {plan}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Actions</p>
                          <Button size="sm" variant="outline" onClick={() => handleManagePlans(event)}>
                            <Tag className="w-4 h-4 mr-1" />
                            Manage Plans
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogContent className="bg-[#371E1E] border-[#371E1E]">
              <AlertDialogHeader>
                <AlertDialogTitle className="text-[#BA1F1F]">Delete Item</AlertDialogTitle>
                <AlertDialogDescription className="text-[#BA1F1F]">
                  Are you sure you want to delete "{itemToDelete?.name}"? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="text-[#BA1F1F] border-[#BA1F1F]">Cancel</AlertDialogCancel>
                <AlertDialogAction 
                  onClick={confirmDelete}
                  className="bg-[#BA1F1F] text-white hover:bg-red-700"
                >
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminStoreManagement;
