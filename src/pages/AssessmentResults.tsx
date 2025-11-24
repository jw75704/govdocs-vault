import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, FileText, CheckCircle2, Building2, Mail, DollarSign, TrendingUp, Clock, Shield } from "lucide-react";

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
    if (!text) return [];
    
    const convertLinksToHtml = (text: string) => {
      // First, extract and convert policy type badges
      const badgeRegex = /\[(Regulation|Guidance|OMB Circular|Executive Order|Policy|Standard)\]/g;
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      
      const getBadgeColor = (type: string) => {
        const colors: Record<string, string> = {
          'Regulation': 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
          'Guidance': 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
          'OMB Circular': 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20',
          'Executive Order': 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
          'Policy': 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
          'Standard': 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20',
        };
        return colors[type] || 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20';
      };
      
      const parts: (string | JSX.Element)[] = [];
      let keyCounter = 0;
      
      // First pass: handle policy type badges
      const badges: Array<{ index: number; type: string; key: number }> = [];
      let badgeMatch;
      
      while ((badgeMatch = badgeRegex.exec(text)) !== null) {
        badges.push({
          index: badgeMatch.index,
          type: badgeMatch[1],
          key: keyCounter++
        });
      }
      
      // Second pass: handle links and badges together
      let currentPos = 0;
      
      badges.forEach((badge) => {
        // Add text before badge
        if (badge.index > currentPos) {
          const textBefore = text.substring(currentPos, badge.index);
          // Check for links in this text
          let linkMatch;
          let lastLinkIndex = 0;
          const linkRegexLocal = /\[([^\]]+)\]\(([^)]+)\)/g;
          
          while ((linkMatch = linkRegexLocal.exec(textBefore)) !== null) {
            if (linkMatch.index > lastLinkIndex) {
              parts.push(textBefore.substring(lastLinkIndex, linkMatch.index));
            }
            parts.push(
              <a
                key={`link-${keyCounter++}`}
                href={linkMatch[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                {linkMatch[1]}
              </a>
            );
            lastLinkIndex = linkMatch.index + linkMatch[0].length;
          }
          
          if (lastLinkIndex < textBefore.length) {
            parts.push(textBefore.substring(lastLinkIndex));
          }
        }
        
        // Add badge
        parts.push(
          <span
            key={`badge-${badge.key}`}
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border mr-2 ${getBadgeColor(badge.type)}`}
          >
            {badge.type}
          </span>
        );
        
        currentPos = badge.index + badge.type.length + 2; // +2 for the brackets
      });
      
      // Handle remaining text and links
      if (currentPos < text.length) {
        const remainingText = text.substring(currentPos);
        let linkMatch;
        let lastLinkIndex = 0;
        
        while ((linkMatch = linkRegex.exec(remainingText)) !== null) {
          // Add text before link
          if (linkMatch.index > lastLinkIndex) {
            parts.push(remainingText.substring(lastLinkIndex, linkMatch.index));
          }
          
          // Add link
          parts.push(
            <a
              key={`link-${keyCounter++}`}
              href={linkMatch[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              {linkMatch[1]}
            </a>
          );
          
          lastLinkIndex = linkMatch.index + linkMatch[0].length;
        }
        
        // Add remaining text after last link
        if (lastLinkIndex < remainingText.length) {
          parts.push(remainingText.substring(lastLinkIndex));
        }
      }
      
      return parts.length > 0 ? parts : text;
    };
    
    const sections = text.split('\n\n');
    return sections.map((section, index) => {
      const lines = section.split('\n');
      const isNumberedList = lines[0]?.match(/^\d+\./);
      const isHeading = lines[0]?.match(/^[A-Z\s]+:$/);
      
      // Check if this section contains policy listings (lines starting with dashes or are continuation lines)
      const isPolicyList = lines.some(line => line.trim().startsWith('-') || line.match(/^\[(?:Regulation|Guidance|OMB Circular|Executive Order|Policy|Standard)\]/));
      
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
      } else if (isPolicyList) {
        return (
          <ul key={index} className="list-disc ml-6 space-y-2">
            {lines.filter(line => line.trim()).map((line, i) => (
              <li key={i} className="text-foreground/90">{convertLinksToHtml(line.replace(/^-\s*/, ''))}</li>
            ))}
          </ul>
        );
      }
      
      return <p key={index} className="text-foreground/90">{convertLinksToHtml(section)}</p>;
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

          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-primary">{formData.category}</Badge>
            </div>
            <h1 className="text-4xl font-bold mb-2">{formData.title}</h1>
          </div>

          <Card className="shadow-lg mb-6">
            <CardHeader>
              <CardTitle>Submission Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {formData.organization && (
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Organization</p>
                      <p className="text-foreground">{formData.organization}</p>
                    </div>
                  </div>
                )}
                {formData.contact && (
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Contact</p>
                      <p className="text-foreground">{formData.contact}</p>
                    </div>
                  </div>
                )}
                {formData.investmentAmount && (
                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Investment Amount</p>
                      <p className="text-foreground">{formData.investmentAmount}</p>
                    </div>
                  </div>
                )}
                {formData.roi && (
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Expected ROI</p>
                      <p className="text-foreground">{formData.roi}</p>
                    </div>
                  </div>
                )}
                {formData.timeline && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Timeline</p>
                      <p className="text-foreground">{formData.timeline}</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Description</p>
                <p className="text-foreground">{formData.description}</p>
              </div>

              {formData.dataTypes && (
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Data Types & Sensitivity</p>
                    <p className="text-foreground">{formData.dataTypes}</p>
                  </div>
                </div>
              )}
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
                <CardTitle>Policy Analysis</CardTitle>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none space-y-4">
                {formatAnalysis(analysis)}
              </CardContent>
            </Card>
          )}

          <div className="mt-8 flex gap-4 justify-center">
            <Button asChild variant="outline">
              <Link to="/search">
                Search Policies
              </Link>
            </Button>
            <Button asChild>
              <Link to="/submit">
                Submit New Assessment
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AssessmentResults;
