import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import ScrollAwareNavbar from "./components/ScrollAwareNavbar";
import LaunchCountdownBanner from "./components/LaunchCountdownBanner";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/LoadingFallbacks";
import ErrorBoundary from "./components/ErrorBoundary";
import { buildLongTailLandings } from "./lib/keywordGraph";
import UrduPending from "./components/UrduPending";
import { LANG, UR_PREFIX } from "./i18n";

// Client path
const Talent = lazy(() => import("./pages/Talent"));
const TalentProfile = lazy(() => import("./pages/TalentProfile"));
const Match = lazy(() => import("./pages/Match"));
const PackageBuilder = lazy(() => import("./pages/PackageBuilder"));

// Commercial — published rate card
const Pricing = lazy(() => import("./pages/Pricing"));

// Overseas diaspora desk
const Overseas = lazy(() => import("./pages/Overseas"));

// Venue & planner syndicate (B2B trade desk)
const Partners = lazy(() => import("./pages/Partners"));

// Institutional pedigree & governance
const About = lazy(() => import("./pages/About"));

// Guild path
const JoinGuild = lazy(() => import("./pages/JoinGuild"));

// City landing pages (SEO)
const LahoreWedding = lazy(() => import("./pages/cities/LahoreWedding"));
const IslamabadWedding = lazy(() => import("./pages/cities/IslamabadWedding"));
const RawalpindiWedding = lazy(() => import("./pages/cities/RawalpindiWedding"));
const SialkotWedding = lazy(() => import("./pages/cities/SialkotWedding"));

// Programmatic long-tail landing (city × event × modifier)
const LongTailLanding = lazy(() => import("./pages/LongTailLanding"));

// Policy & trust
const Trust = lazy(() => import("./pages/Trust"));
const Terms = lazy(() => import("./pages/Terms"));
const VendorTerms = lazy(() => import("./pages/VendorTerms"));
const Privacy = lazy(() => import("./pages/Privacy"));

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={LANG === "ur" ? UR_PREFIX : undefined}>
          <ErrorBoundary>
            <a href="#content" className="skip-link">{LANG === "ur" ? "مواد پر جائیں" : "Skip to content"}</a>
            <ScrollAwareNavbar />
            <LaunchCountdownBanner />
            <main id="content" tabIndex={-1} className="outline-none">
            <UrduPending>
            <Suspense fallback={<PageLoader />}>
              <Routes>
              <Route path="/" element={<Index />} />

              {/* Client path */}
              <Route path="/talent" element={<Talent />} />
              <Route path="/talent/:slug" element={<TalentProfile />} />
              <Route path="/match" element={<Match />} />
              <Route path="/package-builder" element={<PackageBuilder />} />
              <Route path="/work" element={<Navigate to="/talent" replace />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/rates" element={<Pricing />} />
              <Route path="/overseas" element={<Overseas />} />
              <Route path="/diaspora" element={<Overseas />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/venues" element={<Partners />} />
              <Route path="/planners" element={<Partners />} />

              {/* Institutional pedigree & governance */}
              <Route path="/about" element={<About />} />
              <Route path="/collective" element={<About />} />
              <Route path="/story" element={<About />} />

              {/* Guild path */}
              <Route path="/join-guild" element={<JoinGuild />} />

              {/* Policy & trust */}
              <Route path="/trust" element={<Trust />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/vendor-terms" element={<VendorTerms />} />
              <Route path="/supplier-terms" element={<Navigate to="/vendor-terms" replace />} />
              <Route path="/cancellation" element={<Navigate to="/terms#cancellation" replace />} />
              <Route path="/trust/cancellation" element={<Navigate to="/terms#cancellation" replace />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/trust/privacy" element={<Navigate to="/privacy" replace />} />

              {/* City SEO pages */}
              <Route path="/lahore-wedding-photographer" element={<LahoreWedding />} />
              <Route path="/islamabad-wedding-photographer" element={<IslamabadWedding />} />
              <Route path="/rawalpindi-wedding-photographer" element={<RawalpindiWedding />} />
              <Route path="/sialkot-wedding-photographer" element={<SialkotWedding />} />

              {/* Programmatic long-tail landings — one Route per registry slug */}
              {buildLongTailLandings().map((d) => (
                <Route key={d.slug} path={d.slug} element={<LongTailLanding />} />
              ))}

              {/* Retired routes — 301s also live in vercel.json */}
              <Route path="/join-dignitas" element={<Navigate to="/join-guild" replace />} />
              <Route path="/institute" element={<Navigate to="/join-guild" replace />} />
              <Route path="/pcp-certification" element={<Navigate to="/join-guild" replace />} />
              <Route path="/dignitas-vision" element={<Navigate to="/join-guild" replace />} />
              <Route path="/ladies-only-crews" element={<Navigate to="/talent?women-only=1" replace />} />
              <Route path="/ladies-only-events" element={<Navigate to="/talent?women-only=1" replace />} />
              <Route path="/premium-families" element={<Navigate to="/talent" replace />} />
              <Route path="/professional-families" element={<Navigate to="/talent" replace />} />
              <Route path="/doctor-families" element={<Navigate to="/talent" replace />} />
              <Route path="/time-pressures" element={<Navigate to="/talent" replace />} />
              <Route path="/family-photography" element={<Navigate to="/talent" replace />} />
              <Route path="/family-photographer-lahore" element={<Navigate to="/match?city=Lahore" replace />} />
              <Route path="/family-photographer-islamabad" element={<Navigate to="/match?city=Islamabad" replace />} />
              <Route path="/real-estate-photography-islamabad" element={<Navigate to="/match?city=Islamabad" replace />} />
              <Route path="/budget-conscious" element={<Navigate to="/match" replace />} />
              <Route path="/family-loyalty" element={<Navigate to="/match" replace />} />
              <Route path="/family-return" element={<Navigate to="/match" replace />} />
              <Route path="/platinum-wedding-fit" element={<Navigate to="/match" replace />} />
              <Route path="/bronze-dignity" element={<Navigate to="/match" replace />} />
              <Route path="/property-photography" element={<Navigate to="/match" replace />} />
              <Route path="/brand-commercial" element={<Navigate to="/match" replace />} />
              <Route path="/events-institutional" element={<Navigate to="/match" replace />} />
              <Route path="/hospitality-proposal" element={<Navigate to="/match" replace />} />
              <Route path="/partnership-proposal" element={<Navigate to="/match" replace />} />
              <Route path="/property-marketing-partnership" element={<Navigate to="/match" replace />} />
              <Route path="/package-builder-demo" element={<Navigate to="/package-builder" replace />} />
              <Route path="/dignitas-luxury-adventures" element={<Navigate to="/" replace />} />
              <Route path="/dignitas-romantic-getaway" element={<Navigate to="/" replace />} />
              <Route path="/atelier" element={<Navigate to="/" replace />} />
              <Route path="/admin" element={<Navigate to="/" replace />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            </UrduPending>
            </main>
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
