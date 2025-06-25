
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, Plus, Edit, Trash2, Copy, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const AdminMerchandise = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    tags: "",
    status: "Draft"
  });

  const mockItems = [
    {
      id: 1,
      name: "Paranormal Investigation Kit",
      description: "Complete kit for ghost hunting with EMF detector, digital thermometer, and voice recorder",
      price: 89.99,
      category: "Equipment",
      tags: "Investigation, Tools, Ghost Hunter",
      status: "Live"
    },
    {
      id: 2,
      name: "Ghost Hunter T-Shirt",
      description: "Premium cotton t-shirt with Paranormal Holiday logo",
      price: 24.99,
      category: "Apparel",
      tags: "Shirt, Clothing, Logo",
      status: "Live"
    }
  ];

  const categories = ["Equipment", "Apparel", "Accessories", "Books", "Gift Vouchers", "Other"];

  const handleSave = () => {
    console.log("Saving merchandise:", formData);
    setShowCreateForm(false);
    setEditingItem(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      tags: "",
      status: "Draft"
    });
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      tags: item.tags,
      status: item.status
    });
    setShowCreateForm(true);
  };

  const handleDuplicate = (item) => {
    setFormData({
      name: `${item.name} (Copy)`,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      tags: item.tags,
      status: "Draft"
    });
    setShowCreateForm(true);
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
                <h1 className="text-3xl font-bold text-foreground mb-2">Manage Merchandise</h1>
                <p className="text-muted-foreground">Create and manage store products and merchandise</p>
              </div>
            </div>
            <Button onClick={() => setShowCreateForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Item
            </Button>
          </div>

          {showCreateForm && (
            <Card className="bg-card border-border mb-8">
              <CardHeader>
                <CardTitle>{editingItem ? "Edit Item" : "Create New Item"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="itemName">Item Name</Label>
                    <Input
                      id="itemName"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter item name"
                    />
                  </div>
                  
                  <div>
                    <Label>Category</Label>
                    <select 
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option value="">Select category</option>
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Enter item description"
                    rows={3}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="price">Price (AUD $)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      placeholder="0.00"
                    />
                  </div>
                  
                  <div>
                    <Label>Status</Label>
                    <select 
                      className="w-full p-2 border border-border rounded-md bg-background"
                      value={formData.status}
                      onChange={(e) => setFormData({...formData, status: e.target.value})}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Live">Live</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="tags">Tags (comma separated)</Label>
                  <Input
                    id="tags"
                    value={formData.tags}
                    onChange={(e) => setFormData({...formData, tags: e.target.value})}
                    placeholder="e.g., Shirt, Mug, Hat, Gift Voucher"
                  />
                </div>

                <div>
                  <Label>Image Upload</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-2">Drag and drop images here, or click to browse</p>
                    <Button variant="outline" size="sm">Choose Files</Button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button onClick={handleSave}>Save</Button>
                  <Button onClick={handleSave} variant="outline">Save & Publish to Store</Button>
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingItem(null);
                      setFormData({
                        name: "",
                        description: "",
                        price: "",
                        category: "",
                        tags: "",
                        status: "Draft"
                      });
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Merchandise Items</h2>
            
            <div className="grid gap-6">
              {mockItems.map((item) => (
                <Card key={item.id} className="bg-card border-border">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-6">
                      <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center">
                        <Upload className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold">{item.name}</h3>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              item.status === 'Live' 
                                ? 'bg-green-500/20 text-green-500' 
                                : 'bg-muted/20 text-muted-foreground'
                            }`}>
                              {item.status}
                            </span>
                            <Button size="sm" variant="outline" onClick={() => handleEdit(item)}>
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleDuplicate(item)}>
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-muted-foreground mb-4">{item.description}</p>
                        <div className="grid md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Price</p>
                            <p className="font-semibold">${item.price}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Category</p>
                            <p>{item.category}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Tags</p>
                            <p>{item.tags}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminMerchandise;
