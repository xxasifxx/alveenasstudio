import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import ScrollAwareNavbar from "./components/ScrollAwareNavbar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/LoadingFallbacks";

// Lazy load heavy components
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const Atelier = lazy(() => import("./pages/Atelier"));

// Package Builder Demo
const PackageBuilderDemo = lazy(() => import("./pages/PackageBuilderDemo"));

// New focused landing pages with correct suppressive architecture
const PremiumFamilies = lazy(() => import("./pages/PremiumFamilies"));
const BudgetConscious = lazy(() => import("./pages/BudgetConscious"));
const ProfessionalFamilies = lazy(() => import("./pages/ProfessionalFamilies"));
const FamilyLoyalty = lazy(() => import("./pages/FamilyLoyalty"));

// Partnership proposal pages
const PartnershipProposal = lazy(() => import("./pages/PartnershipProposal"));
const HospitalityProposal = lazy(() => import("./pages/HospitalityProposal"));

// Dignitas service pages
const DignitasLuxuryAdventures = lazy(() => import("./pages/DignitasLuxuryAdventures"));
const DignitasRomanticGetaway = lazy(() => import("./pages/DignitasRomanticGetaway"));
const DignitasVision = lazy(() => import("./pages/DignitasVision"));
const PCPCertification = lazy(() => import("./pages/PCPCertification"));
const JoinDignitas = lazy(() => import("./pages/JoinDignitas"));

// Property marketing page
const PropertyMarketingPartnership = lazy(() => import("./pages/PropertyMarketingPartnership"));

// Legacy focused landing pages (keeping for backward compatibility)
const PlatinumWeddingFit = lazy(() => import("./pages/PlatinumWeddingFit"));
const BronzeDignity = lazy(() => import("./pages/BronzeDignity"));
const DoctorFamilies = lazy(() => import("./pages/DoctorFamilies"));
const FamilyReturn = lazy(() => import("./pages/FamilyReturn"));
const LadiesOnlyEvents = lazy(() => import("./pages/LadiesOnlyEvents"));
const TimePressures = lazy(() => import("./pages/TimePressures"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollAwareNavbar />
          <Suspense fallback={<PageLoader />}>
            <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/atelier" element={<Atelier />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/package-builder-demo" element={<PackageBuilderDemo />} />
            
            {/* New Focused Landing Pages - Correct WBS URLs with Suppressive Architecture */}
            <Route path="/premium-families" element={<PremiumFamilies />} />
            <Route path="/budget-conscious" element={<BudgetConscious />} />
            <Route path="/professional-families" element={<ProfessionalFamilies />} />
            <Route path="/family-loyalty" element={<FamilyLoyalty />} />
            
            {/* Partnership Proposal Pages */}
            <Route path="/partnership-proposal" element={<PartnershipProposal />} />
            <Route path="/hospitality-proposal" element={<HospitalityProposal />} />
            
            {/* Dignitas Service Pages */}
            <Route path="/dignitas-luxury-adventures" element={<DignitasLuxuryAdventures />} />
            <Route path="/dignitas-romantic-getaway" element={<DignitasRomanticGetaway />} />
            <Route path="/dignitas-vision" element={<DignitasVision />} />
            <Route path="/pcp-certification" element={<PCPCertification />} />
            <Route path="/join-dignitas" element={<JoinDignitas />} />
            
            {/* Property Marketing Partnership */}
            <Route path="/property-marketing-partnership" element={<PropertyMarketingPartnership />} />
            
            {/* Legacy Focused Landing Pages - Backward Compatibility */}
            <Route path="/platinum-wedding-fit" element={<PlatinumWeddingFit />} />
            <Route path="/bronze-dignity" element={<BronzeDignity />} />
            <Route path="/doctor-families" element={<DoctorFamilies />} />
            <Route path="/family-return" element={<FamilyReturn />} />
            <Route path="/ladies-only-events" element={<LadiesOnlyEvents />} />
            <Route path="/time-pressures" element={<TimePressures />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
