import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { FileUp, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const Submit = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "Cloud Migration for Citizen Data Management System",
    category: "technology",
    description: "Our agency is planning to migrate our legacy citizen data management system to a cloud-based infrastructure. The system currently handles personally identifiable information (PII) for approximately 2 million citizens, including names, addresses, Social Security numbers, and service records. We need to ensure compliance with federal data protection requirements while modernizing our infrastructure to improve accessibility and reduce maintenance costs. The migration will involve data encryption, access controls, and ensuring continuity of service during the transition.",
    organization: "Department of Citizen Services",
    contact: "john.doe@dcs.gov",
    investmentAmount: "$2,500,000",
    roi: "30% reduction in operational costs over 3 years",
    timeline: "18 months",
    dataTypes: "Personally Identifiable Information (PII) including Social Security numbers, residential addresses, employment history, financial assistance records, and service utilization data. All data is classified as sensitive and requires high-level protection under federal privacy regulations."
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.category || !formData.description) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "You must be logged in to submit assessments",
        variant: "destructive",
      });
      return;
    }

    // Navigate to results page with form data including userId
    navigate("/assessment-results", { 
      state: { 
        formData: {
          ...formData,
          userId: user.id
        }
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <FileUp className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Submit an Example
            </h1>
            <p className="text-muted-foreground text-lg">
              Share best practices and case studies with the federal community
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Example Information</CardTitle>
              <CardDescription>
                All fields marked with * are required
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">
                    Example Title <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="title"
                    placeholder="e.g., Successful Digital Transformation Initiative"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">
                    Category <span className="text-accent">*</span>
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="technology">Technology & IT</SelectItem>
                      <SelectItem value="operations">Operations</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
                      <SelectItem value="hr">Human Resources</SelectItem>
                      <SelectItem value="acquisition">Acquisition</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-accent">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Provide a detailed description of the example, including outcomes and lessons learned..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={8}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input
                    id="organization"
                    placeholder="Your organization or agency"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Email</Label>
                  <Input
                    id="contact"
                    type="email"
                    placeholder="your.email@agency.gov"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  />
                </div>

                <div className="border-t pt-6 mt-6">
                  <h3 className="text-lg font-semibold mb-4">Investment Information</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="investmentAmount">Investment Amount</Label>
                      <Input
                        id="investmentAmount"
                        type="text"
                        placeholder="e.g., $500,000"
                        value={formData.investmentAmount}
                        onChange={(e) => setFormData({ ...formData, investmentAmount: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="roi">Expected/Actual ROI</Label>
                      <Input
                        id="roi"
                        type="text"
                        placeholder="e.g., 25% cost reduction"
                        value={formData.roi}
                        onChange={(e) => setFormData({ ...formData, roi: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeline">Project Timeline</Label>
                      <Input
                        id="timeline"
                        type="text"
                        placeholder="e.g., 18 months"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dataTypes">Data Types Used</Label>
                      <Textarea
                        id="dataTypes"
                        placeholder="Describe the types of data used in this example (e.g., citizen data, financial records, operational metrics)"
                        value={formData.dataTypes}
                        onChange={(e) => setFormData({ ...formData, dataTypes: e.target.value })}
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" size="lg" className="flex-1">
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    Submit for Assessment
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setFormData({
                      title: "",
                      category: "",
                      description: "",
                      organization: "",
                      contact: "",
                      investmentAmount: "",
                      roi: "",
                      timeline: "",
                      dataTypes: ""
                    })}
                  >
                    Clear Form
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Submit;
