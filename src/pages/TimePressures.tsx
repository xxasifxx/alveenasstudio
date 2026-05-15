import React, { Suspense, lazy, useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import ImprovedHero from '../components/ImprovedHero';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ComponentSkeleton } from '../components/LoadingFallbacks';
import { Clock, Zap, CheckCircle, Calendar, Phone, MessageCircle } from 'lucide-react';

// Lazy load components for better performance
const CommunityTestimonials = lazy(() => import('../components/CommunityTestimonials'));
const ContactSection = lazy(() => import('../components/ContactSection'));

const TimePressures = () => {
  const { toast } = useToast();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showRapidProcess, setShowRapidProcess] = useState(false);
  const [showQualityAssurance, setShowQualityAssurance] = useState(false);
  const [showEmergencyStories, setShowEmergencyStories] = useState(false);

  // Track scroll progress for scroll-triggered components
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      
      setScrollProgress(progress);
      
      // Trigger components based on scroll depth
      if (progress >= 25) setShowRapidProcess(true);
      if (progress >= 50) setShowQualityAssurance(true);
      if (progress >= 75) setShowEmergencyStories(true);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom hero content for time pressures
  const timePressuresHeroContent = {
    mainTitle: "Excellence Doesn't Need Extra Time",
    subtitle: "Quality photography even with rush timelines. We deliver our signature excellence when you need it most.",
    ctaText: "See Our Rapid Process",
    bubbles: [] // No bubbles needed for this focused page
  };

  // Custom contact content for urgent bookings
  const urgentContactContent = {
    sectionTitle: "Emergency Wedding Photography Consultation",
    subtitle: "Need photography with an impossible timeline? Let's make it happen. Same-day consultations available.",
    contactMethods: [],
    quickBookingTitle: "Urgent Booking Needed?",
    quickBookingDescription: "Get immediate response for last-minute wedding photography needs. We specialize in rush timelines.",
    whatsappButtonText: "WhatsApp Now - Urgent",
    callButtonText: "Call Immediately",
    userLocation: "Gujranwala",
    referralSource: "time_pressures_urgent",
    culturalContext: "Pakistani Rush Timeline"
  };

  const handleEmergencyConsultation = () => {
    toast({
      title: "Emergency consultation activated! ⚡",
      description: "Alveena will respond within 2 hours. We specialize in making impossible timelines work!",
      duration: 5000,
    });
  };

  const handleTimelineCalculator = () => {
    toast({
      title: "Timeline calculator ready! 📅",
      description: "Let's map out exactly how we can deliver excellence within your deadline.",
      duration: 5000,
    });
  };

  return (
    <div className="min-h-screen pt-20">
      
      <SEO
        title="Last-Minute Wedding Photographer Pakistan"
        description="Short-notice and same-week wedding photography availability across Lahore, Islamabad and Rawalpindi. Confirmed within 24 hours."
        canonical="/time-pressures"
      />
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      
      {/* Hero Section for Time Pressures */}
      <ImprovedHero content={timePressuresHeroContent} />
      
      {/* Time Pressure Understanding Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              We Understand Your Time Pressure
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 font-playfair italic leading-relaxed">
              Pakistani weddings often have compressed timelines. Family decisions, venue changes, 
              last-minute arrangements - we've seen it all. Time pressure doesn't scare us; it focuses us.
            </p>
          </div>
          
          {/* Countdown-style visual */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6">
              <Clock className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-playfair text-yellow-400 mb-2">24 Hours</h3>
              <p className="text-gray-300 text-sm">Fastest booking to shoot time we've delivered</p>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6">
              <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-playfair text-yellow-400 mb-2">2 Hours</h3>
              <p className="text-gray-300 text-sm">Average response time for urgent consultations</p>
            </div>
            <div className="bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6">
              <CheckCircle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-playfair text-yellow-400 mb-2">100%</h3>
              <p className="text-gray-300 text-sm">Success rate with rush timeline deliveries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Triggered Rapid Process Section (25% scroll) */}
      {showRapidProcess && (
        <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden animate-fade-in">
          <div className="absolute top-20 right-20 w-32 h-32 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
          
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-ballet gold-text-gradient mb-6">
                Our Streamlined Rapid Process
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
                Here's exactly how we maintain excellence while moving fast
              </p>
            </div>

            {/* Interactive Timeline Process */}
            <div className="space-y-8">
              <div className="flex items-center space-x-6 bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-xl">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Immediate Response (0-2 hours)</h3>
                  <p className="text-gray-300">WhatsApp or call received → Immediate acknowledgment → Quick needs assessment</p>
                </div>
                <div className="text-yellow-400 font-bold">⚡ FAST</div>
              </div>

              <div className="flex items-center space-x-6 bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-xl">2</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Rapid Planning (2-6 hours)</h3>
                  <p className="text-gray-300">Cultural requirements understood → Timeline mapped → Team coordinated → Equipment prepared</p>
                </div>
                <div className="text-yellow-400 font-bold">🎯 FOCUSED</div>
              </div>

              <div className="flex items-center space-x-6 bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6">
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-xl">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-2">Efficient Execution (Event Day)</h3>
                  <p className="text-gray-300">Streamlined setup → Cultural moments prioritized → Key shots secured → Excellence delivered</p>
                </div>
                <div className="text-yellow-400 font-bold">✨ EXCELLENCE</div>
              </div>

              {/* Timeline Calculator Button */}
              <div className="text-center pt-8">
                <Button 
                  onClick={handleTimelineCalculator}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  Calculate My Timeline
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Scroll-Triggered Quality Under Pressure Section (50% scroll) */}
      {showQualityAssurance && (
        <section className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900 animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
                Why Time Pressure Enhances Our Focus
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
                Pressure doesn't compromise our quality - it sharpens our expertise and cultural understanding
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Quality Metrics */}
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6">
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Quality Metrics Under Pressure</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Cultural Moment Capture</span>
                      <span className="text-yellow-400 font-bold">100%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Family Satisfaction</span>
                      <span className="text-yellow-400 font-bold">100%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">On-Time Delivery</span>
                      <span className="text-yellow-400 font-bold">100%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Artistic Excellence</span>
                      <span className="text-yellow-400 font-bold">Maintained</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-black/60 via-gray-900/60 to-black/60 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6">
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Why Pressure Works For Us</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Years of Pakistani wedding experience = instant cultural understanding</li>
                    <li>• Streamlined equipment setup for maximum efficiency</li>
                    <li>• Priority focus on must-have cultural moments</li>
                    <li>• Team coordination perfected through practice</li>
                    <li>• Pressure eliminates hesitation, enhances decisiveness</li>
                  </ul>
                </div>
              </div>

              {/* Rush timeline success image */}
              <div className="relative">
                <div className="relative rounded-lg overflow-hidden shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&h=700&fit=crop&crop=faces"
                    alt="Beautiful Pakistani wedding captured under time pressure"
                    className="w-full h-96 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                
                {/* Floating success story card */}
                <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-lg p-6 max-w-sm shadow-2xl">
                  <p className="text-yellow-400 font-playfair italic text-sm mb-2">
                    "They had 48 hours notice and delivered photos that looked like we planned for months. 
                    Incredible professionalism under pressure!"
                  </p>
                  <p className="text-gray-400 text-xs">- Dr. Ahmed, Emergency Booking</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Scroll-Triggered Emergency Success Stories (75% scroll) */}
      {showEmergencyStories && (
        <section className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black animate-fade-in">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
                Real Families, Impossible Timelines, Perfect Results
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            </div>

            {/* Emergency Success Stories Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <Clock className="w-8 h-8 text-yellow-400 mr-3" />
                  <span className="text-yellow-400 font-playfair text-lg">24-Hour Notice</span>
                </div>
                <h3 className="text-2xl font-playfair text-white mb-4">The Venue Change Crisis</h3>
                <p className="text-gray-300 mb-4">
                  "Original venue cancelled 24 hours before the wedding. New venue, new timeline, 
                  complete chaos. Alveena's team adapted instantly, scouted the new location, 
                  and delivered photos that were even more beautiful than we imagined."
                </p>
                <p className="text-yellow-400 text-sm">- Fatima & Hassan, Gujranwala</p>
              </div>

              <div className="bg-gradient-to-br from-black via-gray-900 to-black border border-yellow-400/30 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <Zap className="w-8 h-8 text-yellow-400 mr-3" />
                  <span className="text-yellow-400 font-playfair text-lg">Same-Day Booking</span>
                </div>
                <h3 className="text-2xl font-playfair text-white mb-4">The Family Emergency</h3>
                <p className="text-gray-300 mb-4">
                  "My father's health meant we had to move the wedding up by 3 weeks. 
                  Called Alveena the morning of the ceremony. She arrived within 2 hours, 
                  fully prepared, and captured every precious moment perfectly."
                </p>
                <p className="text-yellow-400 text-sm">- Dr. Ayesha, Medical Professional</p>
              </div>
            </div>

            {/* Emergency Consultation CTA */}
            <div className="text-center bg-gradient-to-r from-yellow-400/10 via-yellow-500/10 to-yellow-400/10 border border-yellow-400/30 rounded-xl p-8">
              <h3 className="text-3xl font-playfair gold-text-gradient mb-4">
                Facing an Impossible Timeline?
              </h3>
              <p className="text-xl text-gray-300 mb-6">
                Don't panic. We specialize in making the impossible happen. 
                Same-day consultations available.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={handleEmergencyConsultation}
                  size="lg"
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Emergency Consultation
                </Button>
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-4 text-lg font-semibold transition-all duration-300"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Immediately
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Community Testimonials - Rush timeline focused */}
      <div className="py-12">
        <Suspense fallback={<ComponentSkeleton />}>
          <CommunityTestimonials />
        </Suspense>
      </div>

      {/* Emergency Contact Section */}
      <Suspense fallback={<ComponentSkeleton />}>
        <ContactSection content={urgentContactContent} />
      </Suspense>
    </div>
  );
};

export default TimePressures;
