import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, ArrowRight, Star, CheckCircle, MessageCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollAwareNavbar from '../components/ScrollAwareNavbar';
import PackageBuilder from '../components/PackageBuilder';
import EnhancedContactSection from '../components/EnhancedContactSection';
import FilmReel, { ReelImageItem } from '../components/FilmReel';
import FloatingContactButton from '@/components/FloatingContactButton';
import MobileContactBar from '@/components/MobileContactBar';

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
  const [selectedStory, setSelectedStory] = useState<{title: string; content: string; image: string; alt: string} | null>(null);
  const [selectedCollage, setSelectedCollage] = useState<{title: string; image: string; alt: string; content?: string} | null>(null);
  const { toast } = useToast();

  // SEO: Title, meta description, canonical
  useEffect(() => {
    document.title = "Alveena's Nikah Story Gallery | Family Return";
    const description = "Authentic Nikah photos and personal stories by Alveena — Pakistani wedding traditions captured with heart.";
    let meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute('content', description);
    } else {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      meta.setAttribute('content', description);
      document.head.appendChild(meta);
    }
    const href = `${window.location.origin}/family-return`;
    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      canonical.href = href;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);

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
  
  const navigateCollage = (direction: 'prev' | 'next') => {
    if (!selectedCollage) return;
    
    const currentIndex = weddingCollages.findIndex(collage => collage.title === selectedCollage.title);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : weddingCollages.length - 1;
    } else {
      newIndex = currentIndex < weddingCollages.length - 1 ? currentIndex + 1 : 0;
    }
    
    setSelectedCollage(weddingCollages[newIndex]);
  };
  
  // Handle keyboard navigation for modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedStory) {
        if (e.key === 'ArrowLeft') navigateStory('prev');
        else if (e.key === 'ArrowRight') navigateStory('next');
        else if (e.key === 'Escape') setSelectedStory(null);
      } else if (selectedCollage) {
        if (e.key === 'ArrowLeft') navigateCollage('prev');
        else if (e.key === 'ArrowRight') navigateCollage('next');
        else if (e.key === 'Escape') setSelectedCollage(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStory, selectedCollage]);

  // Wedding story images with full context
  const weddingStories = [
    {
      title: "Chandelier light, quiet prayer",
      image: "/lovable-uploads/1120b572-8095-4055-90ae-7b16ccbaab69.png",
      alt: "Bride in ivory and gold under crystal chandelier during Nikah day portrait",
      content: "Under the chandelier’s warm glow, I paused to breathe and center my heart for the Nikah. I kept the light soft and respectful—this is how I guide bridal portraits: composed, luminous, and true to our tradition."
    },
    {
      title: "Heritage room, timeless pose",
      image: "/lovable-uploads/6fbe2a12-38fd-4aa1-a350-1b177f1128e2.png",
      alt: "Bride seated in vintage room with chandeliers, gramophone and carved furniture, ivory‑gold lehnga",
      content: "This set felt like stepping into family history. I chose a calm, regal pose so the embroidery, heirloom jewelry, and textures could tell their story without a single word."
    },
    {
      title: "Signing the Nikah Nama",
      image: "/lovable-uploads/464ab3a0-6c28-423c-9773-8b56f56c1688.png",
      alt: "Bride signing Nikah Nama surrounded by family witnesses",
      content: "The most sacred lines are sometimes written on paper. I work quietly here—respecting space, framing the witnesses, and preserving the tenderness of a life‑defining moment."
    },
    {
      title: "His turn to sign",
      image: "/lovable-uploads/8323d76c-5fc0-4470-9e58-60f0e38d3d2c.png",
      alt: "Groom signing Nikah documents with family present",
      content: "Two signatures, one promise. I waited for the small smile and steady hands—details that say more than any pose ever could."
    },
    {
      title: "Under the phoolon ki chadar",
      image: "/lovable-uploads/00b5b710-897e-4a17-9e54-1c3f38c1b6ea.png",
      alt: "Couple beneath floral canopy after Nikah, hands clasped with family nearby",
      content: "Right after the Nikah, our family gathered with a phoolon ki chadar. I watch for the gentle handholds and shy smiles—moments that feel like home."
    },
    {
      title: "Calm after the vows",
      image: "/lovable-uploads/0a1dfd8a-67d2-4a1a-b363-4d5a8e57af6d.png",
      alt: "Formal couple portrait at green‑and‑gold venue with chandeliers",
      content: "When the hall quieted, we took a simple, elegant portrait. I let the warm lights breathe so skin tones stay soft and the jewelry glows, just like we remember it."
    },
    {
      title: "Classic post‑Nikah portrait",
      image: "/lovable-uploads/67cc87f6-958a-4f84-a5da-5918c5651ecd.png",
      alt: "Seated groom and standing bride, classic post‑Nikah pose",
      content: "This is our timeless frame—seated groom, standing bride, hands resting with ease. I guide gently, keeping posture graceful while the connection stays natural."
    },
    {
      title: "Groom’s quiet confidence",
      image: "/lovable-uploads/c4b482b0-893c-4fae-a938-271d845339ff.png",
      alt: "Groom solo portrait seated on pink chair at reception venue",
      content: "A calm, confident portrait finishes the story. Clean lines, warm light, and a relaxed pose—because grooms deserve editorial moments too."
    }
  ];
  
  // Wedding album collage images with detailed descriptions from analysis documents
  const weddingCollages = [
    {
      title: "Bride's Quiet Reverie",
      image: "/lovable-uploads/35efef7e-ce55-45a5-9c8d-396f5358e171.png",
      alt: "Bride in taupe/silver outfit with artistic close-ups of ring, mehndi, and emotional moments",
      content: "This collage captures the quiet moments before our ceremony. The taupe and silver outfit was chosen to reflect both tradition and modernity. The close-up of my mehndi shows the intricate patterns that symbolized our families coming together, while the ring shot represents our eternal commitment. I love how the photographer captured genuine emotions rather than posed moments."
    },
    {
      title: "Traditional Baraat Entrance",
      image: "/lovable-uploads/480dcb34-4771-4507-bb69-a2b9767745cc.png",
      alt: "Baraat entry with couple in formal poses, bride in stunning red with dynamic twirl shots",
      content: "The Baraat was one of the most joyful moments of our celebration. My husband arrived with his family dancing to the dhol beats, a tradition that dates back centuries. The red in my outfit symbolizes prosperity and fertility in our culture. The twirl shots were spontaneous—I was overwhelmed with happiness and the photographer captured that perfect moment of uninhibited joy."
    },
    {
      title: "Night of Celebration",
      image: "/lovable-uploads/751de498-a06f-411c-abfd-6bf45d3607a7.png",
      alt: "Night outdoor shoot with bride in orange lehenga and groom's solo portraits at illuminated venue",
      content: "We stepped outside during the reception for these nighttime portraits. The orange lehenga was my favorite outfit—vibrant yet elegant. The venue's lighting created this magical atmosphere that reflected our mood that night. My husband's solo portraits show his quiet strength that has always been my anchor. The photographer suggested this contrast of vibrant colors against the night sky."
    },
    {
      title: "Mehndi Night Magic",
      image: "/lovable-uploads/7f94f308-0cae-4c12-8ee3-caa1e239f796.png",
      alt: "Nighttime outdoor Mehndi celebration with couple in matching orange outfits and playful poses",
      content: "Our Mehndi night was filled with laughter and music. We chose matching orange outfits to symbolize our unity. The playful poses came naturally as we were surrounded by our closest friends and family. The mehndi artist had hidden my husband's name in the intricate patterns on my hands—a tradition where he had to find it on our wedding night. These candid moments captured our genuine connection."
    },
    {
      title: "Walima Elegance",
      image: "/lovable-uploads/831c6006-f4df-47cc-a6ad-ce4822fe4c3e.png",
      alt: "Bride in shimmering neutral gown and groom in Western suit with floral arches and intimate moments",
      content: "For our Walima, we blended traditional and Western elements. My shimmering neutral gown complemented his classic suit, representing our respect for both cultures. The floral arches were designed with jasmine and roses—flowers that hold special meaning in our relationship. The intimate moments captured here were unplanned; we were simply lost in conversation about our future together."
    },
    {
      title: "Crimson Vows",
      image: "/lovable-uploads/a79e5d2b-89af-43f7-b4c7-92279bca7fd4.png",
      alt: "Emotional Baraat and Rukhsati moments with bride in vivid red, ornate gold embroidery, and tearful farewells",
      content: "The Rukhsati was the most emotional part of our wedding. The vivid red and gold embroidery of my outfit represented the richness of our traditions. The tearful farewells were genuine—leaving my family home was bittersweet. My husband later told me he was fighting back tears himself during this moment. The photographer captured raw emotion rather than posed perfection."
    },
    {
      title: "Nikkah Promises",
      image: "/lovable-uploads/b4eeb7cd-0564-427e-a74b-c8931625ff7d.png",
      alt: "Richly decorated Nikkah shoot with bride in cream/gold, elaborate jewelry, and intimate couple portraits",
      content: "Our Nikkah ceremony was the spiritual heart of our wedding. The cream and gold palette symbolized purity and prosperity. My jewelry was passed down from my grandmother—connecting generations through our celebration. The intimate portraits afterward captured our first moments as husband and wife. We whispered promises to each other that weren't part of the official vows but meant everything to us."
    },
    {
      title: "Bride's New Journey",
      image: "/lovable-uploads/bc0f3efa-2236-48ab-a4cc-6954b6644a76.png",
      alt: "Daylight outdoor shoot with bride in red, candid emotions, henna-adorned hands and jewelry details",
      content: "This daylight shoot represented my transition to a new chapter. The red outfit symbolized the beginning of my journey as a wife. My henna-adorned hands told our love story through symbols and patterns. The candid emotions were real—a mix of excitement and contemplation about the future. The jewelry details included pieces from both our families, symbolizing the union of not just us but our entire families."
    },
    {
      title: "Circle of Devotion",
      image: "/lovable-uploads/ed03a55a-ad43-49c7-bc34-958f47a75848.png",
      alt: "Couple in coordinated pastel tones with floral ring arch, close embraces and romantic moments",
      content: "We ended our wedding photoshoot with this special session. The coordinated pastel tones represented the calm after the celebratory storm. The floral ring arch symbolized the full circle of our relationship—from first meeting to marriage. The close embraces captured our comfort with each other. These romantic moments weren't directed; the photographer simply asked us to forget the camera and just be together."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-20">
      
      <SEO
        title="Family Reunion & Return Sessions | Photo Studio"
        description="Multi-generational reunion shoots for families returning home. Coordinated wardrobe guidance, heritage venues, heirloom albums."
        canonical="/family-return"
      />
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
            <div className="badge-note mb-6">
              <Heart className="h-4 w-4 mr-2" aria-hidden="true" />
              A note from Alveena
            </div>

            <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6">
              Just Like My Own Wedding
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-cormorant italic max-w-4xl mx-auto mb-8">
              I trusted Alveena's Photography with my most precious days—and we treat every family's story with the same care and professionalism.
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
                  src="/lovable-uploads/1120b572-8095-4055-90ae-7b16ccbaab69.png"
                  alt="Bride in ivory and gold under chandelier, Nikah day portrait"
                  className="w-full h-full object-cover"
                  loading="lazy" decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-semibold">My Nikah Portrait</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="relative overflow-hidden rounded-lg aspect-[4/3]"
              >
                <img
                  src="/lovable-uploads/6fbe2a12-38fd-4aa1-a350-1b177f1128e2.png"
                  alt="Bride seated in vintage décor room with chandeliers and gramophone"
                  className="w-full h-full object-cover"
                  loading="lazy" decoding="async"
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
                  src="/lovable-uploads/0a1dfd8a-67d2-4a1a-b363-4d5a8e57af6d.png"
                  alt="Formal couple portrait at green‑and‑gold venue"
                  className="w-full h-full object-cover"
                  loading="lazy" decoding="async"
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
              <p className="text-xl text-gray-300 font-cormorant italic">
                I experienced this process both as a bride and as a professional—here’s what matters most.
              </p>
            </div>
            
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-500/30 mb-8">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div>
                    <img
                      src="/lovable-uploads/8323d76c-5fc0-4470-9e58-60f0e38d3d2c.png"
                      alt="Groom signing Nikah documents with witnesses present"
                      className="rounded-lg shadow-lg w-full h-64 object-cover"
                      loading="lazy" decoding="async"
                    />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-2xl font-cormorant text-yellow-400 mb-4">
                      What You Can Expect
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
                  <p className="text-lg text-gray-300 font-cormorant italic text-center">
                    When I planned my own multiday celebration, I learned how important steady coordination, cultural sensitivity, and calm guidance are. That’s the standard our team follows for every family.
                  </p>
                  <p className="text-yellow-400 text-center mt-4 font-semibold">— Alveena</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Alveena's Wedding Gallery Section */}
      <section id="wedding-gallery" className="py-20 px-8 bg-gradient-to-br from-gray-900 to-black">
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
              
              {/* Page navigation for better UX */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 mb-4">
                <a href="#nikah-stories" className="text-yellow-400 hover:text-yellow-300 transition-colors underline underline-offset-4">Nikah Stories</a>
                <span className="hidden sm:inline text-gray-500">•</span>
                <a href="#wedding-album" className="text-yellow-400 hover:text-yellow-300 transition-colors underline underline-offset-4">Wedding Album</a>
                <span className="hidden sm:inline text-gray-500">•</span>
                <a href="#referral-section" className="text-yellow-400 hover:text-yellow-300 transition-colors underline underline-offset-4">Family Referral</a>
              </div>
            </div>
            
            {/* Nikah Story Film Reel */}
            <div id="nikah-stories">
              <h3 className="text-2xl font-playfair text-yellow-400 mb-4">My Nikah Journey</h3>
              <p className="text-sm text-gray-300 mb-6 max-w-2xl mx-auto">
                Highlights from a Nikah ceremony—captured with respect for tradition and authentic emotion. Use the controls to navigate at your own pace.
              </p>
              <FilmReel
                title="My Nikah Journey"
                images={weddingStories.map((story, index) => ({
                  id: `story-${index}`,
                  src: story.image,
                  alt: story.alt,
                  title: story.title
                }))}
                speed={15}
                direction="left"
                onSelect={(index) => setSelectedStory(weddingStories[index])}
              />
            </div>
            
            {/* Wedding Album Film Reel with Romance Narrative */}
            <div className="mt-16" id="wedding-album">
              <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Our Love Story in Pictures</h3>
              <p className="text-sm text-gray-300 mb-6 max-w-2xl mx-auto">
                Each collage tells a chapter—from Mehndi to Nikah, Baraat to Rukhsati. The focus is always on honest emotion and family tradition.
              </p>
              
              <div className="bg-black/30 p-4 rounded-lg border border-yellow-400/20 mb-6">
                <div className="flex items-center mb-3">
                  <div className="h-8 w-8 rounded-full bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center mr-3">
                    <span className="text-yellow-400 font-ballet text-sm" aria-label="Alveena & Asif monogram">A&A</span>
                  </div>
                  <p className="text-white font-medium italic">
                    "Our photographer captured not just how we looked, but how we felt in each moment."
                  </p>
                </div>
                <p className="text-gray-300 text-sm">
                  Click on any collage to see the story behind it and how our photographer created these timeless memories.
                </p>
              </div>
              
              <FilmReel
                title="Our Wedding Album"
                images={weddingCollages.map((collage, index) => ({
                  id: `collage-${index}`,
                  src: collage.image,
                  alt: collage.alt,
                  title: collage.title
                }))}
                speed={10}
                direction="right"
                onSelect={(index) => setSelectedCollage(weddingCollages[index])}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-black/20 p-3 rounded-lg border border-yellow-400/10 text-center">
                  <p className="text-yellow-400 font-medium mb-1">9 Collages</p>
                  <p className="text-gray-400 text-sm">Telling our complete story</p>
                </div>
                <div className="bg-black/20 p-3 rounded-lg border border-yellow-400/10 text-center">
                  <p className="text-yellow-400 font-medium mb-1">5 Ceremonies</p>
                  <p className="text-gray-400 text-sm">From Mehndi to Walima</p>
                </div>
                <div className="bg-black/20 p-3 rounded-lg border border-yellow-400/10 text-center">
                  <p className="text-yellow-400 font-medium mb-1">Countless Emotions</p>
                  <p className="text-gray-400 text-sm">Joy, love, and new beginnings</p>
                </div>
              </div>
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
                  <h3 className="text-white font-semibold mb-2">Senior Oversight</h3>
                  <p className="text-gray-300 text-sm">
                    Alveena personally reviews timelines and key moments for every event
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
                  <h3 className="text-white font-semibold mb-2">Direct Coordination</h3>
                  <p className="text-gray-300 text-sm">
                    Priority response and a clear point of contact throughout planning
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
              <p className="text-gray-300 font-cormorant italic">
                We’re excited to capture your {selectedPackage.eventType}. Share your details to begin.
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

      {/* Family Referral Section - New section for returning clients */}
      <section id="referral-section" className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-black/40 border border-yellow-400/20 rounded-xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-ballet gold-text-gradient mb-4">
                Your Loyalty Reward
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1609220136736-443140cffec6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" 
                  alt="Multi-generational family gathering for a portrait session" 
                  className="rounded-lg shadow-lg w-full h-auto"
                />
              </div>
              
              <div className="md:w-1/2 text-center md:text-left">
                <h3 className="text-2xl font-playfair text-yellow-400 mb-4">Share the Joy with Your Family</h3>
                <p className="text-gray-300 mb-6">
                  As a returning client, thank you for your trust. Refer an extended family member and you’ll both receive a complimentary print package worth ₹15,000.
                </p>
                <p className="text-gray-300 mb-6">
                  You already know our process and results. Share that confidence with your family and help them create their own timeless album.
                </p>
                <Button
                  onClick={() => {
                    toast({
                      title: "Thank you for your loyalty!",
                      description: "Your unique referral code has been sent to your registered email.",
                      variant: "default",
                      duration: 5000,
                    });
                  }}
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-6 py-3 text-lg font-semibold"
                >
                  Get My Referral Code
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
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
              We’d be honored to plan your celebration with the same care we bring to every family.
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
                onClick={() => window.open('https://wa.me/923001234567?text=Salaam! We would like to discuss wedding photography options.', '_blank')}
                size="lg"
                variant="outline"
                className="border-yellow-500 text-yellow-400 hover:bg-yellow-500/10 px-8 py-4 text-lg font-semibold"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Chat on WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Modal with Enhanced Navigation */}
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
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Navigation Arrows with Preview */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateStory('prev')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Previous story"
              >
                <ChevronLeft className="h-6 w-6" />
                
                {/* Preview of previous image */}
                {(() => {
                  const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : weddingStories.length - 1;
                  const prevStory = weddingStories[prevIndex];
                  
                  return (
                    <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={prevStory.image} 
                        alt="Previous image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateStory('next')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Next story"
              >
                <ChevronRight className="h-6 w-6" />
                
                {/* Preview of next image */}
                {(() => {
                  const currentIndex = weddingStories.findIndex(story => story.title === selectedStory.title);
                  const nextIndex = currentIndex < weddingStories.length - 1 ? currentIndex + 1 : 0;
                  const nextStory = weddingStories[nextIndex];
                  
                  return (
                    <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={nextStory.image} 
                        alt="Next image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div>
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.alt}
                    className="w-full h-64 md:h-80 object-cover rounded-lg"
                    loading="lazy" decoding="async"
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
            
            {/* Keyboard navigation instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-xs">
              Use arrow keys to navigate • Esc to close
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Collage Modal with Enhanced Navigation and Detailed Content */}
      {selectedCollage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCollage(null)}
              className="absolute top-4 right-4 text-white hover:text-yellow-400 z-10"
              aria-label="Close modal"
            >
              <X className="h-6 w-6" />
            </button>
            
            {/* Navigation Arrows with Preview */}
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateCollage('prev')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Previous collage"
              >
                <ChevronLeft className="h-6 w-6" />
                
                {/* Preview of previous image */}
                {(() => {
                  const currentIndex = weddingCollages.findIndex(collage => collage.title === selectedCollage.title);
                  const prevIndex = currentIndex > 0 ? currentIndex - 1 : weddingCollages.length - 1;
                  const prevCollage = weddingCollages[prevIndex];
                  
                  return (
                    <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={prevCollage.image} 
                        alt="Previous image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center z-10">
              <button
                onClick={() => navigateCollage('next')}
                className="text-white hover:text-yellow-400 bg-black/50 rounded-full p-2 group relative"
                aria-label="Next collage"
              >
                <ChevronRight className="h-6 w-6" />
                
                {/* Preview of next image */}
                {(() => {
                  const currentIndex = weddingCollages.findIndex(collage => collage.title === selectedCollage.title);
                  const nextIndex = currentIndex < weddingCollages.length - 1 ? currentIndex + 1 : 0;
                  const nextCollage = weddingCollages[nextIndex];
                  
                  return (
                    <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <img 
                        src={nextCollage.image} 
                        alt="Next image preview" 
                        className="w-full h-full object-cover rounded border border-yellow-400/30"
                      />
                    </div>
                  );
                })()}
              </button>
            </div>
            
            <div className="p-8">
              <h3 className="text-2xl md:text-3xl font-ballet gold-text-gradient mb-6 text-center">
                {selectedCollage.title}
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-6">
                <div>
                  <img
                    src={selectedCollage.image}
                    alt={selectedCollage.alt}
                    className="w-full rounded-lg shadow-lg"
                    loading="lazy" decoding="async"
                  />
                </div>
                
                {selectedCollage.content && (
                  <div className="bg-black/30 p-6 rounded-lg border border-yellow-400/20">
                    <h4 className="text-xl font-playfair text-yellow-400 mb-4">Our Story</h4>
                    <p className="text-gray-300 leading-relaxed font-playfair">
                      {selectedCollage.content}
                    </p>
                    
                    <div className="mt-6 flex items-center">
                      <div className="h-10 w-10 rounded-full bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center">
                        <span className="text-yellow-400 font-ballet text-lg">A&A</span>
                      </div>
                      <div className="ml-3">
                        <p className="text-white font-medium">Alveena & Asif</p>
                        <p className="text-gray-400 text-sm">Married June 2023</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Progress Indicator for Collages */}
              <div className="mt-6 flex items-center justify-center space-x-2">
                {weddingCollages.map((_, index) => {
                  const currentIndex = weddingCollages.findIndex(collage => collage.title === selectedCollage.title);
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
                  {weddingCollages.findIndex(collage => collage.title === selectedCollage.title) + 1} of {weddingCollages.length}
                </span>
              </div>
            </div>
            
            {/* Keyboard navigation instructions */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 text-xs">
              Use arrow keys to navigate • Esc to close
            </div>
          </motion.div>
        </div>
      )}
      
      {/* Mobile Contact Bar */}
      <MobileContactBar currentPage="family-return" />
      
      {/* Floating Contact Button for Desktop */}
      <FloatingContactButton onContactClick={() => {
        const contactSection = document.getElementById('contact');
        contactSection?.scrollIntoView({ behavior: 'smooth' });
      }} />
    </div>
  );
};

export default FamilyReturn;
