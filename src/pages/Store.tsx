
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { ShoppingBag, Filter, Calendar, Shirt, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Store = () => {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();
  const location = useLocation();
  const canGoBack = location.state?.from === '/dashboard';

  const products = [
    {
      id: 1,
      name: "Tasmania Paranormal Getaway",
      type: "event",
      price: 2400,
      image: "/lovable-uploads/c3b96909-7d97-4d03-8d02-8d6d159b0b0f.png",
      description: "4-night paranormal investigation experience",
      status: "booking"
    },
    {
      id: 2,
      name: "USA Paranormal Road Trip",
      type: "event",
      price: 3200,
      image: "/lovable-uploads/3d1461fc-1978-4875-929d-98760f761778.png",
      description: "12-night cross-country haunted adventure",
      status: "coming-soon"
    },
    {
      id: 3,
      name: "Paranormal Holiday T-Shirt",
      type: "merch",
      price: 25,
      image: "/lovable-uploads/eb67f31f-6229-40de-a5d9-9ea110947060.png",
      description: "Premium cotton tee with logo",
      status: "available"
    },
    {
      id: 4,
      name: "Ghost Hunter Cap",
      type: "merch",
      price: 20,
      image: "/lovable-uploads/a6ca60eb-9151-40fe-b2c9-a6f5e0094778.png",
      description: "Embroidered paranormal investigator hat",
      status: "available"
    },
    {
      id: 5,
      name: "Paranormal Sticker Pack",
      type: "merch",
      price: 8,
      image: "/lovable-uploads/eb67f31f-6229-40de-a5d9-9ea110947060.png",
      description: "Set of 6 spooky vinyl stickers",
      status: "available"
    }
  ];

  const filteredProducts = products.filter(product => {
    if (filter === 'all') return true;
    if (filter === 'events') return product.type === 'event';
    if (filter === 'merch') return product.type === 'merch';
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <VerticalSidebar />
      <div className="md:ml-16">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            {canGoBack && (
              <Button 
                variant="ghost" 
                onClick={() => navigate('/dashboard')}
                className="mb-6 text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            
            <div className="text-center mb-12 animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 mr-4" />
                Online Store
              </h1>
              <p className="text-xl text-muted-foreground">Paranormal adventures and exclusive merchandise</p>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex items-center justify-center space-x-4 mb-12">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                className="flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Show All</span>
              </Button>
              <Button
                variant={filter === 'events' ? 'default' : 'outline'}
                onClick={() => setFilter('events')}
                className="flex items-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Events Only</span>
              </Button>
              <Button
                variant={filter === 'merch' ? 'default' : 'outline'}
                onClick={() => setFilter('merch')}
                className="flex items-center space-x-2"
              >
                <Shirt className="w-4 h-4" />
                <span>Merch Only</span>
              </Button>
            </div>
            
            {/* Products Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="bg-card border-border animate-fade-in-up hover:scale-[1.02] transition-transform duration-300 group">
                  <CardHeader className="p-0">
                    <div className="aspect-square bg-muted rounded-t-lg overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl text-foreground">{product.name}</CardTitle>
                      <Badge variant={product.type === 'event' ? 'default' : 'secondary'}>
                        {product.type === 'event' ? 'Event' : 'Merch'}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground">{product.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-foreground">
                        ${product.price}
                      </span>
                      <Badge 
                        variant={product.status === 'available' ? 'default' : product.status === 'booking' ? 'secondary' : 'outline'}
                        className={product.status === 'coming-soon' ? 'text-yellow' : ''}
                      >
                        {product.status === 'available' ? 'Available' : 
                         product.status === 'booking' ? 'Book Now' : 'Coming Soon'}
                      </Badge>
                    </div>
                    
                    <Button 
                      className={`w-full ${product.type === 'event' ? 'bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]' : ''}`}
                      disabled={product.status === 'coming-soon'}
                      variant={product.type === 'event' ? 'default' : 'outline'}
                    >
                      {product.type === 'event' ? 'Book Event' : 'Add to Cart'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default Store;
