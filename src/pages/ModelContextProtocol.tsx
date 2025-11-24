import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import { Bot, Database, ClipboardList, FlaskConical, LineChart, Search, MessageSquare, Loader2, Check, User, RotateCcw } from "lucide-react";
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
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [input, setInput] = useState("");
  const [recommendedAgents, setRecommendedAgents] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('process-mcp-prompt', {
        body: { prompt: input }
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      setRecommendedAgents(data.recommendedAgents || []);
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

  const handleClearChat = () => {
    setMessages([]);
    setRecommendedAgents([]);
    setInput("");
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

        {/* AI Agents Section */}
        <div className="mb-16">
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

        {/* Chat Interface */}
        <Card className="h-[600px] flex flex-col overflow-hidden">
          <CardHeader className="flex-shrink-0">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Chat with EpiAI Advisor</CardTitle>
                <CardDescription>
                  Describe what you need help with, and our AI will recommend the best agents for your needs
                </CardDescription>
              </div>
              {messages.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearChat}
                  className="flex items-center gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear Chat
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 px-1">
              {messages.length === 0 && (
                <div className="space-y-4 py-8">
                  <p className="text-center text-muted-foreground">
                    Try one of these prompts to get started:
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {suggestedPrompts.map((suggestedPrompt, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover:bg-prompt-hover hover:text-prompt-hover-foreground"
                        onClick={() => setInput(suggestedPrompt)}
                      >
                        {suggestedPrompt}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((message, idx) => (
                <div
                  key={idx}
                  className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-lg p-4 ${
                      message.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground'
                    }`}
                  >
                    <div className="text-sm whitespace-pre-wrap space-y-4">
                      {message.content.replace(/\*/g, '').split('\n\n').map((section, sectionIdx) => {
                        const lines = section.split('\n').filter(line => line.trim());
                        
                        const isAgentSection = lines[0]?.match(/^\d+\./) || 
                          aiAgents.some(agent => lines[0]?.includes(agent.title));
                        
                        if (isAgentSection) {
                          const title = lines[0];
                          const details = lines.slice(1);
                          
                          return (
                            <div key={sectionIdx} className="space-y-2">
                              <h3 className="font-semibold">{title}</h3>
                              {details.length > 0 && (
                                <ul className="ml-6 space-y-1">
                                  {details.map((detail, detailIdx) => (
                                    <li key={detailIdx} className="flex items-start gap-2">
                                      <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                                      <span>{detail.trim().replace(/^[-•]\s*/, '')}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        }
                        
                        return (
                          <p key={sectionIdx} className="leading-relaxed">
                            {lines.join(' ')}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                  {message.role === 'user' && (
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-secondary-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="flex gap-2 flex-shrink-0">
              <Textarea
                placeholder={messages.length === 0 ? "Describe your project or challenge..." : ""}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = e.target.scrollHeight + 'px';
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                className="resize-none min-h-[80px] max-h-[200px] overflow-y-auto"
                rows={1}
              />
              <Button onClick={handleSubmit} disabled={isLoading || !input.trim()}>
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ModelContextProtocol;