import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Phone, Check, Drone, Home, Sunset, Video, MapPin, Clock, Camera, Star } from 'lucide-react';
import { propertyMarketingContent } from '@/content/PropertyMarketingContent';

const PropertyMarketingPartnership = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      <Helmet>
        <title>Real Estate Photography Lahore | PKR 2,500 Professional Property Photos | Agent Partnerships</title>
        <meta name="description" content="Transform your property listings with professional photography from PKR 2,500. Velocity 15 package, drone shots, virtual staging. Trusted by 200+ Lahore agents. Next-day delivery." />
        <meta name="keywords" content="Lahore real estate photography, property photographer Lahore, Zameen listing photos, DHA photography, agent partnership" />
      </Helmet>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-black"></div>
          
          <div className="relative z-10 text-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-7xl font-playfair gold-text-gradient mb-6">
                {propertyMarketingContent.hero.headline}
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 font-manrope mb-8 max-w-4xl mx-auto">
                {propertyMarketingContent.hero.subheadline}
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center text-yellow-400 mb-12">
                {propertyMarketingContent.hero.trustIndicators.map((indicator, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    <span>{indicator}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Button 
                size="lg"
                onClick={() => scrollToSection('booking')}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-8 text-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                <Camera className="mr-3 h-6 w-6" />
                {propertyMarketingContent.hero.ctaPrimary}
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('partnership')}
                className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 hover:border-yellow-400 px-12 py-8 text-xl font-semibold transition-all duration-300"
              >
                {propertyMarketingContent.hero.ctaSecondary}
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Problem-Solution Section */}
        <section className="py-20 px-6 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-12 text-center"
            >
              {propertyMarketingContent.problemSolution.title}
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {propertyMarketingContent.problemSolution.stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <div className="text-5xl font-bold text-yellow-400 mb-2">{stat.metric}</div>
                  <p className="text-gray-300">{stat.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {propertyMarketingContent.problemSolution.painPoints.map((point, idx) => (
                <Card key={idx} className="bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30 p-6">
                  <p className="text-gray-300 text-center">{point}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Velocity 15 Package */}
        <section id="velocity15" className="py-20 px-6 bg-gradient-to-b from-slate-900 to-black">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-5xl font-playfair gold-text-gradient mb-4">
                {propertyMarketingContent.velocity15.title}
              </h2>
              <div className="text-6xl font-bold text-yellow-400 mb-4">
                {propertyMarketingContent.velocity15.price}
              </div>
              <p className="text-2xl text-gray-300 italic mb-8">
                {propertyMarketingContent.velocity15.subtitle}
              </p>
            </motion.div>

            <Card className="bg-gradient-to-br from-gray-900/90 to-black/70 border-yellow-400/50 p-8">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {propertyMarketingContent.velocity15.included.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
                    <span className="text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-yellow-400/80 text-center italic mt-6">
                Perfect for: {propertyMarketingContent.velocity15.perfectFor}
              </p>
            </Card>
          </div>
        </section>

        {/* Upsells */}
        <section className="py-20 px-6 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-12 text-center">
              Elevate Your Listing Even Further
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {propertyMarketingContent.upsells.map((upsell, idx) => {
                const icons = { drone: Drone, home: Home, sunset: Sunset, video: Video };
                const Icon = icons[upsell.icon as keyof typeof icons];
                
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <Card className="bg-gradient-to-br from-gray-900/80 to-black/60 border-yellow-400/30 p-8 h-full hover:border-yellow-400/60 transition-all duration-300">
                      <Icon className="h-12 w-12 text-yellow-400 mb-4" />
                      <h3 className="text-2xl font-playfair text-yellow-400 mb-2">{upsell.title}</h3>
                      <div className="text-3xl font-bold text-gray-200 mb-3">{upsell.price}</div>
                      <p className="text-yellow-400/80 italic mb-4">{upsell.tagline}</p>
                      <p className="text-gray-300">{upsell.description}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Agent Partnership */}
        <section id="partnership" className="py-20 px-6 bg-gradient-to-b from-slate-900 to-black">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-4">
                {propertyMarketingContent.agentPartnership.title}
              </h2>
              <div className="text-3xl font-playfair text-yellow-400 mb-2">
                {propertyMarketingContent.agentPartnership.packageName}
              </div>
              <div className="text-5xl font-bold text-yellow-400">
                {propertyMarketingContent.agentPartnership.price}
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gradient-to-br from-gray-900/90 to-black/70 border-yellow-400/50 p-8">
                <h3 className="text-xl font-semibold text-yellow-400 mb-4">What's Included</h3>
                <div className="space-y-3">
                  {propertyMarketingContent.agentPartnership.included.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-1" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-gray-900/90 to-black/70 border-yellow-400/50 p-8">
                <h3 className="text-xl font-semibold text-yellow-400 mb-4">Perfect For</h3>
                <div className="space-y-3 mb-6">
                  {propertyMarketingContent.agentPartnership.perfectFor.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-1" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Process Timeline */}
        <section className="py-20 px-6 bg-gradient-to-b from-black to-slate-900">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-playfair gold-text-gradient mb-16 text-center">
              {propertyMarketingContent.process.title}
            </h2>

            <div className="grid md:grid-cols-4 gap-8">
              {propertyMarketingContent.process.steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center text-3xl font-bold text-black mx-auto mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-yellow-400 mb-2">{step.title}</h3>
                  <p className="text-gray-300 text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center text-yellow-400/70 italic mt-12 max-w-2xl mx-auto">
              {propertyMarketingContent.process.policy}
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section id="booking" className="relative py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-yellow-900/20"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h2 className="text-5xl font-playfair gold-text-gradient mb-8">
              Ready to Transform Your Listings?
            </h2>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a href={`tel:${propertyMarketingContent.contact.phone}`}>
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-12 py-6 text-xl font-semibold"
                >
                  <Phone className="mr-2 h-6 w-6" />
                  Call Now
                </Button>
              </a>
              
              <a href={`https://wa.me/${propertyMarketingContent.contact.whatsapp.replace(/[^0-9]/g, '')}?text=I'm interested in property photography`} target="_blank" rel="noopener noreferrer">
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-2 border-yellow-400/50 bg-transparent text-yellow-400 hover:bg-yellow-400/10 px-12 py-6 text-xl font-semibold"
                >
                  WhatsApp Inquiry
                </Button>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PropertyMarketingPartnership;
