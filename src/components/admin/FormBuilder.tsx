import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Trash2, 
  Settings,
  GripVertical,
  FileText,
  Mail,
  Phone,
  List,
  CheckCircle2,
  Upload,
  Shirt
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FormField {
  id: string;
  type: 'text' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'email' | 'phone' | 'file' | 'tshirt';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  sort_order: number;
}

interface FormData {
  name: string;
  description: string;
  include_tshirt_options: boolean;
  fields: FormField[];
}

interface FormBuilderProps {
  formData?: FormData;
  onSave: (data: FormData) => void;
  onCancel: () => void;
}

const FIELD_TYPES = [
  { value: 'text', label: 'Short Text', icon: FileText },
  { value: 'textarea', label: 'Long Text', icon: FileText },
  { value: 'email', label: 'Email', icon: Mail },
  { value: 'phone', label: 'Phone', icon: Phone },
  { value: 'select', label: 'Dropdown', icon: List },
  { value: 'radio', label: 'Multiple Choice', icon: CheckCircle2 },
  { value: 'checkbox', label: 'Checkboxes', icon: CheckCircle2 },
  { value: 'file', label: 'File Upload', icon: Upload },
];

const TSHIRT_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

const FormBuilder = ({ formData, onSave, onCancel }: FormBuilderProps) => {
  const { toast } = useToast();
  const [form, setForm] = useState<FormData>(formData || {
    name: '',
    description: '',
    include_tshirt_options: false,
    fields: []
  });

  const [draggedField, setDraggedField] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [selectedTShirtSizes, setSelectedTShirtSizes] = useState<string[]>([]);

  const addField = (type: FormField['type']) => {
    const newField: FormField = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      label: `New ${type} field`,
      required: false,
      sort_order: form.fields.length,
      ...(type === 'select' || type === 'radio' || type === 'checkbox' ? { options: ['Option 1', 'Option 2'] } : {})
    };

    setForm(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
  };

  // Drag and drop handlers
  const handleDragStart = useCallback((e: React.DragEvent, fieldId: string) => {
    setDraggedField(fieldId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", "");
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverIndex(index);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOverIndex(null);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (!draggedField) return;

    const sourceIndex = form.fields.findIndex(field => field.id === draggedField);
    if (sourceIndex === -1 || sourceIndex === targetIndex) return;

    const newFields = [...form.fields];
    const [draggedItem] = newFields.splice(sourceIndex, 1);
    const insertIndex = sourceIndex < targetIndex ? targetIndex - 1 : targetIndex;
    newFields.splice(insertIndex, 0, draggedItem);

    // Update sort_order
    const reorderedFields = newFields.map((field, index) => ({
      ...field,
      sort_order: index
    }));

    setForm(prev => ({
      ...prev,
      fields: reorderedFields
    }));

    setDraggedField(null);
    setDragOverIndex(null);
  }, [draggedField, form.fields]);

  const handleTShirtSizeToggle = (size: string) => {
    setSelectedTShirtSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  const updateField = (fieldId: string, updates: Partial<FormField>) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field => 
        field.id === fieldId ? { ...field, ...updates } : field
      )
    }));
  };

  const removeField = (fieldId: string) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId)
    }));
  };

  const addTShirtField = () => {
    const tshirtField: FormField = {
      id: 'tshirt-size',
      type: 'tshirt',
      label: 'T-shirt Size',
      required: false,
      sort_order: form.fields.length,
      options: TSHIRT_SIZES
    };

    const additionalField: FormField = {
      id: 'additional-tshirts',
      type: 'text',
      label: 'Additional T-shirts (quantity)',
      placeholder: 'Enter number of additional shirts',
      required: false,
      sort_order: form.fields.length + 1
    };

    setForm(prev => ({
      ...prev,
      fields: [...prev.fields, tshirtField, additionalField]
    }));
  };

  const removeTShirtFields = () => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.type !== 'tshirt' && field.id !== 'additional-tshirts')
    }));
  };

  const handleTShirtToggle = (enabled: boolean) => {
    setForm(prev => ({ ...prev, include_tshirt_options: enabled }));
    
    if (enabled) {
      // Check if t-shirt fields already exist
      const hasShirtFields = form.fields.some(field => field.type === 'tshirt');
      if (!hasShirtFields) {
        addTShirtField();
      }
    } else {
      removeTShirtFields();
    }
  };

  const updateFieldOption = (fieldId: string, optionIndex: number, value: string) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field => {
        if (field.id === fieldId && field.options) {
          const newOptions = [...field.options];
          newOptions[optionIndex] = value;
          return { ...field, options: newOptions };
        }
        return field;
      })
    }));
  };

  const addFieldOption = (fieldId: string) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field => {
        if (field.id === fieldId && field.options) {
          return { ...field, options: [...field.options, `Option ${field.options.length + 1}`] };
        }
        return field;
      })
    }));
  };

  const removeFieldOption = (fieldId: string, optionIndex: number) => {
    setForm(prev => ({
      ...prev,
      fields: prev.fields.map(field => {
        if (field.id === fieldId && field.options && field.options.length > 1) {
          const newOptions = field.options.filter((_, index) => index !== optionIndex);
          return { ...field, options: newOptions };
        }
        return field;
      })
    }));
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a form name.",
        variant: "destructive"
      });
      return;
    }

    if (form.fields.length === 0) {
      toast({
        title: "Validation Error", 
        description: "Please add at least one field to the form.",
        variant: "destructive"
      });
      return;
    }

    onSave(form);
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">
          {formData ? 'Edit Form' : 'Create New Form'}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Form Basic Info */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="form-name">Form Name</Label>
            <Input
              id="form-name"
              value={form.name}
              onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter form name"
              className="mt-1"
            />
          </div>
          
          <div>
            <Label htmlFor="form-description">Description</Label>
            <Textarea
              id="form-description"
              value={form.description}
              onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe what this form is for"
              className="mt-1"
              rows={3}
            />
          </div>

          {/* T-shirt Options Toggle */}
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <Label className="text-base font-medium">Include T-shirt Options</Label>
              <p className="text-sm text-muted-foreground">Add t-shirt size selection and quantity fields</p>
            </div>
            <Switch
              checked={form.include_tshirt_options}
              onCheckedChange={handleTShirtToggle}
            />
          </div>
        </div>

        {/* Field Types */}
        <div>
          <Label className="text-base font-medium">Add Fields</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
            {FIELD_TYPES.map((fieldType) => {
              const Icon = fieldType.icon;
              return (
                <Button
                  key={fieldType.value}
                  variant="outline"
                  onClick={() => addField(fieldType.value as FormField['type'])}
                  className="h-auto p-3 flex flex-col items-center space-y-1"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs">{fieldType.label}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <Label className="text-base font-medium">
            Form Fields ({form.fields.length})
          </Label>
          
          {form.fields.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No fields added yet. Add some fields above to get started.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {form.fields.map((field, index) => (
                <div
                  key={field.id}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`relative ${dragOverIndex === index ? 'border-t-2 border-yellow-400' : ''}`}
                >
                  <Card 
                    className={`bg-muted/50 border-border transition-all duration-200 ${
                      draggedField === field.id ? 'opacity-50 scale-105 shadow-lg' : ''
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, field.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <GripVertical className="w-5 h-5 text-muted-foreground mt-2 cursor-move" />
                        
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary">
                              {field.type === 'tshirt' ? 'T-shirt Size' : field.type}
                            </Badge>
                            <div className="flex items-center space-x-2">
                              <div className="flex items-center space-x-1">
                                <Switch
                                  checked={field.required}
                                  onCheckedChange={(checked) => updateField(field.id, { required: checked })}
                                  disabled={field.type === 'tshirt'}
                                />
                                <Label className="text-xs">Required</Label>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeField(field.id)}
                                className="h-8 w-8 p-0 text-[#E53935] hover:text-[#E53935] hover:bg-[#371E1E]"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <Label className="text-xs">Label</Label>
                              <Input
                                value={field.label}
                                onChange={(e) => updateField(field.id, { label: e.target.value })}
                                placeholder="Enter field label"
                                className="mt-1"
                                disabled={field.type === 'tshirt'}
                              />
                            </div>
                            
                            {(field.type === 'text' || field.type === 'textarea' || field.type === 'email' || field.type === 'phone') && (
                              <div>
                                <Label className="text-xs">Placeholder</Label>
                                <Input
                                  value={field.placeholder || ''}
                                  onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                                  placeholder="Enter placeholder text"
                                  className="mt-1"
                                />
                              </div>
                            )}
                          </div>

                          {/* Options for select, radio, checkbox fields */}
                          {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox' || field.type === 'tshirt') && field.options && (
                            <div>
                              <Label className="text-xs">Options</Label>
                              <div className="space-y-2 mt-1">
                                {field.type === 'tshirt' ? (
                                  <div className="flex flex-wrap gap-1">
                                    {field.options.map((option, optionIndex) => (
                                      <Button
                                        key={optionIndex}
                                        variant={selectedTShirtSizes.includes(option) ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => handleTShirtSizeToggle(option)}
                                        className={`text-xs px-2 py-1 min-w-[40px] ${
                                          selectedTShirtSizes.includes(option) 
                                            ? 'border-[#FFD700] text-[#FFD700] bg-transparent hover:bg-[#FFD700]/10' 
                                            : 'hover:border-[#FFD700] hover:text-[#FFD700]'
                                        }`}
                                      >
                                        {option}
                                      </Button>
                                    ))}
                                  </div>
                                ) : (
                                  field.options.map((option, optionIndex) => (
                                    <div key={optionIndex} className="flex items-center space-x-2">
                                      <Input
                                        value={option}
                                        onChange={(e) => updateFieldOption(field.id, optionIndex, e.target.value)}
                                        placeholder="Enter option text"
                                        className="flex-1"
                                      />
                                      {field.options && field.options.length > 1 && (
                                        <Button
                                          variant="ghost"
                                          size="sm"
                                          onClick={() => removeFieldOption(field.id, optionIndex)}
                                          className="h-8 w-8 p-0 text-[#E53935] hover:text-[#E53935] hover:bg-[#371E1E]"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </Button>
                                      )}
                                    </div>
                                  ))
                                )}
                                {field.type !== 'tshirt' && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => addFieldOption(field.id)}
                                    className="w-full"
                                  >
                                    <Plus className="w-3 h-3 mr-1" />
                                    Add Option
                                  </Button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-border">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]"
          >
            Save Form
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FormBuilder;