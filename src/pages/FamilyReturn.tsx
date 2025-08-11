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

  // Custom hero content for Alveena's family and friends
  const familyReturnHeroContent = {
    mainTitle: "Welcome Back, Family!",
    subtitle: "You saw how beautifully we captured Alveena's own wedding - now let us create the same magic for your celebration.",
    ctaText: "Book Your Family Celebration",
    bubbles: [] // No bubbles needed for this focused page
  };

  // Custom contact content for Alveena's family and friends
  const familyReturnContactContent = {
    sectionTitle: "Let's Create Your Family Magic",
    subtitle: "You've seen our work firsthand at Alveena's wedding. Now let us capture your family's precious moments with the same love and artistry.",
    contactMethods: [],
    quickBookingTitle: "Ready to Book Your Celebration?",
    quickBookingDescription: "As Alveena's family and friends, you get priority booking and special family rates.",
    whatsappButtonText: "WhatsApp Alveena",
    callButtonText: "Call Directly",
    userLocation: "Gujranwala",
    referralSource: "alveena_family_referral",
    culturalContext: "Pakistani Family Network"
  };

  const handleReferralCodeClick = () => {
    toast({
      title: "Family referral code activated! 💕",
      description: "Your special family referral code has been sent to your email. Alveena can't wait to capture your celebration!",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen">
      <ScrollAwareNavbar />
      
      {/* Hero Section with Family Return messaging */}
      <ImprovedHero content={familyReturnHeroContent} />
      
      {/* Alveena's Wedding Story Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              You Were There, You Saw The Magic
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic leading-relaxed">
              You witnessed how we captured every precious moment of Alveena's wedding celebration. 
              From the intimate family moments to the grand festivities, you saw firsthand the love 
              and artistry we bring to every frame. Now it's your turn to experience that same magic.
            </p>
          </div>
          
          {/* Alveena's wedding celebration image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl mb-12">
            <img 
              src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&h=500&fit=crop&crop=faces"
              alt="Beautiful Pakistani wedding celebration with family and friends"
              className="w-full h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-sm rounded-lg p-4">
              <p className="text-yellow-400 font-playfair italic text-sm">
                "Just like we captured Alveena's special day..."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Family & Friends Special Benefits Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-ballet gold-text-gradient mb-6">
              Family & Friends Special Benefits
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
              Because you're part of Alveena's inner circle, you get exclusive benefits that only family receives
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Family Benefits Details */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Gift className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Family Referral Rewards</h3>
                  <p className="text-gray-300 leading-relaxed">
                    As Alveena's family and friends, when you book with us, you both get a special 
                    complimentary print package - just like the beautiful memories we created from her wedding.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">The Same Love & Care</h3>
                  <p className="text-gray-300 leading-relaxed">
                    You've seen how we treated Alveena's celebration with such love and attention to detail. 
                    That's exactly the same care and artistry we'll bring to your special day.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Priority Family Booking</h3>
                  <p className="text-gray-300 leading-relaxed">
                    As part of Alveena's inner circle, you get priority booking dates and special family rates. 
                    We take care of our own family first.
                  </p>
                </div>
              </div>

              {/* Family Referral Code Button */}
              <div className="pt-8">
                <Button 
                  onClick={handleReferralCodeClick}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Gift className="mr-2 h-5 w-5" />
                  Get My Family Referral Code
                </Button>
              </div>
            </div>

            {/* Alveena's wedding behind-the-scenes image */}
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=700&fit=crop&crop=faces"
                  alt="Behind the scenes of Alveena's wedding photography"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Floating family testimonial card */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6 max-w-sm shadow-2xl">
                <p className="text-yellow-400 font-playfair italic text-sm mb-2">
                  "We saw how beautifully they captured Alveena's wedding. When our daughter got engaged, 
                  there was no question who we'd call!"
                </p>
                <p className="text-gray-400 text-xs">- Alveena's Khala, Family Friend</p>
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
