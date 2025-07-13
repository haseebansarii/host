import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DashboardSidebar from "@/components/DashboardSidebar";
import CountryCodeSelector from "@/components/CountryCodeSelector";
import CustomDatePicker from "@/components/ui/date-picker";

import { ArrowLeft, User, Upload, Trash2, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

import { cn } from "@/lib/utils";

const PersonalDetails = () => {
  const {
    user,
    profile
  } = useAuth();
  const {
    toast
  } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [firstName, setFirstName] = useState(profile?.full_name?.split(' ')[0] || '');
  const [lastName, setLastName] = useState(profile?.full_name?.split(' ').slice(1).join(' ') || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState('');
  const [countryCode, setCountryCode] = useState('+61');
  const [dateOfBirth, setDateOfBirth] = useState<Date | null>(null);
  const [emergencyContactFirstName, setEmergencyContactFirstName] = useState('');
  const [emergencyContactLastName, setEmergencyContactLastName] = useState('');
  const [emergencyContactNumber, setEmergencyContactNumber] = useState('');
  const [emergencyContactCountryCode, setEmergencyContactCountryCode] = useState('+61');
  const [emergencyContactRelationship, setEmergencyContactRelationship] = useState('');
  const [gender, setGender] = useState('');
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [profilePhotoUrl, setProfilePhotoUrl] = useState('');
  const [bio, setBio] = useState('');

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setProfilePhoto(file);
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setProfilePhotoUrl(previewUrl);
    }
  };

  const handlePhotoDelete = () => {
    setProfilePhoto(null);
    setProfilePhotoUrl('');
  };
  
  const handleSave = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      let photoUrl = profilePhotoUrl;

      // Upload profile photo if one was selected
      if (profilePhoto) {
        const fileExt = profilePhoto.name.split('.').pop();
        const fileName = `${user.id}/profile.${fileExt}`;
        const {
          error: uploadError
        } = await supabase.storage.from('event-images').upload(fileName, profilePhoto, {
          upsert: true
        });
        if (uploadError) {
          console.error('Error uploading photo:', uploadError);
        } else {
          const {
            data: {
              publicUrl
            }
          } = supabase.storage.from('event-images').getPublicUrl(fileName);
          photoUrl = publicUrl;
        }
      }

      // Update profile
      const {
        error
      } = await supabase.from('profiles').update({
        full_name: `${firstName} ${lastName}`.trim()
        // Add other fields as needed when we extend the profiles table
      }).eq('id', user.id);
      if (error) {
        throw error;
      }
      toast({
        title: "Profile updated!",
        description: "Your personal details have been saved successfully."
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return <div className="min-h-screen bg-background text-foreground">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <Navigation />
        
        <div className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center mb-8 animate-fade-in-up">
              <Link to="/dashboard" className="mr-4">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Personal Details</h1>
                <p className="text-muted-foreground">Manage your personal information and profile</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Enter your first name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Enter your last name" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Phone Number</Label>
                      <div className="flex gap-2">
                        <CountryCodeSelector
                          value={countryCode}
                          onValueChange={setCountryCode}
                          className="w-28"
                        />
                        <Input 
                          id="mobile" 
                          value={mobile} 
                          onChange={e => setMobile(e.target.value)} 
                          placeholder="Enter your mobile number"
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Birthday</Label>
                      <CustomDatePicker
                        id="dateOfBirth"
                        selected={dateOfBirth}
                        onChange={(date) => setDateOfBirth(date)}
                        placeholder="Select your birthday"
                        variant="birthday"
                        showYearDropdown={true}
                        showMonthDropdown={true}
                        maxDate={new Date()}
                        className="w-full"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="non-binary">Non-binary</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle>Emergency Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactFirstName">Emergency Contact Name</Label>
                      <Input id="emergencyContactFirstName" value={emergencyContactFirstName} onChange={e => setEmergencyContactFirstName(e.target.value)} placeholder="First name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactLastName">&nbsp;</Label>
                      <Input id="emergencyContactLastName" value={emergencyContactLastName} onChange={e => setEmergencyContactLastName(e.target.value)} placeholder="Last name" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactNumber">Emergency Contact Number</Label>
                      <div className="flex gap-2">
                        <CountryCodeSelector
                          value={emergencyContactCountryCode}
                          onValueChange={setEmergencyContactCountryCode}
                          className="w-28"
                        />
                        <Input 
                          id="emergencyContactNumber" 
                          value={emergencyContactNumber} 
                          onChange={e => setEmergencyContactNumber(e.target.value)} 
                          placeholder="Enter emergency contact number"
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactRelationship">Relationship</Label>
                      <Input 
                        id="emergencyContactRelationship" 
                        value={emergencyContactRelationship} 
                        onChange={e => setEmergencyContactRelationship(e.target.value)} 
                        placeholder="e.g. Parent, Spouse, Friend" 
                      />
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mt-4">
                    Required if you are registered for any upcoming events.
                  </p>
                </CardContent>
              </Card>

              {/* Profile & Bio */}
              <Card className="bg-card border-border animate-fade-in-up">
                <CardHeader>
                  <CardTitle>Profile & Bio</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="profilePhoto">Profile Photo</Label>
                    <div className="flex items-center space-x-4">
                      {profilePhotoUrl && <img src={profilePhotoUrl} alt="Profile preview" className="w-16 h-16 rounded-full object-cover" />}
                      <div className="flex flex-col space-y-2">
                        <div className="flex space-x-2">
                          <input id="profilePhoto" type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                          <Button type="button" variant="outline" onClick={() => document.getElementById('profilePhoto')?.click()}>
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Photo
                          </Button>
                          {profilePhotoUrl && (
                            <Button 
                              type="button" 
                              variant="outline" 
                              onClick={handlePhotoDelete}
                              className="hover:bg-[#371E1E] hover:text-[#BA1F1F] hover:border-[#BA1F1F]"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bio">Short Bio</Label>
                    <Textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} placeholder="Tell us a bit about yourself..." className="min-h-[100px]" />
                  </div>
                </CardContent>
              </Card>

              {/* Save Button */}
              <div className="flex justify-end">
                <Button onClick={handleSave} disabled={isLoading} className="bg-[#403514] hover:bg-[#403514]/90 text-[#E7B008]">
                  <Save className="w-4 h-4 mr-2" />
                  {isLoading ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    </div>;
};

export default PersonalDetails;
