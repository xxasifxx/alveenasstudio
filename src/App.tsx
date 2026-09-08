import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import ScrollAwareNavbar from "./components/ScrollAwareNavbar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/LoadingFallbacks";
import ErrorBoundary from "./components/ErrorBoundary";
import { buildLongTailLandings } from "./lib/keywordGraph";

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

// Institutional layer — the Accredited Talent Network
const Talent = lazy(() => import("./pages/Talent"));
const TalentProfile = lazy(() => import("./pages/TalentProfile"));
const LadiesOnlyCrews = lazy(() => import("./pages/LadiesOnlyCrews"));
const Institute = lazy(() => import("./pages/Institute"));
const JoinGuild = lazy(() => import("./pages/JoinGuild"));

// Property marketing page
const PropertyMarketingPartnership = lazy(() => import("./pages/PropertyMarketingPartnership"));

// City landing pages (Golden Triangle SEO)
const LahoreWedding = lazy(() => import("./pages/cities/LahoreWedding"));
const IslamabadWedding = lazy(() => import("./pages/cities/IslamabadWedding"));
const RawalpindiWedding = lazy(() => import("./pages/cities/RawalpindiWedding"));
const LahoreFamily = lazy(() => import("./pages/cities/LahoreFamily"));
const IslamabadFamily = lazy(() => import("./pages/cities/IslamabadFamily"));
const RealEstateIslamabad = lazy(() => import("./pages/cities/RealEstateIslamabad"));

// Pillar hubs (client-type taxonomy)
const FamilyPhotographyHub = lazy(() => import("./pages/hubs/FamilyPhotography"));
const PropertyPhotographyHub = lazy(() => import("./pages/hubs/PropertyPhotography"));
const BrandCommercialHub = lazy(() => import("./pages/hubs/BrandCommercial"));
const EventsInstitutionalHub = lazy(() => import("./pages/hubs/EventsInstitutional"));

// Programmatic long-tail landing (city × event × modifier)
const LongTailLanding = lazy(() => import("./pages/LongTailLanding"));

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
          <ErrorBoundary>
            <ScrollAwareNavbar />
            <Suspense fallback={<PageLoader />}>
              <Routes>
              <Route path="/" element={<Index />} />

              {/* Institutional layer — the Accredited Talent Network */}
              <Route path="/talent" element={<Talent />} />
              <Route path="/talent/:slug" element={<TalentProfile />} />
              <Route path="/ladies-only-crews" element={<LadiesOnlyCrews />} />
              <Route path="/institute" element={<Institute />} />
              <Route path="/join-guild" element={<JoinGuild />} />

              {/* Golden Triangle SEO City Pages */}
              <Route path="/lahore-wedding-photographer" element={<LahoreWedding />} />
              <Route path="/islamabad-wedding-photographer" element={<IslamabadWedding />} />
              <Route path="/rawalpindi-wedding-photographer" element={<RawalpindiWedding />} />
              <Route path="/family-photographer-lahore" element={<LahoreFamily />} />
              <Route path="/family-photographer-islamabad" element={<IslamabadFamily />} />
              <Route path="/real-estate-photography-islamabad" element={<RealEstateIslamabad />} />

              {/* Pillar Hubs (client-type taxonomy) */}
              <Route path="/family-photography" element={<FamilyPhotographyHub />} />
              <Route path="/property-photography" element={<PropertyPhotographyHub />} />
              <Route path="/brand-commercial" element={<BrandCommercialHub />} />
              <Route path="/events-institutional" element={<EventsInstitutionalHub />} />

              {/* Programmatic long-tail landings — one Route per registry slug */}
              {buildLongTailLandings().map((d) => (
                <Route key={d.slug} path={d.slug} element={<LongTailLanding />} />
              ))}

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
            {/* Legacy join route now redirects to the guild intake */}
            <Route path="/join-dignitas" element={<Navigate to="/join-guild" replace />} />
            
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
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
