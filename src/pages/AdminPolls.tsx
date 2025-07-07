import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, BarChart3, Users, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Poll {
  id: string;
  title: string;
  description: string;
  options: string[];
  votes: { [key: string]: number };
  status: 'active' | 'closed';
  created_at: string;
  expires_at?: string;
}

const AdminPolls = () => {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPoll, setNewPoll] = useState({
    title: '',
    description: '',
    options: ['', '']
  });
  const { toast } = useToast();

  const addOption = () => {
    setNewPoll(prev => ({
      ...prev,
      options: [...prev.options, '']
    }));
  };

  const updateOption = (index: number, value: string) => {
    setNewPoll(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }));
  };

  const removeOption = (index: number) => {
    if (newPoll.options.length > 2) {
      setNewPoll(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }));
    }
  };

  const createPoll = async () => {
    if (!newPoll.title.trim() || newPoll.options.some(opt => !opt.trim())) {
      toast({
        title: "Invalid poll",
        description: "Please fill in all fields and options.",
        variant: "destructive",
      });
      return;
    }

    const pollData = {
      title: newPoll.title,
      description: newPoll.description,
      options: newPoll.options.filter(opt => opt.trim()),
      votes: Object.fromEntries(newPoll.options.map(opt => [opt, 0])),
      status: 'active' as const,
      created_at: new Date().toISOString()
    };

    // Add to local state (in production, this would save to Supabase)
    setPolls(prev => [{ ...pollData, id: Date.now().toString() }, ...prev]);
    setNewPoll({ title: '', description: '', options: ['', ''] });
    setShowCreateForm(false);
    
    toast({
      title: "Poll created!",
      description: "Your poll is now live and users can vote.",
    });
  };

  const closePoll = (pollId: string) => {
    setPolls(prev => prev.map(poll => 
      poll.id === pollId ? { ...poll, status: 'closed' as const } : poll
    ));
    toast({
      title: "Poll closed",
      description: "Voting has been disabled for this poll.",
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
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Community Polls</h1>
                <p className="text-muted-foreground">Create and manage community polls for events and feedback</p>
              </div>
            </div>
            
            <Button 
              onClick={() => setShowCreateForm(true)}
              className="bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Poll
            </Button>
          </div>

          {showCreateForm && (
            <Card className="bg-card border-border mb-8">
              <CardHeader>
                <CardTitle>Create New Poll</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Poll Title</label>
                  <Input
                    value={newPoll.title}
                    onChange={(e) => setNewPoll(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="What would you like to ask?"
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium text-foreground">Description (Optional)</label>
                  <Textarea
                    value={newPoll.description}
                    onChange={(e) => setNewPoll(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Add more context about this poll..."
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">Poll Options</label>
                  <div className="space-y-2">
                    {newPoll.options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Input
                          value={option}
                          onChange={(e) => updateOption(index, e.target.value)}
                          placeholder={`Option ${index + 1}`}
                        />
                        {newPoll.options.length > 2 && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => removeOption(index)}
                          >
                            Remove
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button variant="outline" onClick={addOption}>
                      Add Option
                    </Button>
                  </div>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={createPoll}
                    className="bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Poll
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="space-y-6">
            {polls.length === 0 ? (
              <Card className="bg-card border-border">
                <CardContent className="p-12 text-center">
                  <BarChart3 className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Polls Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Create your first community poll to engage with your audience.
                  </p>
                  <Button 
                    onClick={() => setShowCreateForm(true)}
                    className="bg-[#403514] text-[#E7B008] hover:bg-[#403514]/90"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create First Poll
                  </Button>
                </CardContent>
              </Card>
            ) : (
              polls.map((poll) => (
                <Card key={poll.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl text-foreground">{poll.title}</CardTitle>
                        {poll.description && (
                          <p className="text-muted-foreground mt-2">{poll.description}</p>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={poll.status === 'active' ? 'default' : 'secondary'}>
                          {poll.status}
                        </Badge>
                        {poll.status === 'active' && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => closePoll(poll.id)}
                          >
                            Close Poll
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {poll.options.map((option, index) => {
                        const votes = poll.votes[option] || 0;
                        const totalVotes = Object.values(poll.votes).reduce((sum, v) => sum + v, 0);
                        const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
                        
                        return (
                          <div key={index} className="space-y-1">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-foreground">{option}</span>
                              <span className="text-xs text-muted-foreground">
                                {votes} votes ({percentage.toFixed(1)}%)
                              </span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full transition-all duration-300 ease-in-out"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {Object.values(poll.votes).reduce((sum, v) => sum + v, 0)} total votes
                          </span>
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            Created {new Date(poll.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AdminPolls;