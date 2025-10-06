import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mountain, Camera, Car, UtensilsCrossed, MapPin, Phone, QrCode, Instagram } from 'lucide-react';

const DignitasLuxuryAdventures = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      <Helmet>
        <title>Dignitas Luxury Adventures - Mountain Tourism & Cinematography | Alveena's Photography</title>
        <meta name="description" content="Curated mountain adventure tourism with luxury accommodations, fine dining, and professional cinematography. Partner experience: Avari Hotels + Dignitas + Alveena's Photography. Call 052-GO-LUX." />
        <meta property="og:title" content="Dignitas Luxury Adventures - Mountain Tourism Experience" />
        <meta property="og:description" content="Premium vehicles, exclusive mountain settings, fine dining in nature, and professional cinematography. Your luxury, your edit." />
        <meta property="og:url" content="https://alveenastudio.vercel.app/dignitas-luxury-adventures" />
        <link rel="canonical" href="https://alveenastudio.vercel.app/dignitas-luxury-adventures" />
      </Helmet>
      
      <div className="pt-20">
        {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-black"></div>
        
        <div className="relative z-10 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-playfair gold-text-gradient mb-6">
              DIGNITAS
            </h1>
            <p className="text-3xl md:text-4xl text-gray-300 font-light tracking-widest mb-4">
              LUXURY ADVENTURES
            </p>
            <p className="text-xl text-yellow-400/80 font-manrope mb-2 italic">
              Mountain experiences from $15,000 USD
            </p>
            <p className="text-xl md:text-2xl text-gray-400 font-manrope mb-12 italic">
              Journeys. Stays. Stories.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl md:text-3xl text-gray-200 mb-16 font-light"
          >
            YOUR LUXURY. <span className="gold-text-gradient font-semibold">YOUR EDIT.</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-8 justify-center items-center"
          >
            <a href="tel:052-GO-LUX" className="group">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-8 text-2xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Phone className="mr-3 h-7 w-7" />
                052-GO-LUX
              </Button>
            </a>
            
            <div className="text-center">
              <QrCode className="h-32 w-32 mx-auto mb-3 text-yellow-400" />
              <p className="text-yellow-400 font-semibold text-lg">SCAN & BOOK</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-black to-slate-900">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              Global Partnership Network
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Four premier partners unite to create the world's most exclusive adventure experiences
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Luxury Accommodations",
                role: "Worldwide Premium Partners",
                description: "Five-star hotels and exclusive resorts across all continents",
                icon: MapPin
              },
              {
                name: "Dignitas Adventures",
                role: "Expedition Curator",
                description: "Exclusive access to the world's most pristine destinations",
                icon: Mountain
              },
              {
                name: "Alveena's Photography",
                role: "Cinematic Documentation",
                description: "Professional photography and videography preserving every moment",
                icon: Camera
              },
              {
                name: "Travel Partners",
                role: "Global Logistics",
                description: "Visa coordination, flights, and seamless travel arrangements worldwide",
                icon: MapPin
              }
            ].map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/60 border border-yellow-400/30 rounded-2xl p-6 hover:border-yellow-400/60 transition-all duration-300"
              >
                <partner.icon className="h-12 w-12 text-yellow-400 mb-4 mx-auto" />
                <h3 className="text-xl font-playfair text-yellow-400 mb-2 text-center">{partner.name}</h3>
                <p className="text-base text-gray-200 font-semibold mb-2 text-center">{partner.role}</p>
                <p className="text-sm text-gray-400 text-center">{partner.description}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              We handle <span className="text-yellow-400 font-semibold">everything</span>: visas, international flights, luxury stays, private transport, fine dining, and cinematic documentation. You simply enjoy the journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Experience Components Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-slate-900 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-playfair gold-text-gradient mb-6">
              What's Included
            </h2>
            <p className="text-xl text-gray-300">
              Every element designed for an unforgettable global experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "Premium Private Transport",
                description: "Luxury vehicles with professional drivers navigate any terrain worldwide in comfort and safety. From Land Cruisers in mountain valleys to executive sedans in European cities.",
                icon: Car
              },
              {
                title: "Worldwide Exclusive Destinations",
                description: "Access to the world's most pristine locations: Swiss Alps, Iceland glaciers, Norway fjords, New Zealand peaks, Pakistan valleys, and beyond—wherever your dreams take you.",
                icon: Mountain
              },
              {
                title: "Five-Star Dining",
                description: "Gourmet meals at Michelin-recommended restaurants and private chef experiences against breathtaking backdrops. Culinary excellence meets natural beauty.",
                icon: UtensilsCrossed
              },
              {
                title: "Professional Cinematography",
                description: "Dedicated photography and videography team capturing your global journey in stunning 4K cinematic quality. From social media clips to feature-length films.",
                icon: Instagram
              }
            ].map((component, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center">
                    <component.icon className="h-8 w-8 text-black" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-playfair text-yellow-400 mb-3">{component.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{component.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-yellow-900/20"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2 
            className="text-5xl md:text-6xl font-playfair gold-text-gradient mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Begin Your Adventure
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Limited availability. Exclusive experiences crafted for those who demand the extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <a href="tel:052-GO-LUX">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Phone className="mr-2 h-6 w-6" />
                Call 052-GO-LUX
              </Button>
            </a>
            
            <a href="https://wa.me/18323664983?text=I'm%20interested%20in%20Dignitas%20Luxury%20Adventures" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 px-12 py-6 text-xl font-semibold transition-all duration-300"
              >
                WhatsApp Inquiry
              </Button>
            </a>
          </motion.div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default DignitasLuxuryAdventures;
