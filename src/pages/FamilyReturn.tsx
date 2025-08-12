import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, ArrowRight, Star, CheckCircle, MessageCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import PackageBuilder from '../components/PackageBuilder';
import EnhancedContactSection from '../components/EnhancedContactSection';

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
  const [selectedStory, setSelectedStory] = useState<{title: string, content: string, image: string} | null>(null);
  const { toast } = useToast();

  const handlePackageSelect = (packageData: PackageSelection) => {
    setSelectedPackage(packageData);
    setShowPackageBuilder(false);
    
    // Show contact modal instead of scrolling
    toast({
      title: "Package Selected! 📸",
      description: `${packageData.tier} package for ${packageData.eventType}. Let's get your contact details to proceed.`,
    });
  };

  const handleContactSubmit = (formData: any) => {
    // Only proceed if we have actual contact information
    if (!formData.name || (!formData.phone && !formData.email)) {
      toast({
        title: "Missing Information",
        description: "Please provide your name and either phone or email to proceed.",
        variant: "destructive"
      });
      return;
    }

    console.log('Alveena referral contact form submitted:', formData);
    console.log('Selected package:', selectedPackage);
    
    // Now we can show success since we have real contact info
    toast({
      title: "Thank you for your trust! 💕",
      description: `I'll personally reach out within 24 hours to discuss your ${selectedPackage?.tier} package for ${selectedPackage?.eventType}.`,
    });
  };

  const navigateStory = (direction: 'prev' | 'next') => {
    if (!selectedStory) return;
    
    const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : weddingStories.length - 1;
    } else {
      newIndex = currentIndex < weddingStories.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedStory(weddingStories[newIndex]);
  };

  const weddingStories = [
    {
      title: "The morning I became a bride...",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "That morning was pure magic. As I sat in my bridal suite, surrounded by my closest friends and family, I felt this incredible mix of excitement and serenity. The soft morning light streaming through the windows, the gentle laughter of my bridesmaids, the careful attention to every detail - it was everything I had dreamed of. I remember thinking, 'This is exactly how every bride should feel on her wedding morning.' That's when I knew I wanted to create this same feeling of peace and joy for every bride I photograph."
    },
    {
      title: "My family's joy was everything",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "Seeing my family's faces light up during the celebration was the most precious gift. My grandmother's tears of joy, my father's proud smile, my mother's emotional embrace - these weren't just moments, they were treasures. The photographer captured every single one of these fleeting expressions, and now I have them forever. This is why I focus so much on family dynamics in my work. I know how much these genuine moments of love and connection mean, because I lived it myself."
    },
    {
      title: "Every detail captured perfectly",
      image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "From the intricate henna designs on my hands to the delicate embroidery on my lehenga, every detail told a story. The photographer understood that these weren't just decorative elements - they were symbols of tradition, love, and family heritage. The way the light caught the gold threads, the careful composition that showed both the artistry and the emotion - it was masterful. Now I bring that same attention to detail to every wedding I photograph, because I know how much these elements mean to families."
    },
    {
      title: "The photographer who understood my vision",
      image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "Working with a photographer who truly understood our cultural traditions and family dynamics made all the difference. They knew when to step back and let moments unfold naturally, and when to gently guide us for the perfect shot. They respected our customs while bringing their artistic vision to life. This experience taught me that great wedding photography isn't just about technical skill - it's about cultural sensitivity, emotional intelligence, and genuine care for the families you're serving."
    },
    {
      title: "Moments I'll treasure forever",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "There's this one photo from our ceremony - a candid moment where my husband and I are looking at each other, completely lost in the moment, while our families watch with such love and joy. It wasn't posed, it wasn't planned, but it captured the essence of our entire celebration. Every time I look at it, I'm transported back to that exact feeling. This is what I strive to create for every couple - those authentic, emotional moments that become treasured memories for generations."
    },
    {
      title: "This is the magic I want for you",
      image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      content: "Looking back at our wedding photos, I see more than just beautiful images - I see the story of our love, our families coming together, our traditions being honored, and our future beginning. The photographer didn't just document our wedding; they created a visual legacy that we'll pass down to our children and grandchildren. This is the magic I want to create for you. When you look at your wedding photos years from now, I want you to feel that same overwhelming sense of love, joy, and gratitude that I feel when I look at mine."
    }
  ];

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
              {weddingStories.map((story, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group overflow-hidden rounded-lg aspect-[4/5] cursor-pointer"
                  onClick={() => setSelectedStory(story)}
                >
                  <img
                    src={story.image}
                    alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-white font-playfair italic text-lg mb-2">
                      "{story.title}"
                    </p>
                    <p className="text-gray-300 text-sm">
                      Click to read my story
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <p className="text-xl text-gray-300 font-playfair italic mb-6">
                "If this is how beautiful my own wedding photos turned out, imagine what we can create for yours."
              </p>
              {!showPackageBuilder && !selectedPackage && (
                <Button
                  onClick={() => setShowPackageBuilder(true)}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-8 py-4 text-lg font-semibold"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Start Planning Your Celebration
                </Button>
              )}
              {!showPackageBuilder && selectedPackage && (
                <Button
                  onClick={() => setShowPackageBuilder(true)}
                  size="lg"
                  variant="outline"
                  className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 text-lg font-semibold"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Browse Packages Again
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Package Builder Section */}
      {showPackageBuilder && (
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            {/* Progress Indicator */}
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                    ✓
                  </div>
                  <span className="ml-2 text-yellow-400 font-medium">Stories</span>
                </div>
                <div className="w-12 h-0.5 bg-yellow-400"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                    2
                  </div>
                  <span className="ml-2 text-yellow-400 font-medium">Package</span>
                </div>
                <div className="w-12 h-0.5 bg-gray-600"></div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-gray-400 font-semibold text-sm">
                    3
                  </div>
                  <span className="ml-2 text-gray-400 font-medium">Contact</span>
                </div>
              </div>
            </div>
            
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

      {/* Enhanced Contact Section - Only show after package selection */}
      {selectedPackage && (
        <section className="py-16 px-8 bg-gradient-to-br from-gray-900 to-black">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              {/* Progress Indicator */}
              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                      ✓
                    </div>
                    <span className="ml-2 text-yellow-400 font-medium">Stories</span>
                  </div>
                  <div className="w-12 h-0.5 bg-yellow-400"></div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                      ✓
                    </div>
                    <span className="ml-2 text-yellow-400 font-medium">Package</span>
                  </div>
                  <div className="w-12 h-0.5 bg-yellow-400"></div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-semibold text-sm">
                      3
                    </div>
                    <span className="ml-2 text-yellow-400 font-medium">Contact</span>
                  </div>
                </div>
              </div>
              <Badge className="bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 text-yellow-400 border-yellow-500/30 mb-4 px-4 py-2">
                <CheckCircle className="h-4 w-4 mr-2" />
                {selectedPackage.tier} Package Selected
              </Badge>
              <h3 className="text-3xl font-ballet gold-text-gradient mb-4">
                Let's Make This Official! 
              </h3>
              <p className="text-gray-300 font-playfair italic">
                I'm excited to capture your {selectedPackage.eventType}. Just need your details to get started.
              </p>
            </motion.div>
          </div>
          
          <EnhancedContactSection
            audience="alveena-referral"
            packageSelection={selectedPackage}
            onSubmit={handleContactSubmit}
          />
        </section>
      )}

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

      {/* Story Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedStory(null)}
              className="absolute top-4 right-4 text-white hover:text-yellow-400 z-10"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Navigation Arrows */}
            <button
              onClick={() => navigateStory('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-yellow-400 z-10 bg-black/50 rounded-full p-2"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            
            <button
              onClick={() => navigateStory('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-yellow-400 z-10 bg-black/50 rounded-full p-2"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div>
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.title}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                  />
                </div>
                <div>
                  <h3 className="text-2xl md:text-3xl font-ballet gold-text-gradient mb-6">
                    {selectedStory.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed font-playfair text-lg">
                    {selectedStory.content}
                  </p>
                  
                  {/* Story Progress Indicator */}
                  <div className="mt-6 flex items-center space-x-2">
                    {weddingStories.map((_, index) => {
                      const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                      return (
                        <div
                          key={index}
                          className={`h-2 w-2 rounded-full ${
                            index === currentIndex ? 'bg-yellow-400' : 'bg-gray-600'
                          }`}
                        />
                      );
                    })}
                    <span className="text-gray-400 text-sm ml-2">
                      {weddingStories.findIndex(story => story.title === selectedStory.title) + 1} of {weddingStories.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FamilyReturn;
