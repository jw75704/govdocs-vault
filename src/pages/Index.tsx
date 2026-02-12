import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileSearch, FileUp, Shield, Users, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-federal.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 to-primary/80" />
        </div>

        {/* Admin Sign In - Top Right */}
        <div className="absolute top-6 right-6 z-20">
          <Button variant="outline" size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/30" asChild>
            <Link to="/auth" className="flex items-center gap-2">
              <KeyRound className="h-4 w-4" />
              Admin Sign In
            </Link>
          </Button>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 tracking-tight">
            Federal Data Policy Portal
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Streamline documentation access and knowledge sharing across federal organizations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
              <Link to="/search" className="flex items-center gap-2">
                <FileSearch className="h-5 w-5" />
                Search Documentation
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 hover:bg-white/20 text-white border-white/30" asChild>
              <Link to="/submit" className="flex items-center gap-2">
                <FileUp className="h-5 w-5" />
                Submit Policy Assessment
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Empowering Federal Organizations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Access critical documentation and share best practices seamlessly
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <FileSearch className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Advanced Search</CardTitle>
                <CardDescription>
                  Find policies, regulations, and procedures instantly with powerful search filters
                </CardDescription>
              </CardHeader>
            </Card>

            <Link to="/best-practices" className="h-full">
              <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <FileUp className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Best Practices</CardTitle>
                  <CardDescription>
                    Share successful initiatives and best practices with the federal community
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Secure Access</CardTitle>
                <CardDescription>
                  Enterprise-grade security ensuring compliance with federal standards
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Collaboration</CardTitle>
                <CardDescription>
                  Connect with other federal organizations to exchange knowledge and insights
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Access comprehensive federal documentation and contribute to our growing knowledge base
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <Link to="/search">
              Explore Documentation
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
