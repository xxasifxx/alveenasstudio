import React, { Suspense, lazy } from 'react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import ImprovedHero from '../components/ImprovedHero';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { Gift, Heart, Users } from 'lucide-react';

// Lazy load components for better performance
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const ContactSection = lazy(() => import('../components/ContactSection'));

const FamilyReturn = () => {
  const { toast } = useToast();

  // Custom hero content for returning families
  const familyReturnHeroContent = {
    mainTitle: "Welcome Back, Family!",
    subtitle: "Share the moments that matter with your extended family and earn a special reward.",
    ctaText: "Continue Our Journey",
    bubbles: [] // No bubbles needed for this focused page
  };

  // Custom contact content for family return page
  const familyReturnContactContent = {
    sectionTitle: "Continue Our Family Journey",
    subtitle: "Ready to create more beautiful memories with your extended family? Let's make magic happen again.",
    contactMethods: [],
    quickBookingTitle: "Ready to Book Your Family?",
    quickBookingDescription: "Get in touch to schedule your extended family celebration photography.",
    whatsappButtonText: "WhatsApp Now",
    callButtonText: "Call Directly",
    userLocation: "Gujranwala",
    referralSource: "returning_family",
    culturalContext: "South Asian"
  };

  const handleReferralCodeClick = () => {
    toast({
      title: "Thank you for your loyalty!",
      description: "Your unique referral code has been sent to your registered email.",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen">
      <ScrollAwareNavbar />
      
      {/* Hero Section with Family Return messaging */}
      <ImprovedHero content={familyReturnHeroContent} />
      
      {/* Welcome Back Message Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              Your Trust Means Everything
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic leading-relaxed">
              Having you return to capture more precious family moments is the greatest honor. 
              Your trust in our work speaks volumes, and we're excited to create even more 
              beautiful memories with your extended family.
            </p>
          </div>
          
          {/* Family celebration image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl mb-12">
            <img 
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&h=500&fit=crop&crop=faces"
              alt="Large happy multi-generational family celebration"
              className="w-full h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Your Loyalty Reward Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-ballet gold-text-gradient mb-6">
              Your Loyalty Reward
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Reward Details */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Gift className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Special Referral Offer</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Refer a family member and you both receive a complimentary print package 
                    featuring your favorite moments from the celebration.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Enhanced Service</h3>
                  <p className="text-gray-300 leading-relaxed">
                    As a returning family, we already know your traditions, preferences, and 
                    what makes your celebrations unique. This means even better, more personalized service.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Family Network Benefits</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Your extended family members will receive the same level of care and attention, 
                    with the added benefit of our understanding of your family's unique dynamics.
                  </p>
                </div>
              </div>

              {/* Referral Code Button */}
              <div className="pt-8">
                <Button 
                  onClick={handleReferralCodeClick}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Gift className="mr-2 h-5 w-5" />
                  Get My Referral Code
                </Button>
              </div>
            </div>

            {/* Family gathering image */}
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=600&h=700&fit=crop&crop=faces"
                  alt="Multi-generational family portrait celebration"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Floating testimonial card */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6 max-w-sm shadow-2xl">
                <p className="text-yellow-400 font-playfair italic text-sm mb-2">
                  "Having Alveena photograph three of our family weddings was the best decision. 
                  Each event was even more beautiful than the last!"
                </p>
                <p className="text-gray-400 text-xs">- Fatima K., Loyal Family Client</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Testimonials - Build trust through validation */}
      <div className="py-12">
        <Suspense fallback={<ComponentSkeleton />}>
          <CommunityTestimonials />
        </Suspense>
      </div>

      {/* Contact Section */}
      <Suspense fallback={<ComponentSkeleton />}>
        <ContactSection content={familyReturnContactContent} />
      </Suspense>
    </div>
  );
};

export default FamilyReturn;

