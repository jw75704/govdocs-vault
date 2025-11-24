import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Search from "./pages/Search";
import Submit from "./pages/Submit";
import AssessmentResults from "./pages/AssessmentResults";
import Inventory from "./pages/Inventory";
import AssessmentDetail from "./pages/AssessmentDetail";
import BestPractices from "./pages/BestPractices";
import ModelContextProtocol from "./pages/ModelContextProtocol";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "@/components/ProtectedRoute";
import DataManagement from "./pages/agents/DataManagement";
import DataCollection from "./pages/agents/DataCollection";
import StudyDesign from "./pages/agents/StudyDesign";
import Analysis from "./pages/agents/Analysis";
import FieldInvestigation from "./pages/agents/FieldInvestigation";
import CommunicationDissemination from "./pages/agents/CommunicationDissemination";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
          <Route path="/mcp" element={<ProtectedRoute><ModelContextProtocol /></ProtectedRoute>} />
          <Route path="/agents/data-management" element={<ProtectedRoute><DataManagement /></ProtectedRoute>} />
          <Route path="/agents/data-collection" element={<ProtectedRoute><DataCollection /></ProtectedRoute>} />
          <Route path="/agents/study-design" element={<ProtectedRoute><StudyDesign /></ProtectedRoute>} />
          <Route path="/agents/analysis" element={<ProtectedRoute><Analysis /></ProtectedRoute>} />
          <Route path="/agents/field-investigation" element={<ProtectedRoute><FieldInvestigation /></ProtectedRoute>} />
          <Route path="/agents/communication-dissemination" element={<ProtectedRoute><CommunicationDissemination /></ProtectedRoute>} />
          <Route path="/search" element={<ProtectedRoute><Search /></ProtectedRoute>} />
          <Route path="/submit" element={<ProtectedRoute><Submit /></ProtectedRoute>} />
          <Route path="/assessment-results" element={<ProtectedRoute><AssessmentResults /></ProtectedRoute>} />
          <Route path="/inventory" element={<ProtectedRoute><Inventory /></ProtectedRoute>} />
          <Route path="/assessment/:id" element={<ProtectedRoute><AssessmentDetail /></ProtectedRoute>} />
          <Route path="/best-practices" element={<ProtectedRoute><BestPractices /></ProtectedRoute>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
