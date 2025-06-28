
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft, User, Save } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const AdminEditCustomer = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    memberStatus: "VIP Member"
  });

  // Load customer data
  useEffect(() => {
    // Mock data - in real app, load from database
    const mockCustomer = {
      fullName: "John Smith",
      email: "john@example.com",
      phone: "+1 555-0123",
      memberStatus: "VIP Member"
    };
    setFormData(mockCustomer);
  }, [customerId]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally update database
    console.log("Updating customer:", formData);
    
    toast({
      title: "Customer updated successfully!",
      description: `${formData.fullName}'s details have been updated.`,
    });

    // Navigate back to customer management
    navigate("/admin/customers");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center mb-8 animate-fade-in-up">
            <Link to="/admin/customers" className="mr-4">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Customers
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Edit Customer</h1>
              <p className="text-muted-foreground">Update customer account details</p>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl text-foreground flex items-center">
                <User className="w-5 h-5 mr-2" />
                Customer Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder="Enter customer's full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="Enter email address"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="memberStatus">Member Status</Label>
                  <Select value={formData.memberStatus} onValueChange={(value) => handleInputChange("memberStatus", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select member status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="VIP Member">VIP Member</SelectItem>
                      <SelectItem value="Premium Member">Premium Member</SelectItem>
                      <SelectItem value="Standard Member">Standard Member</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end space-x-4 pt-6">
                  <Link to="/admin/customers">
                    <Button variant="outline">Cancel</Button>
                  </Link>
                  <Button type="submit">
                    <Save className="w-4 h-4 mr-2" />
                    Update Customer
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminEditCustomer;
