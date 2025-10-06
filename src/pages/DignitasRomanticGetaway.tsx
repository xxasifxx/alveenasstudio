import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import ScrollAwareNavbar from '@/components/ScrollAwareNavbar';
import { Heart, Camera, Hotel, UtensilsCrossed, Crown, Star, Sparkles, MapPin } from 'lucide-react';

const DignitasRomanticGetaway = () => {
  const tiers = [
    {
      name: "Signature",
      price: "From $8,000 USD",
      priceHint: "Investment tailored to your vision",
      description: "The foundational heritage experience",
      features: [
        "2-Night Premium Hotel Stay",
        "Curated Romantic Itinerary",
        "8-Hour Photography Coverage",
        "50 Edited Digital Images",
        "5-Minute Cinematic Highlight Film",
        "Premium Digital Delivery"
      ],
      icon: Heart
    },
    {
      name: "Sovereign",
      price: "From $15,000 USD",
      priceHint: "Enhanced heritage documentation",
      description: "Enhanced luxury with expanded documentation",
      features: [
        "3-Night Luxury Hotel Experience",
        "Extended Romantic Journey",
        "16-Hour Photography Coverage",
        "100 Edited Digital Images",
        "15-Minute Cinematic Film",
        "Premium Heirloom Album (40 pages)",
        "Luxury Packaging & Delivery"
      ],
      icon: Crown,
      featured: true
    },
    {
      name: "Imperial",
      price: "From $25,000 USD",
      priceHint: "Bespoke multi-generational legacy",
      description: "The ultimate multi-generational legacy",
      features: [
        "5-Night Ultra-Luxury Experience",
        "Multi-Location Romantic Odyssey",
        "24+ Hour Photography Coverage",
        "200+ Edited Digital Images",
        "30-Minute Documentary Film",
        "Museum-Quality Heirloom Album (80 pages)",
        "Complete Digital Archive",
        "Lifetime Cloud Storage",
        "Anniversary Film Service (1 Year)"
      ],
      icon: Sparkles
    }
  ];

  const itineraries = [
    {
      name: "Mughal Romance",
      subtitle: "Heritage & Grandeur",
      description: "Journey through Lahore's imperial past. From Badshahi Mosque at sunset to private garden dinners at Shalimar, experience the romance of the Mughal dynasty.",
      venues: ["Badshahi Mosque", "Shalimar Gardens", "Lahore Fort"]
    },
    {
      name: "Soul of the Walled City",
      subtitle: "Authentic Lahore",
      description: "Intimate exploration of old Lahore's hidden gems. Cooco's Den dinner, heritage haveli tours, and the vibrant energy of ancient streets.",
      venues: ["Cooco's Den", "Wazir Khan Mosque", "Heritage Havelis"]
    },
    {
      name: "Lahore's Modern Renaissance",
      subtitle: "Contemporary Elegance",
      description: "Experience modern Lahore's sophistication. Rooftop dining at Andaaz, contemporary art galleries, and the city's most exclusive venues.",
      venues: ["Andaaz Restaurant", "Alhamra Arts Council", "Modern Lahore"]
    }
  ];

  const hotelPartners = [
    "Faletti's Hotel (Heritage)",
    "The Nishat Hotel (Luxury)",
    "Avari Hotel (Premium)",
    "Pearl Continental (Classic)"
  ];

  const diningExperiences = [
    "Andaaz - Contemporary Fine Dining",
    "Cooco's Den - Historic Rooftop",
    "Fuchsia Kitchen - Modern Pakistani",
    "Private Chef Experiences"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-yellow-900/20">
      <Helmet>
        <title>Dignitas Romantic Getaway - Ultra-Premium Lahore Heritage Experience | Alveena's Photography</title>
        <meta name="description" content="Ultra-premium romantic experiences across Lahore's heritage destinations. Bespoke packages featuring Mughal Romance, Walled City, and Modern Renaissance itineraries. Create your Seed Artifact legacy." />
        <meta property="og:title" content="Dignitas Lahore Heirloom Getaway - Where Romance Becomes Legacy" />
        <meta property="og:description" content="Curated luxury experience transforming romantic moments into professionally documented family heirlooms. Hotel partnerships, signature dining, complete cinematography." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/dignitas-romantic-getaway" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/dignitas-romantic-getaway" />
      </Helmet>
      <ScrollAwareNavbar />
      
      <div className="pt-20">
        {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-900/20 via-gray-900/50 to-black"></div>
        
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-playfair gold-text-gradient mb-6">
              The Dignitas Lahore Heirloom Getaway
            </h1>
            <p className="text-2xl md:text-3xl text-yellow-200 font-light mb-12 leading-relaxed">
              Where Romance Becomes Legacy
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-300 mb-16 max-w-3xl mx-auto leading-relaxed"
          >
            A curated luxury experience transforming fleeting romantic moments into professionally documented family heirlooms. This is not a vacation—it is the creation of your <span className="text-yellow-400 font-semibold italic">Seed Artifact</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Button 
              size="lg"
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Packages
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-8">
              The Seed Artifact Philosophy
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              This experience is more than luxury travel. It is the foundational chapter in your documented legacy—a professionally crafted narrative production where every hotel suite, dinner reservation, and moment is meticulously chosen for its storytelling potential.
            </p>
            <p className="text-lg text-yellow-400 italic font-playfair">
              "Every component serves the creation of a tangible piece of family heritage, establishing the precedent for a lifetime of moments to be stewarded by Dignitas."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Three Tiers of Legacy
            </h2>
            <p className="text-xl text-gray-300">
              Each tier represents a different level of documentation and experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`bg-gradient-to-br from-gray-900/80 to-black/60 border rounded-2xl p-8 hover:scale-105 transition-all duration-300 ${
                  tier.featured ? 'border-yellow-400 shadow-2xl shadow-yellow-400/20' : 'border-yellow-400/30 hover:border-yellow-400/60'
                }`}
              >
                <tier.icon className={`h-16 w-16 mx-auto mb-6 ${tier.featured ? 'text-yellow-400' : 'text-yellow-400'}`} />
                <h3 className="text-3xl font-playfair text-yellow-400 mb-2 text-center">{tier.name}</h3>
                <p className="text-4xl font-bold text-white mb-4 text-center">{tier.price}</p>
                {'priceHint' in tier && (
                  <p className="text-sm text-yellow-400/80 italic mb-2 text-center">{tier.priceHint}</p>
                )}
                <p className="text-gray-400 mb-8 text-center italic">{tier.description}</p>
                
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <Star className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Itineraries Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Three Thematic Itineraries
            </h2>
            <p className="text-xl text-gray-300">
              Choose your romantic narrative.
            </p>
          </motion.div>

          <div className="space-y-8">
            {itineraries.map((itinerary, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-8 hover:border-yellow-400/60 transition-all duration-300"
              >
                <h3 className="text-3xl font-playfair text-yellow-400 mb-2">{itinerary.name}</h3>
                <p className="text-yellow-300 text-lg mb-4 italic">{itinerary.subtitle}</p>
                <p className="text-gray-300 text-lg mb-6 leading-relaxed">{itinerary.description}</p>
                <div className="flex flex-wrap gap-3">
                  {itinerary.venues.map((venue, idx) => (
                    <span key={idx} className="inline-flex items-center px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full text-yellow-400 text-sm">
                      <MapPin className="h-4 w-4 mr-2" />
                      {venue}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Curated Partners
            </h2>
            <p className="text-xl text-gray-300">
              Elite accommodation and dining experiences exclusively for Dignitas clients.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <Hotel className="h-12 w-12 text-yellow-400 mr-4" />
                <h3 className="text-3xl font-playfair text-yellow-400">Hotel Circle</h3>
              </div>
              <ul className="space-y-4">
                {hotelPartners.map((hotel, idx) => (
                  <li key={idx} className="flex items-center text-gray-300 text-lg">
                    <Star className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    {hotel}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-6">
                <UtensilsCrossed className="h-12 w-12 text-yellow-400 mr-4" />
                <h3 className="text-3xl font-playfair text-yellow-400">Signature Dining</h3>
              </div>
              <ul className="space-y-4">
                {diningExperiences.map((dining, idx) => (
                  <li key={idx} className="flex items-center text-gray-300 text-lg">
                    <Star className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" />
                    {dining}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-yellow-900/20"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Begin Your Legacy
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Limited availability. Each getaway is a unique production requiring weeks of planning and coordination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <a href="https://wa.me/18323664983?text=I'm%20interested%20in%20the%20Dignitas%20Lahore%20Heirloom%20Getaway" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Camera className="mr-2 h-6 w-6" />
                Request Consultation
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default DignitasRomanticGetaway;
