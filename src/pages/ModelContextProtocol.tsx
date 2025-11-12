import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { Bot, Database, ClipboardList, FlaskConical, LineChart, Search, MessageSquare } from "lucide-react";

const aiAgents = [
  {
    icon: Database,
    title: "Data Management",
    description: "Organize and maintain data systems efficiently"
  },
  {
    icon: ClipboardList,
    title: "Data Collection",
    description: "Gather and validate data from multiple sources"
  },
  {
    icon: FlaskConical,
    title: "Study Design",
    description: "Design robust research methodologies"
  },
  {
    icon: LineChart,
    title: "Analysis",
    description: "Perform statistical and data analysis"
  },
  {
    icon: Search,
    title: "Field Investigation and Surveillance",
    description: "Monitor and investigate disease patterns"
  },
  {
    icon: MessageSquare,
    title: "Communication and Dissemination",
    description: "Share findings with stakeholders effectively"
  }
];

const ModelContextProtocol = () => {
  const [prompt, setPrompt] = useState("");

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
            Model Context Protocol
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Leverage AI-powered agents to enhance your data policy and governance workflows. Enter your prompt below to get started.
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
                <div className="flex justify-end">
                  <Button size="lg">
                    Submit Prompt
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Agents Section */}
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Available AI Agents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiAgents.map((agent, index) => {
              const Icon = agent.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{agent.title}</CardTitle>
                    <CardDescription>{agent.description}</CardDescription>
                  </CardHeader>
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
