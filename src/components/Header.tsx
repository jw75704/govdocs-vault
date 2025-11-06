import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileSearch, FileUp, FolderOpen, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useUserRole } from "@/hooks/useUserRole";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAdmin } = useUserRole();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
    navigate("/auth");
  };

  return (
    <header className="border-b bg-card shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">FP</span>
            </div>
            <span className="text-xl font-semibold text-foreground">Federal Data Policy Portal</span>
          </Link>

          <nav className="flex items-center space-x-1">
            <Button
              variant={location.pathname === "/search" ? "default" : "ghost"}
              asChild
            >
              <Link to="/search" className="flex items-center gap-2">
                <FileSearch className="h-4 w-4" />
                <span>Search Docs</span>
              </Link>
            </Button>
            <Button
              variant={location.pathname === "/inventory" ? "default" : "ghost"}
              asChild
            >
              <Link to="/inventory" className="flex items-center gap-2">
                <FolderOpen className="h-4 w-4" />
                <span>Inventory</span>
              </Link>
            </Button>
            <Button
              variant={location.pathname === "/submit" ? "default" : "ghost"}
              asChild
            >
              <Link to="/submit" className="flex items-center gap-2">
                <FileUp className="h-4 w-4" />
                <span>Submit Policy Assessment</span>
              </Link>
            </Button>
            {isAdmin && (
              <Badge variant="secondary" className="ml-2">
                Admin
              </Badge>
            )}
            <Button
              variant="ghost"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              <span>Logout</span>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
