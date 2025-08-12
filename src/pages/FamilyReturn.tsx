import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, ArrowRight, Star, CheckCircle, MessageCircle } from 'lucide-react';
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

  const handleContactSubmit = (formData: any) => {
    console.log('Alveena referral contact form submitted:', formData);
    console.log('Selected package:', selectedPackage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ScrollAwareNavbar />
      
      {/* Personal Hero Section */}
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
            {/* Personal Message Badge */}
            <Badge className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 text-yellow-400 border-yellow-500/30 mb-6 px-4 py-2 text-lg">
              <Heart className="h-4 w-4 mr-2" />
              Hi, it's Alveena!
            </Badge>

            <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6">
              Just Like My Own Wedding
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-playfair italic max-w-4xl mx-auto mb-8">
              I trusted Alveena's Photography with my most precious days. Now I want to share that same magic with you.
            </p>

            {/* Alveena's wedding photos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Alveena's Mehndi celebration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">My Mehndi Day</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Alveena's Nikah ceremony"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">My Nikah Ceremony</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Alveena's Walima reception"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">My Walima Reception</p>
                </div>
              </motion.div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => document.getElementById('my-story')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
              >
                <Heart className="mr-2 h-5 w-5" />
                See My Wedding Story
              </Button>
              
              <Button
                onClick={() => setShowPackageBuilder(true)}
                size="lg"
                variant="outline"
                className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 text-lg font-semibold"
              >
                <Camera className="mr-2 h-5 w-5" />
                Plan Your Celebration
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Alveena's Wedding Story Section */}
      <section id="my-story" className="py-20 px-8 bg-gradient-to-r from-yellow-500/5 to-yellow-600/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
                My Wedding Experience
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-playfair italic">
                As both the photographer AND the bride, I experienced our service firsthand
              </p>
            </div>
            
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30 mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <img
                      src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                      alt="Behind the scenes of Alveena's wedding"
                      className="rounded-lg shadow-lg w-full h-64 object-cover"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-playfair text-yellow-400 mb-4">
                      "I Know Exactly What You'll Experience"
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                        <p className="text-gray-300">
                          <strong>The Planning:</strong> Every detail coordinated with care, from timeline to family dynamics
                        </p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                        <p className="text-gray-300">
                          <strong>The Day Of:</strong> Seamless coverage that captured every precious moment without being intrusive
                        </p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-yellow-400 mt-1 flex-shrink-0" />
                        <p className="text-gray-300">
                          <strong>The Results:</strong> Photos that tell our story beautifully - exactly what I hoped for as a bride
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30 rounded-lg">
                  <p className="text-lg text-gray-300 font-playfair italic text-center">
                    "When I planned my own multiday celebration, I knew exactly what I wanted. Now I can personally guarantee 
                    you'll receive the same level of care, attention, and artistry that made my wedding photos absolutely perfect."
                  </p>
                  <p className="text-yellow-400 text-center mt-4 font-semibold">- Alveena</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Alveena's Wedding Gallery Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
                My Wedding Journey
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
              <p className="text-xl text-gray-300 font-playfair italic">
                Every moment captured with the same love and care I want for you
              </p>
            </div>
            
            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Image 1 - Getting Ready */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Alveena getting ready on her wedding morning"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "The morning I became a bride..."
                  </p>
                  <p className="text-gray-300 text-sm">
                    Every detail captured with patience and care
                  </p>
                </div>
              </motion.div>

              {/* Image 2 - Family Joy */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1606836576983-8b458e75221d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Alveena's family celebrating together"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "My family's joy was everything"
                  </p>
                  <p className="text-gray-300 text-sm">
                    Candid moments of pure happiness
                  </p>
                </div>
              </motion.div>

              {/* Image 3 - Detail Shot */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Beautiful wedding jewelry and details"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "Every detail captured perfectly"
                  </p>
                  <p className="text-gray-300 text-sm">
                    The artistry in every small moment
                  </p>
                </div>
              </motion.div>

              {/* Image 4 - Behind the Scenes */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Behind the scenes of Alveena's wedding photography"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "The photographer who understood my vision"
                  </p>
                  <p className="text-gray-300 text-sm">
                    Professional expertise with personal touch
                  </p>
                </div>
              </motion.div>

              {/* Image 5 - Emotional Moment */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Emotional moment during Alveena's Nikah ceremony"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "Moments I'll treasure forever"
                  </p>
                  <p className="text-gray-300 text-sm">
                    The emotions that make it all worthwhile
                  </p>
                </div>
              </motion.div>

              {/* Image 6 - Couple Portrait */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
              >
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                  alt="Beautiful couple portrait from Alveena's Walima"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-playfair italic text-lg mb-2">
                    "This is the magic I want for you"
                  </p>
                  <p className="text-gray-300 text-sm">
                    Timeless portraits that tell your story
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <p className="text-xl text-gray-300 font-playfair italic mb-6">
                "If this is how beautiful my own wedding photos turned out, imagine what we can create for yours."
              </p>
              <Button
                onClick={() => setShowPackageBuilder(true)}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
              >
                <Camera className="mr-2 h-5 w-5" />
                Start Planning Your Celebration
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Package Builder Section */}
      {showPackageBuilder && (
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-playfair text-white mb-4">
                Choose Your Celebration Package
              </h3>
              <p className="text-gray-300 font-playfair italic">
                Based on what I learned from my own wedding, here's what I recommend for you
              </p>
            </div>
            <PackageBuilder
              audience="alveena-referral"
              onPackageSelect={handlePackageSelect}
            />
          </div>
        </section>
      )}

      {/* Friends & Family Benefits Section */}
      <section className="py-20 px-8 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
              Friends & Family Benefits
            </h2>
            
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30">
                <CardContent className="p-6 text-center">
                  <Star className="h-8 w-8 text-yellow-400 mb-4 mx-auto" />
                  <h3 className="text-white font-semibold mb-2">Personal Guarantee</h3>
                  <p className="text-gray-300 text-sm">
                    I'll personally oversee your celebration just like I did my own
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-yellow-400 mb-4 mx-auto" />
                  <h3 className="text-white font-semibold mb-2">Friends & Family Pricing</h3>
                  <p className="text-gray-300 text-sm">
                    Special rates because you're part of my inner circle
                  </p>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-8 w-8 text-yellow-400 mb-4 mx-auto" />
                  <h3 className="text-white font-semibold mb-2">Direct Access</h3>
                  <p className="text-gray-300 text-sm">
                    Text me directly - no need for formal consultations
                  </p>
                </CardContent>
              </Card>
            </div>
            
            <p className="text-xl text-gray-300 font-playfair italic mb-8">
              "You're not just a client - you're family. Let me give you the same beautiful experience I had."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Community Testimonials */}
      <section className="py-20">
        <CommunityTestimonials />
      </section>

      {/* Enhanced Contact Section */}
      <EnhancedContactSection
        audience="alveena-referral"
        packageSelection={selectedPackage}
        onSubmit={handleContactSubmit}
      />

      {/* Personal Invitation Footer */}
      <section className="py-16 px-8 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-playfair text-white mb-4">
              Let's Chat About Your Celebration
            </h3>
            <p className="text-gray-300 mb-6">
              Friend to friend - I'm here to make your wedding as beautiful as mine was.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Schedule Our Chat
              </Button>
              <Button
                onClick={() => window.open('https://wa.me/923001234567?text=Hi Alveena! I saw your wedding photos and would love to chat about my celebration.', '_blank')}
                size="lg"
                variant="outline"
                className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 text-lg font-semibold"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Text Me Directly
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FamilyReturn;
