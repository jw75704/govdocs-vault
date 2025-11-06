import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Building2, Mail, DollarSign, TrendingUp, Clock, Shield } from "lucide-react";
import { format } from "date-fns";

interface Assessment {
  id: string;
  title: string;
  category: string;
  description: string;
  organization: string;
  contact: string;
  investment_amount: string;
  roi: string;
  timeline: string;
  data_types: string;
  analysis_result: string;
  created_at: string;
}

const AssessmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchAssessment(id);
    }
  }, [id]);

  const fetchAssessment = async (assessmentId: string) => {
    try {
      const { data, error } = await supabase
        .from("assessments")
        .select("*")
        .eq("id", assessmentId)
        .single();

      if (error) throw error;
      setAssessment(data);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      toast({
        title: "Error",
        description: "Failed to load assessment details",
        variant: "destructive",
      });
      navigate("/inventory");
    } finally {
      setLoading(false);
    }
  };

  const formatAnalysis = (text: string) => {
    if (!text) return [];
    
    const sections = text.split('\n\n');
    return sections.map((section, index) => {
      const lines = section.split('\n');
      const isNumberedList = lines[0]?.match(/^\d+\./);
      const isHeading = lines[0]?.match(/^[A-Z\s]+:$/);
      
      if (isNumberedList) {
        return (
          <ul key={index} className="space-y-2 ml-4">
            {lines.map((line, i) => (
              <li key={i} className="text-foreground/90">{line}</li>
            ))}
          </ul>
        );
      } else if (isHeading) {
        return (
          <div key={index}>
            <h3 className="text-lg font-semibold text-foreground mb-2">{lines[0]}</h3>
            {lines.slice(1).map((line, i) => (
              <p key={i} className="text-foreground/90">{line}</p>
            ))}
          </div>
        );
      }
      
      return <p key={index} className="text-foreground/90">{section}</p>;
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
        <Header />
        <div className="container mx-auto px-4 py-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading assessment...</p>
        </div>
      </div>
    );
  }

  if (!assessment) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <Button variant="ghost" onClick={() => navigate("/inventory")} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Inventory
          </Button>

          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-primary">{assessment.category}</Badge>
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {format(new Date(assessment.created_at), "MMMM d, yyyy")}
              </span>
            </div>
            <h1 className="text-4xl font-bold mb-2">{assessment.title}</h1>
          </div>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Submission Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {assessment.organization && (
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Organization</p>
                      <p className="text-foreground">{assessment.organization}</p>
                    </div>
                  </div>
                )}
                {assessment.contact && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Contact</p>
                      <p className="text-foreground">{assessment.contact}</p>
                    </div>
                  </div>
                )}
                {assessment.investment_amount && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Investment Amount</p>
                      <p className="text-foreground">{assessment.investment_amount}</p>
                    </div>
                  </div>
                )}
                {assessment.roi && (
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Expected ROI</p>
                      <p className="text-foreground">{assessment.roi}</p>
                    </div>
                  </div>
                )}
                {assessment.timeline && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Timeline</p>
                      <p className="text-foreground">{assessment.timeline}</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
                <p className="text-foreground">{assessment.description}</p>
              </div>

              {assessment.data_types && (
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Data Types & Sensitivity</p>
                    <p className="text-foreground">{assessment.data_types}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Policy Analysis</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none space-y-4">
              {formatAnalysis(assessment.analysis_result)}
            </CardContent>
          </Card>

          <div className="mt-8 flex gap-4 justify-center">
            <Link to="/search">
              <Button variant="outline">Search Policies</Button>
            </Link>
            <Link to="/submit">
              <Button>Submit New Assessment</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssessmentDetail;
