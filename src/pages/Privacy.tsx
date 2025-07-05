
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Privacy = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="mb-6 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Card className="bg-card border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle className="text-3xl text-foreground">Privacy Policy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground prose prose-invert max-w-none">
              <p>
                Paranormal Holiday respects your privacy and is committed to protecting the information you share with us. The following policy describes how Paranormal Holiday manages your personal information. Paranormal Holiday complies with the provisions of the Privacy Act 1988 in all the dealings with its customers.
              </p>
              
              <p>
                Paranormal Holiday reserves the right to modify or amend this policy. Any material changes to this privacy policy will be posted before implementation.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Email Subscription</h3>
              <p>
                Paranormal Holiday sends email communications to its subscribers, containing information and deals which are deemed to be valuable to our customers. Subscription to our emails occurs through:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>a user placing a booking with Paranormal Holiday, leaving the subscription box ticked and accepting our booking terms & conditions</li>
                <li>following a user's request to add the email address on the Paranormal Holiday website.</li>
              </ul>
              
              <p>In accordance with the Spam Act 2003:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Paranormal Holiday does not send unsolicited e-mail messages.</li>
                <li>Paranormal Holiday does not use third party distribution-lists acquired through address-harvesting software.</li>
                <li>Recipients can unsubscribe from Paranormal Holiday any time by clicking on the unsubscribe link.</li>
              </ul>
              
              <p>
                We reserve the right to use a third-party email service provider to facilitate our newsletter marketing campaigns. They are not allowed to use your email address or share any personal information for any other purpose.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Cookies</h3>
              <p>
                The cookies help us store your preferences and record your session information. We collect information on how you visit and access our web pages and newsletters. It helps us improve our services to provide you with a better experience.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Information collected by us</h3>
              <p>
                We collect usage information for aggregated statistical purposes as well as to offer a better customer experience.
              </p>
              <p>
                Information, such as your browser type, the server your computer is logged onto, etc., is collected and tracked. This information is utilised to measure response rates to a web page as well as overall activity and performance.
              </p>
              <p>
                Anonymous usage statistics are used by third-party advertising providers to serve relevant advertisements. Your PII is never disclosed to these third parties.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Disclosing your Personal Information</h3>
              <p>
                Paranormal Holiday will not disclose your Personal Information unless the disclosure is essential to prevent a significant threat to life. Paranormal Holiday will ensure that such personal information disclosed to a public sector agency is not utilised for a purpose other than the one for which it was provided.
              </p>
              <p>
                By disclosing your information via various channels of communication, you allow us to process that information as mentioned in this Privacy Policy. If you decline any aspect of this Privacy Policy, we may not be able to provide you with any of our services.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground mt-8 mb-4">Changes to this Policy</h3>
              <p>
                Any modification in the Privacy Policy will be notified to all our subscribers and updated on this page.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Privacy;
