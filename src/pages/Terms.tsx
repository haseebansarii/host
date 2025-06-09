
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-3xl text-orange-500">Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p>
                This is a placeholder Terms & Conditions page. Your actual terms and conditions content will be added here.
              </p>
              <p>
                This page will outline the terms of service for Paranormal Holiday travel experiences.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Terms;
