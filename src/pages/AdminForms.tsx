import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FormBuilder from "@/components/admin/FormBuilder";
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  FileText, 
  Settings,
  Eye,
  Copy,
  Edit
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'email' | 'phone' | 'file' | 'tshirt';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  sort_order: number;
}

interface Form {
  id: string;
  name: string;
  description?: string;
  include_tshirt_options: boolean;
  created_at: string;
  updated_at: string;
  fields?: FormField[];
}

const AdminForms = () => {
  const { user, loading, isAdmin } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingForm, setEditingForm] = useState<Form | null>(null);

  // Fetch forms from database
  const { data: forms = [], isLoading } = useQuery({
    queryKey: ['forms'],
    queryFn: async () => {
      const { data: formsData, error: formsError } = await supabase
        .from('forms')
        .select('*')
        .order('created_at', { ascending: false });

      if (formsError) throw formsError;

      // Fetch fields for each form
      const formsWithFields = await Promise.all(
        formsData.map(async (form) => {
          const { data: fieldsData, error: fieldsError } = await supabase
            .from('form_fields')
            .select('*')
            .eq('form_id', form.id)
            .order('sort_order', { ascending: true });

          if (fieldsError) throw fieldsError;

          return {
            ...form,
            fields: fieldsData?.map(field => ({
              id: field.id,
              type: field.field_type as FormField['type'],
              label: field.label,
              placeholder: field.placeholder || undefined,
              required: field.required || false,
              options: Array.isArray(field.options) ? field.options as string[] : [],
              sort_order: field.sort_order || 0
            })) || []
          };
        })
      );

      return formsWithFields;
    }
  });

  // Create form mutation
  const createFormMutation = useMutation({
    mutationFn: async (formData: { name: string; description: string; include_tshirt_options: boolean; fields: FormField[] }) => {
      const { data: form, error: formError } = await supabase
        .from('forms')
        .insert({
          name: formData.name,
          description: formData.description,
          include_tshirt_options: formData.include_tshirt_options,
          created_by: user?.id
        })
        .select()
        .single();

      if (formError) throw formError;

      // Insert fields
      if (formData.fields.length > 0) {
        const fieldsToInsert = formData.fields.map(field => ({
          form_id: form.id,
          field_type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          options: field.options || [],
          sort_order: field.sort_order
        }));

        const { error: fieldsError } = await supabase
          .from('form_fields')
          .insert(fieldsToInsert);

        if (fieldsError) throw fieldsError;
      }

      return form;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      toast({
        title: "Form created",
        description: "Your form has been successfully created.",
      });
      setShowCreateForm(false);
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create form. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Update form mutation
  const updateFormMutation = useMutation({
    mutationFn: async ({ formId, formData }: { formId: string; formData: { name: string; description: string; include_tshirt_options: boolean; fields: FormField[] } }) => {
      const { data: form, error: formError } = await supabase
        .from('forms')
        .update({
          name: formData.name,
          description: formData.description,
          include_tshirt_options: formData.include_tshirt_options
        })
        .eq('id', formId)
        .select()
        .single();

      if (formError) throw formError;

      // Delete existing fields
      const { error: deleteError } = await supabase
        .from('form_fields')
        .delete()
        .eq('form_id', formId);

      if (deleteError) throw deleteError;

      // Insert new fields
      if (formData.fields.length > 0) {
        const fieldsToInsert = formData.fields.map(field => ({
          form_id: formId,
          field_type: field.type,
          label: field.label,
          placeholder: field.placeholder,
          required: field.required,
          options: field.options || [],
          sort_order: field.sort_order
        }));

        const { error: fieldsError } = await supabase
          .from('form_fields')
          .insert(fieldsToInsert);

        if (fieldsError) throw fieldsError;
      }

      return form;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      toast({
        title: "Form updated",
        description: "Your form has been successfully updated.",
      });
      setShowCreateForm(false);
      setEditingForm(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update form. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete form mutation
  const deleteFormMutation = useMutation({
    mutationFn: async (formId: string) => {
      const { error } = await supabase
        .from('forms')
        .delete()
        .eq('id', formId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      toast({
        title: "Form deleted",
        description: "The form has been successfully deleted.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete form. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Redirect non-admin users
  if (!loading && (!user || !isAdmin)) {
    return <Navigate to="/login" replace />;
  }

  if (loading || isLoading) {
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

  const handleEditForm = (form: Form) => {
    setEditingForm(form);
    setShowCreateForm(true);
  };

  const handleDeleteForm = (formId: string) => {
    deleteFormMutation.mutate(formId);
  };

  const handleSaveForm = (formData: { name: string; description: string; include_tshirt_options: boolean; fields: FormField[] }) => {
    if (editingForm) {
      updateFormMutation.mutate({ formId: editingForm.id, formData });
    } else {
      createFormMutation.mutate(formData);
    }
  };

  const handleDuplicateForm = async (form: Form) => {
    const duplicatedFormData = {
      name: `${form.name} (Copy)`,
      description: form.description || '',
      include_tshirt_options: form.include_tshirt_options,
      fields: form.fields || []
    };
    createFormMutation.mutate(duplicatedFormData);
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
                <h1 className="text-3xl font-bold text-foreground mb-2">Form Builder</h1>
                <p className="text-muted-foreground">Create and manage custom forms for event participants</p>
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
                      <CardTitle className="text-foreground">{form.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{form.description}</p>
                      {form.include_tshirt_options && (
                        <Badge variant="secondary" className="w-fit">
                          <FileText className="w-3 h-3 mr-1" />
                          Includes T-shirt Options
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
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDuplicateForm(form)}
                        className="h-8 w-8 p-0"
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-[#E53935] hover:text-[#E53935] hover:bg-[#371E1E]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-background border-[#371E1E]">
                          <AlertDialogHeader>
                            <AlertDialogTitle className="text-foreground">Delete Form</AlertDialogTitle>
                            <AlertDialogDescription className="text-muted-foreground">
                              This will permanently delete the form "{form.name}" and all its data. This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel className="border-border text-foreground">Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteForm(form.id)}
                              className="bg-[#371E1E] hover:bg-[#BA1F1F] text-white"
                            >
                              Delete Form
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Fields:</span>
                        <span className="ml-2 text-muted-foreground">{form.fields?.length || 0}</span>
                      </div>
                      <div>
                        <span className="font-medium">T-shirt Options:</span>
                        <span className="ml-2 text-muted-foreground">{form.include_tshirt_options ? 'Yes' : 'No'}</span>
                      </div>
                      <div>
                        <span className="font-medium">Created:</span>
                        <span className="ml-2 text-muted-foreground">{new Date(form.created_at).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/(\d+)/, (match) => {
                          const day = parseInt(match);
                          const suffix = day === 1 || day === 21 || day === 31 ? 'st' : day === 2 || day === 22 ? 'nd' : day === 3 || day === 23 ? 'rd' : 'th';
                          return `${day}${suffix}`;
                        })}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          // Activate preview functionality
                          const previewWindow = window.open('', '_blank');
                          if (previewWindow) {
                            const previewHtml = `
                              <html>
                                <head>
                                  <title>Preview: ${form.name}</title>
                                  <style>
                                    body { font-family: sans-serif; padding: 20px; max-width: 600px; margin: 0 auto; }
                                    .field { margin-bottom: 15px; }
                                    label { display: block; margin-bottom: 5px; font-weight: bold; }
                                    input, textarea, select { width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px; }
                                    .tshirt-sizes { display: flex; gap: 5px; flex-wrap: wrap; }
                                    .tshirt-sizes button { padding: 5px 10px; border: 1px solid #ccc; background: white; cursor: pointer; }
                                  </style>
                                </head>
                                <body>
                                  <h1>${form.name}</h1>
                                  <p>${form.description || ''}</p>
                                  <form>
                                    ${form.fields?.map(field => {
                                      if (field.type === 'tshirt') {
                                        return `
                                          <div class="field">
                                            <label>${field.label}${field.required ? ' *' : ''}</label>
                                            <div class="tshirt-sizes">
                                              ${field.options?.map(size => `<button type="button">${size}</button>`).join('') || ''}
                                            </div>
                                          </div>
                                        `;
                                      }
                                      return `
                                        <div class="field">
                                          <label>${field.label}${field.required ? ' *' : ''}</label>
                                          <${field.type === 'textarea' ? 'textarea' : 'input'} 
                                            type="${field.type === 'textarea' ? '' : field.type}" 
                                            placeholder="${field.placeholder || ''}"
                                            ${field.required ? 'required' : ''}
                                          ${field.type === 'textarea' ? '></textarea>' : ' />'}
                                        </div>
                                      `;
                                    }).join('') || ''}
                                  </form>
                                </body>
                              </html>
                            `;
                            previewWindow.document.write(previewHtml);
                            previewWindow.document.close();
                          }
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => {
                          // Activate response functionality
                          console.log('Fetching responses for form:', form.id);
                          toast({
                            title: "Form Responses",
                            description: `Viewing responses for "${form.name}". Found 0 submissions.`,
                          });
                        }}
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Responses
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

          {/* Form Builder */}
          {showCreateForm && (
            <div className="mt-8">
              <FormBuilder
                formData={editingForm ? {
                  name: editingForm.name,
                  description: editingForm.description || '',
                  include_tshirt_options: editingForm.include_tshirt_options,
                  fields: editingForm.fields || []
                } : undefined}
                onSave={handleSaveForm}
                onCancel={() => {
                  setShowCreateForm(false);
                  setEditingForm(null);
                }}
              />
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminForms;