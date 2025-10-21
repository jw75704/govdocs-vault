import { useState } from "react";
import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, Filter, FileText } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");

  // Mock search results
  const results = [
    {
      id: 1,
      title: "Federal Acquisition Regulation (FAR) - Part 15",
      category: "Regulations",
      excerpt: "Contracting by negotiation, including procedures for competitive proposals and source selection...",
      date: "Updated: Jan 2025"
    },
    {
      id: 2,
      title: "Information Security Guidelines",
      category: "Security",
      excerpt: "Comprehensive guidelines for protecting sensitive federal information systems and data...",
      date: "Updated: Dec 2024"
    },
    {
      id: 3,
      title: "Budget Planning and Execution Manual",
      category: "Finance",
      excerpt: "Step-by-step procedures for federal budget planning, allocation, and execution processes...",
      date: "Updated: Nov 2024"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-3">
              Search Documentation
            </h1>
            <p className="text-muted-foreground text-lg">
              Find policies, procedures, and regulatory guidance
            </p>
          </div>

          <Card className="mb-8 shadow-md">
            <CardContent className="pt-6">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for documentation..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 text-base"
                  />
                </div>
                <Button size="lg" className="px-8">
                  Search
                </Button>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="regulations">Regulations</SelectItem>
                    <SelectItem value="security">Security</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="hr">Human Resources</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {results.map((result) => (
              <Card key={result.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-5 w-5 text-primary" />
                        <Badge variant="secondary">{result.category}</Badge>
                      </div>
                      <CardTitle className="text-xl mb-2">{result.title}</CardTitle>
                      <CardDescription className="text-base">
                        {result.excerpt}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{result.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Search;
