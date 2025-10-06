import React, { Suspense, lazy, useRef } from 'react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import HeroConsultation from '../components/HeroConsultation';
import FloatingContactButton from '../components/FloatingContactButton';
import { ComponentSkeleton } from '../components/LoadingFallbacks';

// Lazy load only essential components
const HesitationDisambiguation = lazy(() => import('../components/HesitationDisambiguation'));
const SocialIntegration = lazy(() => import('../components/SocialIntegration'));

const Index = () => {
  const contactSectionRef = useRef<HTMLDivElement>(null);
  
  const handleContactClick = () => {
    if (contactSectionRef.current) {
      contactSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHesitationSelect = (optionId: string) => {
    // Handle hesitation selection - could navigate to specific pages or show dynamic content
    console.log('Selected hesitation option:', optionId);
  };

  const hesitationOptions = [
    {
      id: 'investment',
      title: 'I\'m concerned about the investment',
      description: 'See transparent pricing and value justification for your celebration'
    },
    {
      id: 'family',
      title: 'I need to discuss with family first',
      description: 'Get materials perfect for multi-generational decision-making'
    },
    {
      id: 'portfolio',
      title: 'I want to see more examples',
      description: 'Explore our complete portfolio of cultural celebrations'
    }
  ];

  return (
    <div className="min-h-screen">
      <ScrollAwareNavbar />
      <FloatingContactButton onContactClick={handleContactClick} />
      
      <div className="pt-20">
        <HeroConsultation />
      
      <Suspense fallback={<ComponentSkeleton />}>
        <HesitationDisambiguation 
          title="Still considering?"
          subtitle="Let us address your specific concerns"
          options={hesitationOptions}
          onOptionSelect={handleHesitationSelect}
        />
      </Suspense>

        <div ref={contactSectionRef}>
          <Suspense fallback={<ComponentSkeleton />}>
            <SocialIntegration />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

export default Index;
