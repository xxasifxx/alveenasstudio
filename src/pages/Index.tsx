import React, { useState, Suspense, lazy, useRef } from 'react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import ImprovedHero from '../components/ImprovedHero';
import PersonalizedJourneyMessage from '../components/PersonalizedJourneyMessage';
import PhotographerStory from '../components/PhotographerStory';
import EmotionalBridge from '../components/EmotionalBridge';
import FloatingContactButton from '../components/FloatingContactButton';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { heroContent, contactContent, leadCaptureContent, portfolioContent, servicesContent } from '../content';
import { ComponentSkeleton } from '../components/LoadingFallbacks';

// Lazy load heavy components for better performance
const FilmReelPortfolio = lazy(() => import('../components/FilmReelPortfolio'));
const EnhancedServicesSection = lazy(() => import('../components/EnhancedServicesSection'));
const ScrollTriggeredAbout = lazy(() => import('../components/ScrollTriggeredAbout'));
const ClientSuccessStories = lazy(() => import('../components/ClientSuccessStories'));
const EnhancedContactSection = lazy(() => import('../components/EnhancedContactSection'));

// Cultural authenticity and trust-building components
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const CulturalCredentials = lazy(() => import('../components/CulturalCredentials'));
const TrustIndicators = lazy(() => import('../components/TrustIndicators'));

const Index = () => {
  const isVisible = useIntersectionObserver({ threshold: 0.1 });
  const [userJourneyType, setUserJourneyType] = useState<string | null>(null);
  const contactSectionRef = useRef<HTMLDivElement>(null);

  // Handle bubble clicks for entry point personalization
  const handleBubbleClick = (category: string) => {
    setUserJourneyType(category);
    // Scroll to portfolio section to show relevant content
    const portfolioElement = document.getElementById('portfolio');
    if (portfolioElement) {
      portfolioElement.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  // Handle contact button click
  const handleContactClick = () => {
    if (contactSectionRef.current) {
      contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <ScrollAwareNavbar />
      
      {/* Floating Contact Button */}
      <FloatingContactButton onContactClick={handleContactClick} />
      
      {/* New UX-focused Hero with bubbles */}
      <ImprovedHero content={heroContent} onBubbleClick={handleBubbleClick} />
      
      {/* Personalized Journey Message */}
      {userJourneyType && (
        <div className="py-12">
          <PersonalizedJourneyMessage journeyType={userJourneyType} />
          
          {/* Photographer Introduction - Hero Variant */}
          <div className="py-8">
            <PhotographerStory variant="hero" />
          </div>
          
          {/* Emotional Bridge: Hero to Portfolio */}
          <EmotionalBridge bridgeType="hero-to-portfolio" />
        </div>
      )}
      
      {/* Film Reel Portfolio with separate infinite loops */}
      <div id="portfolio" className={`transition-all duration-1000 ${isVisible['portfolio'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <FilmReelPortfolio />
        </Suspense>
      </div>

      {/* Photographer Approach - Portfolio Variant */}
      <div className="py-12">
        <PhotographerStory variant="portfolio" />
      </div>

      {/* Emotional Bridge: Portfolio to Services */}
      <EmotionalBridge bridgeType="portfolio-to-services" />

      {/* Enhanced Services Section with split timeline */}
      <div id="services" className={`transition-all duration-1000 ${isVisible['services'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <EnhancedServicesSection />
        </Suspense>
      </div>

      {/* Photographer Philosophy - Services Variant */}
      <div className="py-12">
        <PhotographerStory variant="services" />
      </div>

      {/* Community Testimonials - Build trust through local family validation */}
      <div id="testimonials" className={`transition-all duration-1000 ${isVisible['testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <CommunityTestimonials />
        </Suspense>
      </div>

      {/* Cultural Credentials - Demonstrate professional and cultural competency */}
      <div id="credentials" className={`transition-all duration-1000 ${isVisible['credentials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <CulturalCredentials />
        </Suspense>
      </div>

      <div id="stories" className={`transition-all duration-1000 ${isVisible['stories'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <ClientSuccessStories />
        </Suspense>
      </div>

      {/* Scroll-triggered About section */}
      <Suspense fallback={<ComponentSkeleton />}>
        <ScrollTriggeredAbout />
      </Suspense>

      {/* Trust Indicators - Final confidence building before contact */}
      <div id="trust" className={`transition-all duration-1000 ${isVisible['trust'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <TrustIndicators />
        </Suspense>
      </div>

      {/* Emotional Bridge: Services to Contact */}
      <EmotionalBridge bridgeType="services-to-contact" />

      {/* Personal Invitation - Contact Variant */}
      <div className="py-12">
        <PhotographerStory variant="contact" />
      </div>

      <div id="contact" ref={contactSectionRef} className={`transition-all duration-1000 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <Suspense fallback={<ComponentSkeleton />}>
          <EnhancedContactSection 
            audience="general"
          />
        </Suspense>
      </div>
    </div>
  );
};

export default Index;
