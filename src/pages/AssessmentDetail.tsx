import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Calendar, Building2, Mail, DollarSign, TrendingUp, Clock, Shield, Trash2 } from "lucide-react";
import { format } from "date-fns";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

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
  user_id: string | null;
}

const AssessmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setCurrentUserId(user?.id || null);
    };
    
    fetchUser();
    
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

  const handleDelete = async () => {
    if (!id) return;
    
    setDeleting(true);
    try {
      const { error } = await supabase
        .from("assessments")
        .delete()
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Assessment deleted successfully",
      });
      navigate("/inventory");
    } catch (error) {
      console.error("Error deleting assessment:", error);
      toast({
        title: "Error",
        description: "Failed to delete assessment",
        variant: "destructive",
      });
    } finally {
      setDeleting(false);
    }
  };

  const formatAnalysis = (text: string) => {
    if (!text) return [];
    
    const convertLinksToHtml = (text: string) => {
      // Convert markdown links [text](url) to clickable links
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const parts: (string | JSX.Element)[] = [];
      let lastIndex = 0;
      let match;
      
      while ((match = linkRegex.exec(text)) !== null) {
        // Add text before the link
        if (match.index > lastIndex) {
          parts.push(text.substring(lastIndex, match.index));
        }
        
        // Add the link
        parts.push(
          <a
            key={match.index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            {match[1]}
          </a>
        );
        
        lastIndex = match.index + match[0].length;
      }
      
      // Add remaining text
      if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex));
      }
      
      return parts.length > 0 ? parts : text;
    };
    
    const sections = text.split('\n\n');
    return sections.map((section, index) => {
      const lines = section.split('\n');
      const isNumberedList = lines[0]?.match(/^\d+\./);
      const isHeading = lines[0]?.match(/^[A-Z\s]+:$/);
      
      if (isNumberedList) {
        return (
          <ul key={index} className="space-y-2 ml-4">
            {lines.map((line, i) => (
              <li key={i} className="text-foreground/90">{convertLinksToHtml(line)}</li>
            ))}
          </ul>
        );
      } else if (isHeading) {
        return (
          <div key={index} className="mb-6 mt-6">
            <h3 className="text-2xl font-bold text-foreground mb-3">{convertLinksToHtml(lines[0])}</h3>
            {lines.slice(1).map((line, i) => (
              <p key={i} className="text-foreground/90">{convertLinksToHtml(line)}</p>
            ))}
          </div>
        );
      }
      
      return <p key={index} className="text-foreground/90">{convertLinksToHtml(section)}</p>;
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
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" onClick={() => navigate("/inventory")}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Inventory
            </Button>
            
            {currentUserId && assessment.user_id === currentUserId && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" disabled={deleting}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Assessment?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete this assessment and its analysis. This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>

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
