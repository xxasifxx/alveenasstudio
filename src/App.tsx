import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/LoadingFallbacks";

// Lazy load heavy components
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

// Lazy load focused landing pages
const PlatinumWeddingFit = lazy(() => import("./pages/PlatinumWeddingFit"));
const BronzeDignity = lazy(() => import("./pages/BronzeDignity"));
const DoctorFamilies = lazy(() => import("./pages/DoctorFamilies"));
const FamilyReturn = lazy(() => import("./pages/FamilyReturn"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Focused Landing Pages - Single-Purpose Conversion Pages */}
            <Route path="/platinum-wedding-fit" element={<PlatinumWeddingFit />} />
            <Route path="/bronze-dignity" element={<BronzeDignity />} />
            <Route path="/doctor-families" element={<DoctorFamilies />} />
            <Route path="/family-return" element={<FamilyReturn />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
