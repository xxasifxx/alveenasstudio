import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Sparkles, Heart, Users, Clock, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet-async';

const Atelier = () => {
  const handleWhatsAppBooking = () => {
    const message = "Hi Alveena! I'm interested in booking an Atelier studio session. I'd love to learn more about your baroque studio experiences.";
    const whatsappUrl = `https://wa.me/923460346072?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>The Atelier Studio | Alveena Asif Photography</title>
        <meta name="description" content="Experience baroque elegance in our intimate photography studio. Professional portraits, bridal preparation, and heritage documentation in Gujranwala's premier atelier." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background via-charcoal to-background">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-10">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 border border-primary rounded-full" />
            <div className="absolute bottom-1/3 left-1/4 w-64 h-64 border-2 border-primary rounded-full" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-6">
                <span className="text-primary font-playfair text-sm uppercase tracking-wider border border-primary/30 px-6 py-2 rounded-full">
                  First Pillar of Dignitas
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-ballet gold-text-gradient mb-6 overflow-visible leading-relaxed py-4">
                The Atelier
              </h1>
              
              <h2 className="text-2xl md:text-3xl font-playfair text-primary mb-6 font-semibold">
                Where Baroque Elegance Meets Intimate Portraiture
              </h2>
              
              <p className="text-lg md:text-xl text-muted-foreground font-playfair italic max-w-3xl mx-auto leading-relaxed">
                Step into Gujranwala's premier photography studio—an ornate sanctuary where vintage backdrops, 
                natural window light, and professional styling transform your moments into timeless heritage
              </p>
            </motion.div>
          </div>
        </section>

        {/* Virtual Studio Tour */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-playfair text-primary mb-4">Your Private Photography Sanctuary</h2>
              <p className="text-muted-foreground font-playfair italic text-lg">
                A curated space designed for comfort, elegance, and artistry
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Baroque Backdrops',
                  image: '/lovable-uploads/wedding-venue-chandeliers.jpg',
                  description: 'Ornate vintage settings with chandeliers and elegant drapery for timeless portraits'
                },
                {
                  title: 'Natural Window Light',
                  image: '/lovable-uploads/couple-outdoor-portrait.jpg',
                  description: 'Soft, diffused lighting that flatters every complexion with authentic warmth'
                },
                {
                  title: 'Consultation Lounge',
                  image: '/lovable-uploads/family-intimate-moment.jpg',
                  description: 'Comfortable space where families feel heard and vision takes shape'
                },
                {
                  title: 'Professional Styling Suite',
                  image: '/lovable-uploads/bride-traditional-jewelry.jpg',
                  description: 'Complete makeup and styling services with expert beauticians on-site'
                },
                {
                  title: 'Intimate Portrait Corners',
                  image: '/lovable-uploads/bride-elegant-pose.jpg',
                  description: 'Carefully designed spaces for personal, meaningful moments'
                },
                {
                  title: 'Heritage Documentation Area',
                  image: '/lovable-uploads/three-generations-women.jpg',
                  description: 'Perfect for multi-generational family sessions and legacy portraits'
                }
              ].map((space, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative overflow-hidden rounded-lg border border-primary/30 bg-black/40 backdrop-blur-sm hover:border-primary/60 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={space.image}
                      alt={space.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-playfair text-primary mb-2">{space.title}</h3>
                    <p className="text-sm text-muted-foreground font-playfair leading-relaxed">
                      {space.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Offered */}
        <section className="py-20 px-6 bg-black/20">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-playfair text-primary mb-4">Atelier Experiences</h2>
              <p className="text-muted-foreground font-playfair italic text-lg">
                From bridal preparation to family legacy—crafted with care
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  icon: Heart,
                  title: 'Bridal Preparation Sessions',
                  price: '₨35,000 - ₨75,000',
                  description: 'Get ready in ornate elegance. Capture every moment from makeup to final reveal in our baroque studio.',
                  features: [
                    '3-4 hours studio access',
                    'Makeup & styling included',
                    'Vintage backdrop selection',
                    '100+ edited photos',
                    'Same-day preview gallery'
                  ]
                },
                {
                  icon: Users,
                  title: 'Family Heritage Portraits',
                  price: '₨25,000 - ₨50,000',
                  description: 'Multi-generational sessions honoring your family legacy with baroque sophistication.',
                  features: [
                    '2 hours studio time',
                    'Up to 8 family members',
                    'Multiple backdrop options',
                    'Professional styling guidance',
                    'Luxury print options available'
                  ]
                },
                {
                  icon: Sparkles,
                  title: 'Professional Branding Portraits',
                  price: '₨20,000 - ₨40,000',
                  description: 'LinkedIn-worthy portraits for professionals and doctor families requiring distinguished imagery.',
                  features: [
                    '1 hour focused session',
                    'Business attire styling tips',
                    'Classic backdrop selection',
                    '30+ professional photos',
                    'Optimized for digital profiles'
                  ]
                },
                {
                  icon: Camera,
                  title: 'Pre-Wedding Intimate Sessions',
                  price: '₨30,000 - ₨60,000',
                  description: 'Couples wanting authentic connection portraits before the wedding celebration begins.',
                  features: [
                    '2-3 hours studio access',
                    'Multiple outfit changes',
                    'Romantic baroque settings',
                    '80+ edited photos',
                    'Complimentary engagement album'
                  ]
                }
              ].map((service, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-8 rounded-lg border border-primary/30 bg-black/40 backdrop-blur-sm hover:border-primary/60 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-playfair text-primary mb-2">{service.title}</h3>
                  <p className="text-lg text-primary/80 font-semibold mb-4">{service.price}</p>
                  <p className="text-muted-foreground font-playfair italic mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2 text-sm text-foreground/80">
                        <span className="text-primary mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why The Atelier */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-playfair text-primary mb-4">Why Experience The Atelier?</h2>
              <p className="text-muted-foreground font-playfair italic text-lg">
                More than a studio—a dignified photography experience
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: 'Complete Privacy',
                  description: 'Ladies-only sessions available. Modesty and cultural values respected always.'
                },
                {
                  icon: Clock,
                  title: 'Unhurried Sessions',
                  description: 'Never rushed. Take time to feel comfortable and authentic in every frame.'
                },
                {
                  icon: Sparkles,
                  title: 'Professional Styling',
                  description: 'Expert makeup artists and styling consultants help you look your absolute best.'
                }
              ].map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-playfair text-primary mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground font-playfair text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Dignitas Integration */}
        <section className="py-20 px-6 bg-gradient-to-br from-primary/5 to-transparent">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-block p-6 rounded-2xl bg-primary/10 border border-primary/30 mb-8">
                <Sparkles className="w-12 h-12 text-primary mx-auto" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-playfair text-primary mb-6">
                The Atelier is Dignitas' First Pillar
              </h2>
              
              <p className="text-lg text-muted-foreground font-playfair italic leading-relaxed mb-8">
                For families investing in Dignitas Premium experiences, The Atelier becomes your preparation sanctuary. 
                Before romantic getaways or luxury adventures, begin your journey here—where heritage documentation 
                starts with intimate, beautifully lit studio sessions that set the tone for everything that follows.
              </p>
              
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.location.href = '/dignitas-vision'}
                className="border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg font-playfair"
              >
                Explore Complete Dignitas Experience
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Location & Booking */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-2xl border border-primary/30 bg-black/40 backdrop-blur-sm"
            >
              <h2 className="text-3xl font-playfair text-primary mb-8 text-center">Visit The Atelier</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-playfair text-primary mb-2 font-semibold">Location</h3>
                    <p className="text-muted-foreground text-sm">
                      Gujranwala, Punjab, Pakistan<br />
                      (Exact address shared upon booking confirmation)
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-playfair text-primary mb-2 font-semibold">Studio Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      By appointment only<br />
                      Monday - Sunday, 9:00 AM - 8:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  onClick={handleWhatsAppBooking}
                  className="bg-green-600 hover:bg-green-700 text-white px-12 py-6 text-lg font-playfair font-semibold"
                >
                  <Phone className="mr-2 w-5 h-5" />
                  Book Your Atelier Session via WhatsApp
                </Button>
                <p className="text-xs text-muted-foreground mt-4 font-playfair italic">
                  Sessions typically booked 2-4 weeks in advance
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Atelier;
