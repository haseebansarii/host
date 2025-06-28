
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ShareExperience = () => {
  const { eventId } = useParams();
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally save to database
    toast({
      title: "Experience shared!",
      description: "Thank you for sharing your paranormal experience with us.",
    });

    // Reset form
    setRating(0);
    setTitle("");
    setExperience("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {!isMobile && <VerticalSidebar />}
      <div className={`${!isMobile ? 'md:ml-16' : ''} flex flex-col flex-1`}>
        <Navigation />
        
        <div className="flex-1 px-6 py-16">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center mb-8">
              <Link to="/completed-events">
                <Button variant="ghost" size="sm" className="mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Completed Events
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Share Your Experience</h1>
                <p className="text-muted-foreground">Tell others about your paranormal adventure</p>
              </div>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Ghost Hunt Experience - Melbourne</CardTitle>
                <p className="text-muted-foreground">Old Melbourne Gaol • 15th October 2024</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Rating */}
                  <div>
                    <Label className="text-sm font-medium text-foreground mb-2 block">
                      Overall Rating
                    </Label>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-1 rounded ${
                            star <= rating ? 'text-yellow-500' : 'text-gray-300'
                          } hover:text-yellow-500 transition-colors`}
                        >
                          <Star className="w-6 h-6 fill-current" />
                        </button>
                      ))}
                      <span className="ml-2 text-sm text-muted-foreground">
                        {rating > 0 && `${rating} out of 5 stars`}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <Label htmlFor="title" className="text-sm font-medium text-foreground mb-2 block">
                      Experience Title
                    </Label>
                    <Input
                      id="title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Give your experience a memorable title..."
                      className="w-full"
                    />
                  </div>

                  {/* Experience Description */}
                  <div>
                    <Label htmlFor="experience" className="text-sm font-medium text-foreground mb-2 block">
                      Your Experience
                    </Label>
                    <Textarea
                      id="experience"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="Describe your paranormal experience, what you saw, felt, or discovered..."
                      className="w-full min-h-[150px] resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end space-x-4">
                    <Link to="/completed-events">
                      <Button variant="outline">Cancel</Button>
                    </Link>
                    <Button 
                      type="submit"
                      disabled={!rating || !title.trim() || !experience.trim()}
                    >
                      Share Experience
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>
  );
};

export default ShareExperience;
