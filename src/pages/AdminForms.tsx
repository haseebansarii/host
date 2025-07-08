import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { 
  ArrowLeft, 
  Plus, 
  Edit2, 
  Trash2, 
  FileText, 
  Settings,
  Eye,
  Copy
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'email' | 'phone';
  label: string;
  required: boolean;
  options?: string[];
}

interface EventForm {
  id: string;
  title: string;
  description: string;
  event_id?: string;
  event_name?: string;
  fields: FormField[];
  created_at: string;
  submissions_count: number;
}

const AdminForms = () => {
  const { user, loading, isAdmin } = useAuth();
  const { toast } = useToast();
  
  // Mock forms data
  const [forms, setForms] = useState<EventForm[]>([
    {
      id: "1",
      title: "Tasmania Paranormal Getaway - Pre-Event Form",
      description: "Required information for participants before the Tasmania event",
      event_id: "550e8400-e29b-41d4-a716-446655440001",
      event_name: "Tasmania Paranormal Getaway",
      submissions_count: 8,
      created_at: "2024-01-15",
      fields: [
        { id: "1", type: "text", label: "Full Name", required: true },
        { id: "2", type: "email", label: "Email Address", required: true },
        { id: "3", type: "phone", label: "Mobile Number", required: true },
        { id: "4", type: "select", label: "Room Preference", required: true, options: ["Private Room", "Twin Share", "No Preference"] },
        { id: "5", type: "text", label: "Emergency Contact Name", required: true },
        { id: "6", type: "phone", label: "Emergency Contact Number", required: true },
        { id: "7", type: "radio", label: "Any Medical Conditions?", required: true, options: ["Yes", "No"] },
        { id: "8", type: "textarea", label: "If yes, please explain medical conditions", required: false },
        { id: "9", type: "textarea", label: "Dietary Requirements", required: false },
        { id: "10", type: "textarea", label: "Special Requests", required: false },
      ]
    },
    {
      id: "2",
      title: "USA Road Trip - Registration Form",
      description: "Pre-registration form for the USA Paranormal Road Trip",
      event_id: "550e8400-e29b-41d4-a716-446655440002",
      event_name: "USA Paranormal Road Trip",
      submissions_count: 15,
      created_at: "2024-02-01",
      fields: [
        { id: "1", type: "text", label: "Full Name", required: true },
        { id: "2", type: "email", label: "Email Address", required: true },
        { id: "3", type: "text", label: "Passport Number", required: true },
        { id: "4", type: "select", label: "Accommodation Type", required: true, options: ["Hotel Room", "Shared Accommodation", "RV Rental"] },
        { id: "5", type: "checkbox", label: "Dietary Restrictions", required: false, options: ["Vegetarian", "Vegan", "Gluten-Free", "Lactose Intolerant", "Other"] },
      ]
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingForm, setEditingForm] = useState<EventForm | null>(null);

  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  const handleCreateForm = () => {
    setShowCreateForm(true);
    setEditingForm(null);
  };

  const handleEditForm = (form: EventForm) => {
    setEditingForm(form);
    setShowCreateForm(true);
  };

  const handleDeleteForm = (formId: string) => {
    setForms(forms.filter(f => f.id !== formId));
    toast({
      title: "Form deleted",
      description: "The form has been successfully deleted.",
    });
  };

  const handleDuplicateForm = (form: EventForm) => {
    const duplicatedForm: EventForm = {
      ...form,
      id: Math.random().toString(),
      title: `${form.title} (Copy)`,
      submissions_count: 0,
      created_at: new Date().toISOString().split('T')[0]
    };
    setForms([...forms, duplicatedForm]);
    toast({
      title: "Form duplicated",
      description: "The form has been successfully duplicated.",
    });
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
                  Back to Admin
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Event Forms</h1>
                <p className="text-muted-foreground">Create and manage forms for event participants</p>
              </div>
            </div>
            
            <Button 
              onClick={handleCreateForm}
              className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Form
            </Button>
          </div>

          {/* Forms List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {forms.map((form) => (
              <Card key={form.id} className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-foreground">{form.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{form.description}</p>
                      {form.event_name && (
                        <Badge variant="secondary" className="w-fit">
                          <FileText className="w-3 h-3 mr-1" />
                          {form.event_name}
                        </Badge>
                      )}
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditForm(form)}
                        className="h-8 w-8 p-0"
                      >
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDuplicateForm(form)}
                        className="h-8 w-8 p-0"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteForm(form.id)}
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Fields:</span>
                        <span className="ml-2 text-muted-foreground">{form.fields.length}</span>
                      </div>
                      <div>
                        <span className="font-medium">Submissions:</span>
                        <span className="ml-2 text-muted-foreground">{form.submissions_count}</span>
                      </div>
                      <div>
                        <span className="font-medium">Created:</span>
                        <span className="ml-2 text-muted-foreground">{form.created_at}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <FileText className="w-4 h-4 mr-2" />
                        Responses ({form.submissions_count})
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {forms.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">No forms created yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first event form to collect participant information
              </p>
              <Button 
                onClick={handleCreateForm}
                className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Form
              </Button>
            </div>
          )}

          {/* Form Builder (you would implement this as a separate component) */}
          {showCreateForm && (
            <Card className="mt-8 bg-card border-border">
              <CardHeader>
                <CardTitle>
                  {editingForm ? 'Edit Form' : 'Create New Form'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">
                    Form builder interface would go here. This would include:
                  </p>
                  <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                    <li>Drag & drop field builder</li>
                    <li>Field type selection (text, email, select, etc.)</li>
                    <li>Required field toggles</li>
                    <li>Event association</li>
                    <li>Form settings and validation</li>
                  </ul>
                  <div className="flex space-x-2 pt-4">
                    <Button 
                      onClick={() => setShowCreateForm(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                    <Button 
                      className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
                      onClick={() => {
                        setShowCreateForm(false);
                        toast({
                          title: "Form saved",
                          description: "Your form has been successfully saved.",
                        });
                      }}
                    >
                      Save Form
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminForms;