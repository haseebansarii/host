
import { useParams, Navigate, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Mail, Calendar, DollarSign, Ghost, Star, ArrowLeft, Edit } from "lucide-react";
import { useState } from "react";

const CustomerDetail = () => {
  const { id } = useParams();
  const { user, loading, isAdmin } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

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

  // Mock customer data
  const mockCustomer = {
    id: 1,
    name: "John Smith",
    email: "john@example.com",
    joinDate: "15 January, 2025",
    totalSpent: 5600,
    memberStatus: "VIP Member",
    eventsAttended: [
      { id: 1, name: "Tasmania Paranormal Investigation", date: "15 December, 2024", cost: 2800 },
      { id: 2, name: "USA Paranormal Road Trip", date: "20 March, 2025", cost: 2800 },
    ],
    favoriteLocations: ["Port Arthur Historic Site", "The Stanley Hotel"],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-foreground">Customer Details</h1>
            </div>
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              <Edit className="w-4 h-4 mr-2" />
              {isEditing ? 'Save Changes' : 'Edit Customer'}
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Customer Info Card */}
            <Card className="bg-card border-border col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>Customer Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Full Name</p>
                    <p className="text-foreground font-medium">{mockCustomer.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <p className="text-foreground">{mockCustomer.email}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Join Date</p>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <p className="text-foreground">{mockCustomer.joinDate}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Spent</p>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <p className="text-foreground font-medium">${mockCustomer.totalSpent}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Member Status</p>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow" />
                      <p className="text-foreground font-medium">{mockCustomer.memberStatus}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Events History */}
            <Card className="bg-card border-border col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Ghost className="w-5 h-5" />
                  <span>Event History</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockCustomer.eventsAttended.map((event) => (
                    <div key={event.id} className="flex items-start justify-between p-4 rounded-lg border border-border">
                      <div>
                        <h3 className="font-medium text-foreground">{event.name}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4 mr-1" />
                            {event.date}
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <DollarSign className="w-4 h-4 mr-1" />
                            ${event.cost}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">View Details</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Favorite Locations */}
            <Card className="bg-card border-border col-span-1 lg:col-span-3">
              <CardHeader>
                <CardTitle>Favorite Locations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {mockCustomer.favoriteLocations.map((location, index) => (
                    <div key={index} className="p-4 rounded-lg border border-border">
                      <p className="text-foreground">{location}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default CustomerDetail;
