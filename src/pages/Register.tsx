
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Construction } from "lucide-react";

const Register = () => {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white border-muted">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Construction className="w-8 h-8 text-black mr-3" />
                <CardTitle className="text-3xl text-black">Under Construction</CardTitle>
              </div>
              <p className="text-black">
                We're working on a new registration system. Check back soon!
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-black text-lg">
                In the meantime, feel free to contact us directly for any inquiries about our paranormal travel experiences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Register;
