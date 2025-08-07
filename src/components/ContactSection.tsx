import React from 'react';
import { Phone, MessageCircle, Instagram, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SmartLeadCapture from './SmartLeadCapture';
import { ContactContent } from '@/content/ContactContent';
import { leadCaptureContent } from '@/content';

interface ContactSectionProps {
  content?: ContactContent;
}

const ContactSection: React.FC<ContactSectionProps> = ({ content }) => {
  // Use provided content or fallback to default
  const contactData = content || {
    sectionTitle: "Let's Create Magic Together",
    subtitle: "Ready to preserve your precious moments? We're here to bring your vision to life.",
    contactMethods: [],
    quickBookingTitle: "Ready to Book?",
    quickBookingDescription: "Get in touch for immediate assistance or to schedule a consultation.",
    whatsappButtonText: "WhatsApp Now",
    callButtonText: "Call Directly",
    userLocation: "Gujranwala",
    referralSource: "website",
    culturalContext: "South Asian"
  };

  return (
    <section id="contact" className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Skip link for keyboard navigation */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      
      {/* Ornate background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
      <div className="absolute top-1/2 right-10 w-20 h-20 border border-yellow-400/8 rounded-full" aria-hidden="true"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-ballet gold-text-gradient mb-6">
            {contactData.sectionTitle}
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6" aria-hidden="true"></div>
          <p className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            "{contactData.subtitle}"
          </p>
        </div>

        {/* Smart Lead Capture Form */}
        <div className="mb-16">
          <SmartLeadCapture 
            userLocation={contactData.userLocation}
            referralSource={contactData.referralSource}
            culturalContext={contactData.culturalContext}
            content={leadCaptureContent}
          />
        </div>

        {/* Contact methods */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <h2 className="sr-only">Contact Methods</h2>
          {contactData.contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.link}
                className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300 hover:scale-105 group block text-center relative overflow-hidden accessible-focus"
                aria-label={`Contact us via ${method.title}: ${method.value}`}
              >
                {/* Ornate corners */}
                <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-yellow-400/40" aria-hidden="true"></div>
                <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-yellow-400/40" aria-hidden="true"></div>
                
                <div className={`w-12 h-12 rounded-full ${method.color === 'text-yellow-400' ? 'bg-yellow-400/20' : method.color === 'text-yellow-500' ? 'bg-yellow-500/20' : 'bg-yellow-600/20'} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${method.color}`} aria-hidden="true" />
                </div>
                <h3 className="text-xl font-playfair text-white mb-2">{method.title}</h3>
                <div className="text-yellow-400 font-medium mb-2 text-sm">{method.value}</div>
                <div className="text-gray-400 text-xs">{method.description}</div>
              </a>
            );
          })}
        </div>

        {/* Studio info and additional content */}
        <div className="mt-12">
          <div className="max-w-lg mx-auto">
            {/* Quick contact section */}
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-8 rounded-3xl border border-yellow-400/20 relative overflow-hidden">
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-yellow-400/40" aria-hidden="true"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-yellow-400/40" aria-hidden="true"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-yellow-400/40" aria-hidden="true"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-yellow-400/40" aria-hidden="true"></div>
              
              <h2 className="text-3xl font-ballet gold-text-gradient mb-6">
                {contactData.quickBookingTitle}
              </h2>
              <div className="space-y-6">
                <p className="text-gray-300 leading-relaxed">
                  {contactData.quickBookingDescription}
                </p>
                
                <div className="space-y-4" role="group" aria-labelledby="quick-contact-heading">
                  <div id="quick-contact-heading" className="sr-only">Quick Contact Options</div>
                  <Button 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-semibold py-4 text-lg accessible-button"
                    asChild
                  >
                    <a 
                      href={contactData.contactMethods.find(m => m.type === 'whatsapp')?.link || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="Start WhatsApp conversation for immediate assistance"
                    >
                      <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                      {contactData.whatsappButtonText}
                    </a>
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black py-4 text-lg accessible-button"
                    asChild
                  >
                    <a 
                      href={contactData.contactMethods.find(m => m.type === 'direct_call')?.link || '#'}
                      aria-label="Call us directly to discuss your photography needs"
                    >
                      <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                      {contactData.callButtonText}
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
