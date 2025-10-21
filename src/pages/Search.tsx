import { useState } from "react";
import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search as SearchIcon, FileText, Calendar, Upload } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Search = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedYears, setSelectedYears] = useState<string[]>([]);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: "",
    category: "",
    description: "",
    file: null as File | null
  });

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

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!uploadForm.title || !uploadForm.category || !uploadForm.file) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and select a file.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Document Uploaded",
      description: "Your document has been successfully added to the catalog.",
    });

    setUploadForm({
      title: "",
      category: "",
      description: "",
      file: null
    });
    setUploadDialogOpen(false);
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

        {/* Upload Document Button at Bottom */}
        <div className="mt-12 flex justify-center pb-8">
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="px-8">
                <Upload className="mr-2 h-5 w-5" />
                Upload Document to Catalog
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload Document</DialogTitle>
                <DialogDescription>
                  Add a new document to the catalog. All fields marked with * are required.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleFileUpload} className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="doc-title">
                    Document Title <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="doc-title"
                    placeholder="e.g., Federal Acquisition Regulation Update"
                    value={uploadForm.title}
                    onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-category">
                    Category <span className="text-accent">*</span>
                  </Label>
                  <Select
                    value={uploadForm.category}
                    onValueChange={(value) => setUploadForm({ ...uploadForm, category: value })}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-description">
                    Description
                  </Label>
                  <Textarea
                    id="doc-description"
                    placeholder="Provide a brief description of the document..."
                    value={uploadForm.description}
                    onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="doc-file">
                    File <span className="text-accent">*</span>
                  </Label>
                  <Input
                    id="doc-file"
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => setUploadForm({ ...uploadForm, file: e.target.files?.[0] || null })}
                    required
                  />
                  <p className="text-xs text-muted-foreground">
                    Supported formats: PDF, DOC, DOCX, TXT (Max 20MB)
                  </p>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1">
                    Upload Document
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setUploadDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </main>
    </div>
  );
};

export default Search;
