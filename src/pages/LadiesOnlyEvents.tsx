import React, { Suspense, lazy } from 'react';
import SEO from '@/components/SEO';
import ImprovedHero from '../components/ImprovedHero';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { Heart, Shield, Camera, Users } from 'lucide-react';

// Lazy load components for better performance
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const ContactSection = lazy(() => import('../components/ContactSection'));

const LadiesOnlyEvents = () => {
  const { toast } = useToast();

  // Custom hero content for ladies-only events
  const ladiesOnlyHeroContent = {
    mainTitle: "Female Photographer, Cultural Understanding",
    subtitle: "Professional excellence with the comfort and cultural sensitivity your family deserves.",
    ctaText: "See Our Ladies-Only Expertise",
    bubbles: [] // No bubbles needed for this focused page
  };

  // Custom contact content for ladies-only events
  const ladiesOnlyContactContent = {
    sectionTitle: "Let's Discuss Your Comfort Needs",
    subtitle: "Every family's comfort level is different. Let's create a photography plan that honors your values while capturing beautiful memories.",
    contactMethods: [],
    quickBookingTitle: "Ready to Discuss Your Event?",
    quickBookingDescription: "Get in touch to discuss your ladies-only event needs and cultural comfort requirements.",
    whatsappButtonText: "WhatsApp Alveena",
    callButtonText: "Call Directly",
    userLocation: "Gujranwala",
    referralSource: "ladies_only_events",
    culturalContext: "Pakistani Ladies Events"
  };

  const handleConsultationClick = () => {
    toast({
      title: "Consultation request received! 🌸",
      description: "Alveena will personally reach out to discuss your comfort needs and event requirements.",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen pt-20">
      
      <SEO
        title="Ladies-Only Wedding & Event Photographer Pakistan"
        description="Female-only photography crew for ladies-only mehndi, dholki and bridal events. Pardah-respectful coverage across Lahore, Islamabad and Rawalpindi."
        canonical="/ladies-only-events"
      />
      {/* Hero Section for Ladies-Only Events */}
      <ImprovedHero content={ladiesOnlyHeroContent} />
      
      {/* Female Photographer Advantage Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              The Natural Advantage of a Female Photographer
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic leading-relaxed">
              As a Pakistani woman, Alveena naturally understands the cultural comfort needs of our community. 
              She knows when to step back during prayers, respects modesty requirements, and captures 
              the intimate moments that only a female photographer can truly appreciate.
            </p>
          </div>
          
          {/* Artistic ladies-only celebration image */}
          <div className="relative rounded-lg overflow-hidden shadow-2xl mb-12">
            <img 
              src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800&h=500&fit=crop&crop=faces"
              alt="Artistic henna patterns and cultural celebration details"
              className="w-full h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-sm rounded-lg p-4">
              <p className="text-yellow-400 font-playfair italic text-sm">
                "Capturing beauty while honoring your values..."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Comfort & Professional Excellence Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-32 h-32 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-ballet gold-text-gradient mb-6">
              Cultural Comfort Meets Professional Excellence
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
              You don't have to choose between cultural comfort and professional quality. With Alveena, you get both.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Cultural Comfort Benefits */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Shield className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Modesty & Respect</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Alveena understands Islamic values and Pakistani cultural norms. She knows when to step back 
                    during prayers, respects hijab requirements, and captures beauty while honoring your modesty preferences.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Intimate Moments</h3>
                  <p className="text-gray-300 leading-relaxed">
                    The getting-ready moments, the emotional exchanges between mothers and daughters, 
                    the quiet prayers - these intimate moments are captured naturally by a female photographer.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Family Comfort</h3>
                  <p className="text-gray-300 leading-relaxed">
                    Your aunties, your grandmother, your female relatives - they all feel comfortable and natural 
                    around Alveena. This comfort translates into more genuine, beautiful photographs.
                  </p>
                </div>
              </div>

              {/* Consultation Button */}
              <div className="pt-8">
                <Button 
                  onClick={handleConsultationClick}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Schedule Comfort Consultation
                </Button>
              </div>
            </div>

            {/* Artistic cultural details image */}
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=700&fit=crop&crop=faces"
                  alt="Beautiful henna patterns and cultural wedding details"
                  className="w-full h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              
              {/* Floating testimonial card */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6 max-w-sm shadow-2xl">
                <p className="text-yellow-400 font-playfair italic text-sm mb-2">
                  "Alveena understood our family's comfort needs perfectly. My mother-in-law was so at ease, 
                  and the photos captured our traditions beautifully."
                </p>
                <p className="text-gray-400 text-xs">- Fatima S., Bride</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artistic Excellence Without Compromise Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              Artistic Excellence Without Compromise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
              Cultural comfort doesn't mean sacrificing artistic quality. See how we capture stunning imagery 
              while respecting your values and traditions.
            </p>
          </div>

          {/* Artistic showcase grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="relative group">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=500&fit=crop&crop=faces"
                  alt="Artistic henna patterns and jewelry details"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-yellow-400 font-playfair text-sm">Henna Artistry</p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=500&fit=crop&crop=faces"
                  alt="Cultural celebration moments and traditions"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-yellow-400 font-playfair text-sm">Cultural Moments</p>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="relative rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=400&h=500&fit=crop&crop=faces"
                  alt="Elegant venue and decoration details"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <p className="text-yellow-400 font-playfair text-sm">Elegant Details</p>
                </div>
              </div>
            </div>
          </div>

          {/* Key artistic approaches */}
          <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8">
            <h3 className="text-3xl font-playfair gold-text-gradient text-center mb-8">
              Our Respectful Artistic Approach
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-4">What We Focus On:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Intricate henna patterns and hand artistry</li>
                  <li>• Beautiful jewelry and cultural accessories</li>
                  <li>• Venue decorations and cultural elements</li>
                  <li>• Artistic silhouettes and creative angles</li>
                  <li>• Emotional moments between family members</li>
                </ul>
              </div>
              <div>
                <h4 className="text-xl font-playfair text-yellow-400 mb-4">How We Respect Your Values:</h4>
                <ul className="space-y-2 text-gray-300">
                  <li>• Modesty-conscious photography angles</li>
                  <li>• Respectful distance during prayers</li>
                  <li>• Understanding of hijab and cultural dress</li>
                  <li>• Comfortable environment for all ages</li>
                  <li>• Cultural sensitivity in all interactions</li>
                </ul>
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
        <ContactSection content={ladiesOnlyContactContent} />
      </Suspense>
    </div>
  );
};

export default LadiesOnlyEvents;
