import { useState } from "react";
import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, FileText, Calendar } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);

  const categories = ["Regulations", "Security", "Finance", "Human Resources", "Operations", "Compliance"];
  const years = ["2025", "2024", "2023", "2022"];

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const toggleYear = (year: string) => {
    setSelectedYears(prev =>
      prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]
    );
  };

  // Mock search results
  const results = [
    {
      id: 1,
      title: "Federal Acquisition Regulation (FAR) - Part 15",
      category: "Regulations",
      excerpt: "Contracting by negotiation, including procedures for competitive proposals...",
      date: "Updated: Jan 2025"
    },
    {
      id: 2,
      title: "Information Security Guidelines",
      category: "Security",
      excerpt: "Comprehensive guidelines for protecting sensitive federal information systems...",
      date: "Updated: Dec 2024"
    },
    {
      id: 3,
      title: "Budget Planning Manual",
      category: "Finance",
      excerpt: "Step-by-step procedures for federal budget planning and execution...",
      date: "Updated: Nov 2024"
    },
    {
      id: 4,
      title: "HR Policy Handbook",
      category: "Human Resources",
      excerpt: "Complete guide to federal employment policies and procedures...",
      date: "Updated: Oct 2024"
    },
    {
      id: 5,
      title: "Operational Standards",
      category: "Operations",
      excerpt: "Best practices and standards for federal operational excellence...",
      date: "Updated: Sep 2024"
    },
    {
      id: 6,
      title: "Compliance Framework",
      category: "Compliance",
      excerpt: "Comprehensive compliance requirements and audit procedures...",
      date: "Updated: Aug 2024"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Search Bar at Top */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Advanced Search
          </h1>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>
            <Button size="lg" className="px-8">
              Search
            </Button>
          </div>
        </div>

        {/* Sidebar + Catalog Grid Layout */}
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <aside className="w-64 flex-shrink-0">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Category Filters */}
                <div>
                  <h3 className="font-semibold mb-3 text-sm">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={`category-${category}`}
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                        />
                        <Label
                          htmlFor={`category-${category}`}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Year Filters */}
                <div>
                  <h3 className="font-semibold mb-3 text-sm">Year Updated</h3>
                  <div className="space-y-2">
                    {years.map((year) => (
                      <div key={year} className="flex items-center space-x-2">
                        <Checkbox
                          id={`year-${year}`}
                          checked={selectedYears.includes(year)}
                          onCheckedChange={() => toggleYear(year)}
                        />
                        <Label
                          htmlFor={`year-${year}`}
                          className="text-sm font-normal cursor-pointer"
                        >
                          {year}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Clear Filters Button */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedYears([]);
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content - Tile Grid */}
          <div className="flex-1">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                {results.length} documents found
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((result) => (
                <Card key={result.id} className="hover:shadow-lg transition-all cursor-pointer flex flex-col">
                  <CardHeader className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <Badge variant="secondary" className="w-fit mb-2">
                      {result.category}
                    </Badge>
                    <CardTitle className="text-lg line-clamp-2 mb-2">
                      {result.title}
                    </CardTitle>
                    <CardDescription className="text-sm line-clamp-3">
                      {result.excerpt}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{result.date}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Search;
