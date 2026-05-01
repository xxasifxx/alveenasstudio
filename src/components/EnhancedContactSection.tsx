import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Instagram, Mail, Check, Camera, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendInquiryEmail } from '@/services/emailService';
import { EVENTS, EVENT_CATEGORY_LABEL, type EventCategory } from '@/lib/packageOptions';

interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

interface EnhancedContactSectionProps {
  audience?: string;
  packageSelection?: PackageSelection;
  onSubmit?: (formData: ContactFormData) => void;
}

interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  packageTier: string;
  estimatedBudget: string;
  message: string;
  referralSource: string;
}

const EnhancedContactSection: React.FC<EnhancedContactSectionProps> = ({
  audience = 'general',
  packageSelection,
  onSubmit
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    eventDate: '',
    eventType: packageSelection?.eventType || '',
    packageTier: packageSelection?.tier || '',
    estimatedBudget: packageSelection ? `₨${packageSelection.estimatedPrice.toLocaleString()}` : '',
    message: '',
    referralSource: 'website'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const { toast } = useToast();

  const getAudienceContent = () => {
    switch (audience) {
      case 'bronze-dignity':
        return {
          title: "Get Your Dignified Photography Quote",
          subtitle: "Every celebration deserves beautiful documentation, regardless of budget.",
          ctaText: "Request Bronze Package Quote",
          whatsappMessage: "Hi! I'm interested in your Bronze tier photography services. I'd like to discuss dignified coverage options for my event."
        };
      case 'doctor-families':
        return {
          title: "Professional Family Consultation",
          subtitle: "Trusted by medical professionals for sophisticated family celebrations.",
          ctaText: "Schedule Professional Consultation",
          whatsappMessage: "Hello! As a medical professional, I'm looking for sophisticated photography services for my family event. I'd like to discuss your premium packages."
        };
      case 'family-return':
        return {
          title: "Welcome Back - Extended Family Booking",
          subtitle: "Thank you for trusting us again! Let's capture your extended family's next chapter.",
          ctaText: "Book Extended Family Session",
          whatsappMessage: "Hi! I'm a returning client and would like to book photography services for my extended family. I'd appreciate any loyalty discounts available."
        };
      case 'islamic-values':
        return {
          title: "Respectful Islamic Wedding Photography",
          subtitle: "Photography that honors Islamic traditions and family values.",
          ctaText: "Discuss Islamic Wedding Coverage",
          whatsappMessage: "Assalamu Alaikum! I'm looking for photography services that respect Islamic traditions for my wedding. I'd like to discuss your approach to modest coverage."
        };
      default:
        return {
          title: "Let's Create Magic Together",
          subtitle: "Ready to preserve your precious moments? We're here to bring your vision to life.",
          ctaText: "Get Your Photography Quote",
          whatsappMessage: "Hi! I'm interested in your photography services and would like to discuss package options for my event."
        };
    }
  };

  const content = getAudienceContent();

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateWhatsAppMessage = () => {
    let message = content.whatsappMessage;
    
    if (packageSelection) {
      message += `\n\nPackage Details:\n`;
      message += `• Event: ${packageSelection.eventType}\n`;
      message += `• Tier: ${packageSelection.tier}\n`;
      message += `• Duration: ${packageSelection.days} days\n`;
      message += `• Estimated Budget: ₨${packageSelection.estimatedPrice.toLocaleString()}\n`;
      
      if (formData.eventDate) {
        message += `• Event Date: ${formData.eventDate}\n`;
      }
    }
    
    if (formData.name) {
      message += `\nName: ${formData.name}`;
    }
    
    return encodeURIComponent(message);
  };

  const handleWhatsAppClick = () => {
    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/923460346072?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    toast({
      title: "WhatsApp Opened! 📱",
      description: "Your package details have been pre-filled in the message.",
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send email using EmailJS
      const emailData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        eventType: formData.eventType,
        eventDate: formData.eventDate,
        budget: formData.estimatedBudget,
        message: formData.message,
        source: `Enhanced Contact Section - ${audience}`,
        packageDetails: packageSelection ? 
          `Package: ${packageSelection.tier} - ${packageSelection.eventType}, ${packageSelection.days} days, ₨${packageSelection.estimatedPrice.toLocaleString()}` : 
          'General inquiry'
      };

      const result = await sendInquiryEmail(emailData);
      
      if (result.success) {
        onSubmit?.(formData);
        
        toast({
          title: "Inquiry Submitted Successfully! ✨",
          description: result.message,
        });

        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          eventDate: '',
          eventType: packageSelection?.eventType || '',
          packageTier: packageSelection?.tier || '',
          estimatedBudget: packageSelection ? `₨${packageSelection.estimatedPrice.toLocaleString()}` : '',
          message: '',
          referralSource: 'website'
        });
      } else {
        throw new Error(result.message);
      }

    } catch (error) {
      console.error('Form submission error:', error);
      toast({
        title: "Submission Error",
        description: "Please try WhatsApp or call directly for immediate assistance.",
        variant: "destructive",
        action: (
          <Button
            onClick={() => {
              const message = generateWhatsAppMessage();
              window.open(`https://wa.me/923460346072?text=${message}`, '_blank');
            }}
            variant="outline"
            size="sm"
          >
            WhatsApp Now
          </Button>
        )
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full" aria-hidden="true"></div>
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full" aria-hidden="true"></div>
      
      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-5xl md:text-6xl font-ballet gold-text-gradient mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {content.title}
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            {content.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Package Summary (if available) */}
          {packageSelection && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 mb-8"
            >
              <Card className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-400" />
                    Your Selected Package
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold gold-text-gradient mb-1">
                        {packageSelection.tier}
                      </div>
                      <div className="text-gray-300 text-sm">{packageSelection.eventType}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-1">
                        ₨{packageSelection.estimatedPrice.toLocaleString()}
                      </div>
                      <div className="text-gray-300 text-sm">Estimated Price</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white mb-1">
                        {packageSelection.days} {packageSelection.days === 1 ? 'Day' : 'Days'}
                      </div>
                      <div className="text-gray-300 text-sm">Coverage Duration</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                        placeholder="+92 300 1234567"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Event Date
                      </label>
                      <Input
                        type="date"
                        value={formData.eventDate}
                        onChange={(e) => handleInputChange('eventDate', e.target.value)}
                        className="bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </div>

                  {!packageSelection && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Event Type
                        </label>
                        <select
                          value={formData.eventType}
                          onChange={(e) => handleInputChange('eventType', e.target.value)}
                          className="w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
                        >
                          <option value="">Select event type</option>
                          {(['wedding','ceremony','family','commercial'] as EventCategory[]).map((cat) => (
                            <optgroup key={cat} label={EVENT_CATEGORY_LABEL[cat]}>
                              {EVENTS.filter((e) => e.category === cat).map((e) => (
                                <option key={e.id} value={e.label}>{e.label}</option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Preferred Package
                        </label>
                        <select
                          value={formData.packageTier}
                          onChange={(e) => handleInputChange('packageTier', e.target.value)}
                          className="w-full bg-gray-700 border-gray-600 text-white rounded-md px-3 py-2"
                        >
                          <option value="">Select package tier</option>
                          <option value="Bronze">Bronze</option>
                          <option value="Silver">Silver</option>
                          <option value="Gold">Gold</option>
                          <option value="Platinum">Platinum</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Additional Details
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="bg-gray-700 border-gray-600 text-white"
                      placeholder="Tell us about your event, special requirements, or any questions you have..."
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold py-3"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Mail className="mr-2 h-4 w-4" />
                        {content.ctaText}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Quick Contact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  WhatsApp Now
                </Button>

                <Button
                  onClick={() => window.open('tel:+923334567890', '_self')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Directly
                </Button>

                <Button
                  onClick={() => window.open('https://instagram.com/alveenaasif', '_blank')}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  View Portfolio
                </Button>
              </CardContent>
            </Card>

            {/* Trust Indicators */}
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <div className="flex justify-center items-center gap-2">
                    <Heart className="h-5 w-5 text-red-400" />
                    <span className="text-white font-semibold">44+ Happy Families</span>
                  </div>
                  <div className="flex justify-center items-center gap-2">
                    <Camera className="h-5 w-5 text-yellow-400" />
                    <span className="text-white font-semibold">3+ Years Experience</span>
                  </div>
                  <div className="flex justify-center items-center gap-2">
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white font-semibold">100% Satisfaction</span>
                  </div>
                  <p className="text-gray-300 text-sm italic">
                    "Trusted by families across Gujranwala for capturing life's most precious moments"
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedContactSection;

