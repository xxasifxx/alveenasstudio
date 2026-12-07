import PublicationPage from "./PublicationPage";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { HelmetProvider } from "react-helmet-async";
import StudioHeader from "./components/studio/StudioHeader";
import MobileWhatsApp from "./components/studio/MobileWhatsApp";
import { ALL_PAGES } from "./content/studio/landings";
import NotFound from "./pages/NotFound";
import { PageLoader } from "./components/LoadingFallbacks";
import ErrorBoundary from "./components/ErrorBoundary";
import { buildLongTailLandings } from "./lib/keywordGraph";
import UrduPending from "./components/UrduPending";
import { LANG, UR_PREFIX } from "./i18n";

// Public site: one data-driven showroom (home + service landing pages)
const StudioLanding = lazy(() => import("./pages/StudioLanding"));
const DeskClosed = lazy(() => import("./pages/DeskClosed"));

// Legal pages (copy changes need the owner's approval; see AGENTS.md)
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
            <StudioHeader />
            <MobileWhatsApp />
            <main id="content" tabIndex={-1} className="outline-none">
            <UrduPending>
            <Suspense fallback={<PageLoader />}>
              <Routes>
              {import.meta.env.VITE_PUBLICATION === "1" && <Route path="/generated/*" element={<PublicationPage />} />}
              {/* Public showroom: home and service pages share one data source */}
              {ALL_PAGES.map((l) => (
                <Route key={l.path} path={l.path} element={<StudioLanding />} />
              ))}

              {/* Staff costing desk: not served publicly until staff sign-in exists */}
              <Route path="/desk/costing" element={<DeskClosed />} />

              <Route path="/terms" element={<Terms />} />
              <Route path="/vendor-terms" element={<VendorTerms />} />
              <Route path="/privacy" element={<Privacy />} />

              {/* Retired network-era long-tail pages → the wedding service page */}
              {buildLongTailLandings().map((d) => (
                <Route key={d.slug} path={d.slug} element={<Navigate to="/wedding-photography" replace />} />
              ))}

              {/* Retired routes (directory, matcher, builder, guild, network pages) */}
              <Route path="/talent" element={<Navigate to="/#collections" replace />} />
              <Route path="/talent/:slug" element={<Navigate to="/#collections" replace />} />
              <Route path="/work" element={<Navigate to="/#collections" replace />} />
              <Route path="/match" element={<Navigate to="/" replace />} />
              <Route path="/package-builder" element={<DeskClosed />} />
              <Route path="/package-builder-demo" element={<Navigate to="/desk/costing" replace />} />
              <Route path="/join-guild" element={<Navigate to="/" replace />} />
              <Route path="/pricing" element={<Navigate to="/" replace />} />
              <Route path="/rates" element={<Navigate to="/" replace />} />
              <Route path="/overseas" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/diaspora" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/partners" element={<Navigate to="/" replace />} />
              <Route path="/venues" element={<Navigate to="/" replace />} />
              <Route path="/planners" element={<Navigate to="/" replace />} />
              <Route path="/about" element={<Navigate to="/" replace />} />
              <Route path="/collective" element={<Navigate to="/" replace />} />
              <Route path="/story" element={<Navigate to="/" replace />} />
              <Route path="/trust" element={<Navigate to="/terms" replace />} />
              <Route path="/supplier-terms" element={<Navigate to="/vendor-terms" replace />} />
              <Route path="/cancellation" element={<Navigate to="/terms#cancellation" replace />} />
              <Route path="/trust/cancellation" element={<Navigate to="/terms#cancellation" replace />} />
              <Route path="/trust/privacy" element={<Navigate to="/privacy" replace />} />
              <Route path="/lahore-wedding-photographer" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/islamabad-wedding-photographer" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/rawalpindi-wedding-photographer" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/sialkot-wedding-photographer" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/join-dignitas" element={<Navigate to="/" replace />} />
              <Route path="/institute" element={<Navigate to="/" replace />} />
              <Route path="/pcp-certification" element={<Navigate to="/" replace />} />
              <Route path="/dignitas-vision" element={<Navigate to="/" replace />} />
              <Route path="/ladies-only-crews" element={<Navigate to="/alveenas-studio" replace />} />
              <Route path="/ladies-only-events" element={<Navigate to="/alveenas-studio" replace />} />
              <Route path="/female-wedding-photographer" element={<Navigate to="/alveenas-studio" replace />} />
              <Route path="/premium-families" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/professional-families" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/doctor-families" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/time-pressures" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/family-photography" element={<Navigate to="/" replace />} />
              <Route path="/family-photographer-lahore" element={<Navigate to="/" replace />} />
              <Route path="/family-photographer-islamabad" element={<Navigate to="/" replace />} />
              <Route path="/real-estate-photography-islamabad" element={<Navigate to="/commercial-photography" replace />} />
              <Route path="/budget-conscious" element={<Navigate to="/" replace />} />
              <Route path="/family-loyalty" element={<Navigate to="/" replace />} />
              <Route path="/family-return" element={<Navigate to="/" replace />} />
              <Route path="/platinum-wedding-fit" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/bronze-dignity" element={<Navigate to="/wedding-photography" replace />} />
              <Route path="/property-photography" element={<Navigate to="/commercial-photography" replace />} />
              <Route path="/brand-commercial" element={<Navigate to="/commercial-photography" replace />} />
              <Route path="/events-institutional" element={<Navigate to="/corporate-event-photography" replace />} />
              <Route path="/hospitality-proposal" element={<Navigate to="/food-photography" replace />} />
              <Route path="/partnership-proposal" element={<Navigate to="/" replace />} />
              <Route path="/property-marketing-partnership" element={<Navigate to="/commercial-photography" replace />} />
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
