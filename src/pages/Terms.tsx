
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Terms = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-3xl text-foreground text-left">Terms & Conditions</CardTitle>
              <p className="text-muted-foreground mt-2 text-left">
                The Trustee for the RCKC Family Trust trading as Paranormal Holiday<br />
                ABN: 85 601 135 707<br />
                rob@athleticahq.com.au
              </p>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground prose prose-invert max-w-none">
              {/* 
                NOTE: Please replace this entire CardContent section with your full legal Terms & Conditions content.
                The current content is a placeholder - you mentioned you have the full legal version to provide.
                Please paste the complete legal terms exactly as provided by your legal team, maintaining all formatting,
                paragraph numbering, and the © Clarke Hemmerling Lawyers 2017 attribution.
              */}
              <p className="text-left">
                These Terms and Conditions apply to any order placed by a Customer for the provision of the Service by The Trustee for the RCKC Family Trust trading as Paranormal Holiday.
              </p>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground text-left">Definitions</h3>
                
                <div className="space-y-3">
                  <p className="text-left"><strong>"Agreement"</strong> shall mean these Terms and Conditions together with the Application Form and Information;</p>
                  
                  <p className="text-left"><strong>"Application Form"</strong> means the Application Form the Customer fills out to participate in the Services, whether this is done in hardcopy or through an online form;</p>
                  
                  <p className="text-left"><strong>"Customer"</strong> means any individual named in the Application Form and/or paperwork who accepts these Terms and Conditions and is attending the Service;</p>
                  
                  <p className="text-left"><strong>"GST"</strong> means A New Tax System (Goods and Services) Tax Act 1999 (Cth);</p>
                  
                  <p className="text-left"><strong>"Intellectual Property"</strong> means the programs used in the provision of the Service, any brand names, logos, data, text, photographs, image, graphics, mottos and slogans and any other materials considered to be the Intellectual Property of the Service Provider;</p>
                  
                  <p className="text-left"><strong>"Service"</strong> means the organisation of the trip to an overseas location, including but not limited to travel to the overseas location, daily activities and other contracted events and participation in other activities to be conducted by third parties;</p>
                  
                  <p className="text-left"><strong>"Service Provider"</strong> means The Trustee for RCKC Family Trust trading as Paranormal Holiday (ABN 85 601 135 707); and</p>
                  
                  <p className="text-left"><strong>"Third Party Provider"</strong> means a third party who the Service Provider organises a Service and/or activity through for the provision of the Service.</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground text-left">1. Acceptance</h3>
                <p className="text-left">1.1. The following shall be deemed acceptance by the Customer of the Agreement:</p>
                <ul className="list-disc ml-6 space-y-2">
                  <li>1.1.1. the Customer completing an Application Form with the Customer's signature, or acceptance in the case of an online form;</li>
                  <li>1.1.2. a written acceptance, whether by post, email correspondence, fax or other means which states that the Customer accepts the Application Form;</li>
                  <li>1.1.3. payment of the deposit specified in the Application Form; or</li>
                  <li>1.1.4. the Customer instructing the Service Provider to commence booking the Service for them.</li>
                </ul>
                <p className="text-left">1.2. If the Customer is under the age of eighteen (18) then a parent or guardian is required to enter into the Agreement on their behalf.</p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground text-left">2. Price</h3>
                <p className="text-left">2.1. The cost payable by the Customer to the Service Provider for the Service is the total cost of services as specified in the Application Form.</p>
                <p className="text-left">2.2. All prices are subject to alteration at any time by airlines or Third Party Providers due to currency fluctuations and any other reason. No surcharges in respect of currency deterioration will be made once full payment has been received by the Service Provider.</p>
                <p className="text-left">2.3. Prices are subject to booking at least ninety (90) days in advance of the departure date of the Service.</p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground text-left">3. Deposit and payment</h3>
                <p className="text-left">3.1. A deposit of $800.00 per person, or any other amount specified in writing by the Service Provider, is required immediately upon submission of the Application Form by the Customer. This deposit is non-refundable unless otherwise specified in this Agreement.</p>
              </div>
              
              <div className="bg-muted/30 p-6 rounded-lg">
                <p className="text-sm text-muted-foreground text-left">
                  <strong>IMPORTANT:</strong> This page is ready for your complete legal Terms & Conditions content. Please provide the full legal document exactly as prepared by your legal team, and I will replace this placeholder content with the complete terms, maintaining all legal formatting and requirements.
                </p>
              </div>
              
              <p className="text-sm text-muted-foreground italic text-left">
                © Clarke Hemmerling Lawyers 2017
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
