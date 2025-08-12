import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Gift, Star, Camera, ArrowRight } from 'lucide-react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import PackageBuilder from '../components/PackageBuilder';
import EnhancedContactSection from '../components/EnhancedContactSection';
import CommunityTestimonials from '../components/CommunityTestimonials';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

const FamilyReturn: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<PackageSelection | undefined>();
  const [showReferralCode, setShowReferralCode] = useState(false);
  const [showPackageBuilder, setShowPackageBuilder] = useState(false);
  const { toast } = useToast();

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
    
    // Smooth scroll to contact section
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }, 500);
  };

  const handleGetReferralCode = () => {
    setShowReferralCode(true);
    toast({
      title: "Thank you for your loyalty! 🎉",
      description: "Your unique referral code has been sent to your registered email.",
    });
  };

  const handleContactSubmit = (formData: any) => {
    console.log('Family return contact form submitted:', formData);
    console.log('Selected package:', selectedPackage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ScrollAwareNavbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-8 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
        <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
        
        <div className="max-w-6xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Welcome Back Badge */}
            <Badge className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 text-yellow-400 border-yellow-500/30 mb-6 px-4 py-2 text-lg">
              <Heart className="h-4 w-4 mr-2" />
              Welcome Back, Family!
            </Badge>

            <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6">
              Welcome Back, Family!
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-playfair italic max-w-4xl mx-auto mb-8">
              Share the moments that matter with your extended family and earn a special reward.
            </p>

            {/* Family celebration images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Large family portrait celebration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1606836576983-8b458e75221d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Multi-generational family gathering"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Happy extended family celebration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setShowPackageBuilder(true)}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
              >
                <Camera className="mr-2 h-5 w-5" />
                Build My Package
              </Button>
              
              <Button
                onClick={() => document.getElementById('loyalty-reward')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                variant="outline"
                className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 text-lg font-semibold"
              >
                <Gift className="mr-2 h-5 w-5" />
                View Loyalty Rewards
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Package Builder Section */}
      {showPackageBuilder && (
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <PackageBuilder
              audience="family-return"
              onPackageSelect={handlePackageSelect}
            />
          </div>
        </section>
      )}

      {/* Loyalty Reward Section */}
      <section id="loyalty-reward" className="py-20 px-8 bg-gradient-to-r from-yellow-500/5 to-yellow-600/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              Your Loyalty Reward
            </h2>
            
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30 mb-8">
              <CardHeader>
                <CardTitle className="text-white flex items-center justify-center gap-2 text-2xl">
                  <Star className="h-6 w-6 text-yellow-400" />
                  Exclusive Family Referral Program
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-xl text-gray-300 font-playfair italic">
                  "Refer a family member and you both receive a complimentary print package."
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-700/50 p-6 rounded-lg">
                    <Users className="h-8 w-8 text-yellow-400 mb-3 mx-auto" />
                    <h3 className="text-white font-semibold mb-2">For You</h3>
                    <p className="text-gray-300 text-sm">
                      Receive a premium print package worth ₨15,000 when your referral books with us.
                    </p>
                  </div>
                  
                  <div className="bg-gray-700/50 p-6 rounded-lg">
                    <Gift className="h-8 w-8 text-yellow-400 mb-3 mx-auto" />
                    <h3 className="text-white font-semibold mb-2">For Them</h3>
                    <p className="text-gray-300 text-sm">
                      Your family member gets 15% off their first booking plus a welcome gift.
                    </p>
                  </div>
                </div>

                <Button
                  onClick={handleGetReferralCode}
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 text-lg font-semibold"
                >
                  <Gift className="mr-2 h-5 w-5" />
                  Get My Referral Code
                </Button>

                {showReferralCode && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg p-4"
                  >
                    <p className="text-yellow-400 font-semibold mb-2">Your Referral Code:</p>
                    <div className="text-2xl font-mono text-white bg-gray-800 px-4 py-2 rounded inline-block">
                      FAMILY2024
                    </div>
                    <p className="text-gray-300 text-sm mt-2">
                      Share this code with your family members for instant benefits!
                    </p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20">
        <CommunityTestimonials />
      </section>

      {/* Enhanced Contact Section */}
      <EnhancedContactSection
        audience="family-return"
        packageSelection={selectedPackage}
        onSubmit={handleContactSubmit}
      />

      {/* Call to Action Footer */}
      <section className="py-16 px-8 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-playfair text-white mb-4">
              Ready to Expand Your Family Album?
            </h3>
            <p className="text-gray-300 mb-6">
              Let's capture your extended family's next beautiful chapter together.
            </p>
            <Button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
            >
              <ArrowRight className="mr-2 h-5 w-5" />
              Book Extended Family Session
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FamilyReturn;

