import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, FileText, CheckCircle2 } from "lucide-react";

interface FormData {
  title: string;
  category: string;
  description: string;
  organization?: string;
  contact?: string;
  investmentAmount?: string;
  roi?: string;
  timeline?: string;
  dataTypes?: string;
  userId?: string;
}

const AssessmentResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [analysis, setAnalysis] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const { formData } = location.state as { formData: FormData };

  useEffect(() => {
    if (!formData) {
      navigate("/submit");
      return;
    }

    const analyzeAssessment = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('analyze-policy-assessment', {
          body: formData
        });

        if (error) {
          throw error;
        }

        if (data.error) {
          throw new Error(data.error);
        }

        setAnalysis(data.analysis);

        // Save the assessment to the database
        const { error: insertError } = await supabase.from("assessments").insert({
          title: formData.title,
          category: formData.category,
          description: formData.description,
          organization: formData.organization,
          contact: formData.contact,
          investment_amount: formData.investmentAmount,
          roi: formData.roi,
          timeline: formData.timeline,
          data_types: formData.dataTypes,
          analysis_result: data.analysis,
          user_id: formData.userId,
        });

        if (insertError) {
          console.error("Error saving assessment:", insertError);
          toast({
            title: "Warning",
            description: "Assessment analyzed but failed to save to inventory.",
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error('Error analyzing assessment:', error);
        toast({
          title: "Analysis Failed",
          description: error instanceof Error ? error.message : "Failed to analyze the policy assessment. Please try again.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    analyzeAssessment();
  }, [formData, navigate, toast]);

  const formatAnalysis = (text: string) => {
    const sections = text.split(/\n(?=\d+\.|#{1,3}\s)/);
    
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
    
    return sections.map((section, index) => {
      const lines = section.trim().split('\n');
      const isNumberedSection = /^\d+\./.test(lines[0]);
      const isHeading = /^#{1,3}\s/.test(lines[0]);
      
      if (isHeading) {
        const headingText = lines[0].replace(/^#{1,3}\s/, '');
        return (
          <div key={index} className="mb-6 mt-6">
            <h3 className="text-2xl font-bold text-foreground mb-3">{convertLinksToHtml(headingText)}</h3>
            {lines.slice(1).map((line, i) => (
              <p key={i} className="text-muted-foreground mb-2">{convertLinksToHtml(line)}</p>
            ))}
          </div>
        );
      }
      
      if (isNumberedSection) {
        return (
          <div key={index} className="mb-3 pl-4">
            <p className="text-foreground leading-relaxed">{convertLinksToHtml(section)}</p>
          </div>
        );
      }
      
      return (
        <p key={index} className="text-muted-foreground mb-3 leading-relaxed">
          {convertLinksToHtml(section)}
        </p>
      );
    });
  };

  if (!formData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <Button
            variant="ghost"
            asChild
            className="mb-6"
          >
            <Link to="/submit" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Submit
            </Link>
          </Button>

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Policy Assessment Results
            </h1>
            <p className="text-muted-foreground text-lg">
              {formData.title}
            </p>
          </div>

          <Card className="shadow-lg mb-6">
            <CardHeader>
              <CardTitle>Submission Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Category</p>
                  <p className="text-foreground">{formData.category}</p>
                </div>
                {formData.organization && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Organization</p>
                    <p className="text-foreground">{formData.organization}</p>
                  </div>
                )}
                {formData.timeline && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Timeline</p>
                    <p className="text-foreground">{formData.timeline}</p>
                  </div>
                )}
                {formData.investmentAmount && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Investment</p>
                    <p className="text-foreground">{formData.investmentAmount}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {loading ? (
            <Card className="shadow-lg">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                <p className="text-muted-foreground">Analyzing your policy assessment...</p>
              </CardContent>
            </Card>
          ) : (
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  Analysis Complete
                </CardTitle>
                <CardDescription>
                  Relevant policies, regulations, and recommended next steps
                </CardDescription>
              </CardHeader>
              <CardContent className="prose prose-slate max-w-none">
                {formatAnalysis(analysis)}
              </CardContent>
            </Card>
          )}

          <div className="mt-8 flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/search">
                Search Related Policies
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/submit">
                Submit Another Assessment
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssessmentResults;
