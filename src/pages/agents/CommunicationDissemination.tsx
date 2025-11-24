import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import TypingIndicator from "@/components/TypingIndicator";
import { MessageSquare, User, Bot, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const CommunicationDissemination = () => {
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('process-mcp-prompt', {
        body: { 
          prompt: `As a Communication and Dissemination AI agent, help with: ${input}. Focus on writing, publishing, communication strategies, and generating tailored outputs for various audiences.`
        }
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);

      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to process message",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/mcp')}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to AI Agents
        </Button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <MessageSquare className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Communication and Dissemination</h1>
          <p className="text-muted-foreground">
            Streamlines writing and communication for journals, conferences, and policy audiences
          </p>
        </div>

        <Card className="h-[600px] flex flex-col overflow-hidden">
          <CardHeader className="flex-shrink-0">
            <div className="flex items-center justify-between">
              <CardTitle>Chat with Communication AI</CardTitle>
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
                    <Button
                      variant="outline"
                      className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover:bg-prompt-hover hover:text-prompt-hover-foreground"
                      onClick={() => setInput("Help me write an abstract for a scientific journal submission")}
                    >
                      Help me write an abstract for a scientific journal submission
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover:bg-prompt-hover hover:text-prompt-hover-foreground"
                      onClick={() => setInput("Create a policy brief summarizing my research findings")}
                    >
                      Create a policy brief summarizing my research findings
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover:bg-prompt-hover hover:text-prompt-hover-foreground"
                      onClick={() => setInput("Tailor my research presentation for a non-technical audience")}
                    >
                      Tailor my research presentation for a non-technical audience
                    </Button>
                    <Button
                      variant="outline"
                      className="h-auto py-3 px-4 text-left justify-start whitespace-normal hover:bg-prompt-hover hover:text-prompt-hover-foreground"
                      onClick={() => setInput("What's the best strategy for publishing research findings in high-impact journals?")}
                    >
                      What's the best strategy for publishing research findings in high-impact journals?
                    </Button>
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
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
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
                    <TypingIndicator />
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2 flex-shrink-0">
              <Textarea
                placeholder="Ask about communication and dissemination..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                className="resize-none"
                rows={3}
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

export default CommunicationDissemination;
