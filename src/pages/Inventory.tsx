import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { FileText, Calendar, Building2 } from "lucide-react";

interface Assessment {
  id: string;
  title: string;
  category: string;
  organization: string;
  created_at: string;
  description: string;
}

const Inventory = () => {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchAssessments();
  }, []);

  const fetchAssessments = async () => {
    try {
      const { data, error } = await supabase
        .from("assessments")
        .select("id, title, category, organization, created_at, description")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setAssessments(data || []);
    } catch (error) {
      console.error("Error fetching assessments:", error);
      toast({
        title: "Error",
        description: "Failed to load assessments",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      technology: "bg-blue-500",
      policy: "bg-purple-500",
      infrastructure: "bg-green-500",
      security: "bg-red-500",
      data: "bg-yellow-500",
    };
    return colors[category] || "bg-gray-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Assessment Inventory</h1>
            <p className="text-muted-foreground">
              View and manage your previous policy assessment submissions
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Loading assessments...</p>
            </div>
          ) : assessments.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No Assessments Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start by submitting your first policy assessment
                </p>
                <Link to="/submit">
                  <Button>Submit New Assessment</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {assessments.map((assessment) => (
                <Link key={assessment.id} to={`/assessment/${assessment.id}`}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge className={getCategoryColor(assessment.category)}>
                          {assessment.category}
                        </Badge>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <CardTitle className="line-clamp-2">{assessment.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {assessment.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span className="truncate">{assessment.organization || "N/A"}</span>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">
                        {format(new Date(assessment.created_at), "MMM d, yyyy")}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link to="/submit">
              <Button size="lg">Submit New Assessment</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Inventory;
