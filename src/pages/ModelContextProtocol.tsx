import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import { Bot, Database, ClipboardList, FlaskConical, LineChart, Search, MessageSquare, Loader2, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

const aiAgents = [
  {
    icon: Database,
    title: "Data Management",
    path: "/agents/data-management",
    bullets: [
      "Supports clean, standardized, and interoperable data across systems",
      "Enables consistent and reproducible workflows"
    ]
  },
  {
    icon: ClipboardList,
    title: "Data Collection",
    path: "/agents/data-collection",
    bullets: [
      "Facilitates the capture and transcription of data",
      "Integrates high-quality primary and secondary data sources"
    ]
  },
  {
    icon: FlaskConical,
    title: "Study Design",
    path: "/agents/study-design",
    bullets: [
      "Assists in formulating research questions and study designs",
      "Suggests statistical methods",
      "Assesses potential sources of bias to strengthen the foundation for valid results"
    ]
  },
  {
    icon: LineChart,
    title: "Analysis",
    path: "/agents/analysis",
    bullets: [
      "Accelerates code generation",
      "Supports statistical and thematic analysis",
      "Flags potential biases to inform interpretation"
    ]
  },
  {
    icon: Search,
    title: "Field Investigation and Surveillance",
    path: "/agents/field-investigation",
    bullets: [
      "Supports outbreak investigation and real-time surveillance",
      "Enables predictive modeling",
      "Integrates case detection and geospatial tools to guide timely, targeted interventions"
    ]
  },
  {
    icon: MessageSquare,
    title: "Communication and Dissemination",
    path: "/agents/communication-dissemination",
    bullets: [
      "Streamlines writing, publishing, and communication",
      "Generates tailored outputs for journals, conferences, and policy audiences"
    ]
  }
];

const suggestedPrompts = [
  "Help me design a data collection strategy for a multi-state disease surveillance program",
  "Create a study design for evaluating the effectiveness of a new public health intervention",
  "Analyze trends in disease outbreak data from the past 5 years",
  "Draft a communication plan for disseminating research findings to stakeholders",
  "Design a data management system for tracking patient outcomes"
];

const ModelContextProtocol = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [recommendedAgents, setRecommendedAgents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a prompt",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResponse("");
    setRecommendedAgents([]);

    try {
      const { data, error } = await supabase.functions.invoke('process-mcp-prompt', {
        body: { prompt }
      });

      if (error) throw error;

      if (data?.error) {
        throw new Error(data.error);
      }

      setResponse(data.response);
      setRecommendedAgents(data.recommendedAgents || []);
      toast({
        title: "Success",
        description: "AI response generated",
      });
    } catch (error) {
      console.error('Error processing prompt:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to process prompt",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            EpiAI Toolkit Advisor
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Using Model Context Protocol, our AI helps you identify which tools in the EpiAI toolkit are best suited for your specific needs. Describe your project or challenge below to get personalized recommendations.
          </p>
        </div>

        {/* Prompt Input Section */}
        <div className="mb-16">
          <Card>
            <CardHeader>
              <CardTitle>Enter Your Prompt</CardTitle>
              <CardDescription>
                Describe what you need help with, and our AI agents will assist you
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  placeholder="E.g., Help me design a data collection strategy for a multi-state disease surveillance program..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] resize-none"
                />
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Suggested prompts:</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {suggestedPrompts.map((suggestedPrompt, index) => (
                      <button
                        key={index}
                        onClick={() => setPrompt(suggestedPrompt)}
                        className="px-3 py-1.5 text-xs rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors max-w-xs truncate"
                        title={suggestedPrompt}
                      >
                        {suggestedPrompt}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button size="lg" onClick={handleSubmit} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      "Submit Prompt"
                    )}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Response Section */}
        {response && (
          <div className="mb-16">
            <Card>
              <CardHeader>
                <CardTitle>AI Response</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {response.replace(/\*/g, '').split('\n\n').map((section, idx) => {
                    const lines = section.split('\n').filter(line => line.trim());
                    
                    // Check if this section is an agent (starts with number or contains agent keywords)
                    const isAgentSection = lines[0]?.match(/^\d+\./) || 
                      aiAgents.some(agent => lines[0]?.includes(agent.title));
                    
                    if (isAgentSection) {
                      const title = lines[0];
                      const details = lines.slice(1);
                      
                      return (
                        <div key={idx} className="space-y-2">
                          <h3 className="font-semibold text-foreground">{title}</h3>
                          {details.length > 0 && (
                            <ul className="ml-6 space-y-1">
                              {details.map((detail, detailIdx) => (
                                <li key={detailIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                                  <span>{detail.trim().replace(/^[-•]\s*/, '')}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    }
                    
                    // Regular paragraph text
                    return (
                      <p key={idx} className="text-sm text-foreground leading-relaxed">
                        {lines.join(' ')}
                      </p>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* AI Agents Section */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Available AI Agents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiAgents.map((agent, index) => {
              const Icon = agent.icon;
              const isRecommended = recommendedAgents.some(
                recAgent => recAgent.toLowerCase().includes(agent.title.toLowerCase()) || 
                agent.title.toLowerCase().includes(recAgent.toLowerCase())
              );
              return (
                <Card 
                  key={index} 
                  className={`hover:shadow-lg transition-all cursor-pointer ${isRecommended ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => navigate(agent.path)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      {isRecommended && (
                        <Badge className="bg-primary text-primary-foreground">
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg">{agent.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {agent.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ModelContextProtocol;
