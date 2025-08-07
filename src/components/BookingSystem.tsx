
import React, { useState } from 'react';
import { Calendar, DollarSign, Users, Camera, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

const BookingSystem = () => {
  const [selectedPackage, setSelectedPackage] = useState('cultural-premium');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    guestCount: ''
  });

  const packages = [
    {
      id: 'social-viral',
      name: 'Social Media Viral',
      price: 2800,
      originalPrice: 3200,
      description: 'Perfect for couples who want TikTok and Instagram ready content',
      features: [
        'TikTok optimization & viral moments',
        'Instagram Stories & Reels creation',
        'Behind-the-scenes content',
        'Social media delivery within 24h',
        'Hashtag strategy consultation'
      ],
      color: 'from-pink-500 to-purple-500',
      popular: false
    },
    {
      id: 'cultural-premium',
      name: 'Cultural Heritage Premium',
      price: 5200,
      originalPrice: 6000,
      description: 'Traditional ceremonies with cultural expertise and sensitivity',
      features: [
        'All-female team option available',
        'Cultural ceremony expertise',
        'Traditional & modern styles',
        'Family portrait sessions',
        'Religious ceremony coverage',
        'Cultural consultation included'
      ],
      color: 'from-purple-500 to-indigo-500',
      popular: true
    },
    {
      id: 'luxury-destination',
      name: 'Luxury Destination',
      price: 12000,
      originalPrice: 15000,
      description: 'Premium experience for high-end celebrations',
      features: [
        'Destination travel included',
        'Multiple day coverage',
        'Drone cinematography',
        'Same-day editing previews',
        'Luxury album creation',
        'Personal photography concierge'
      ],
      color: 'from-yellow-500 to-orange-500',
      popular: false
    }
  ];

  const activePackage = packages.find(p => p.id === selectedPackage) || packages[1];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Booking Request Submitted!",
      description: `Thank you ${formData.name}! We'll contact you within 2 hours with your personalized proposal.`,
    });

    console.log('Booking submitted:', { package: activePackage, formData });
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Intelligent Booking Engine
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Dynamic pricing, personalized packages, and instant booking optimization. 
            Turn inquiries into revenue with AI-powered conversion.
          </p>
        </div>

        {/* Package Selection */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 ${
                selectedPackage === pkg.id 
                  ? 'scale-105 shadow-2xl' 
                  : 'hover:scale-102 hover:shadow-xl'
              }`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              {pkg.popular && (
                <div className="absolute top-6 right-6 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-4 py-2 rounded-full text-sm font-bold z-10">
                  Most Popular
                </div>
              )}
              
              <div className={`bg-gradient-to-br ${pkg.color} p-8 h-full`}>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6">
                  <h3 className="text-white font-bold text-2xl mb-2">{pkg.name}</h3>
                  <p className="text-white/80 text-sm mb-6">{pkg.description}</p>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-bold text-white">${pkg.price.toLocaleString()}</span>
                      <span className="text-white/60 line-through">${pkg.originalPrice.toLocaleString()}</span>
                    </div>
                    <div className="text-green-300 font-medium text-sm">
                      Save ${(pkg.originalPrice - pkg.price).toLocaleString()}
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {pkg.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                        <span className="text-white/90 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                {selectedPackage === pkg.id && (
                  <div className="absolute inset-0 border-4 border-white/50 rounded-3xl animate-pulse" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Book Your Experience</h3>
            
            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Full Name *</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">Email *</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Phone *</label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">Event Date</label>
                  <Input
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-white font-medium mb-2 block">Event Type</label>
                  <Input
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Wedding, Engagement, etc."
                  />
                </div>
                <div>
                  <label className="text-white font-medium mb-2 block">Guest Count</label>
                  <Input
                    name="guestCount"
                    value={formData.guestCount}
                    onChange={handleInputChange}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    placeholder="Approximate number"
                  />
                </div>
              </div>
              
              <Button 
                type="submit" 
                className={`w-full bg-gradient-to-r ${activePackage.color} hover:opacity-90 text-white py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105`}
              >
                Book {activePackage.name} - ${activePackage.price.toLocaleString()}
              </Button>
            </form>
          </div>

          <div className="space-y-8">
            {/* Booking Intelligence */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Smart Booking Intelligence</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/20">
                  <Calendar className="w-6 h-6 text-green-400" />
                  <div>
                    <div className="text-white font-medium">Peak Season Alert</div>
                    <div className="text-green-200 text-sm">23% discount available for off-peak dates</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/20">
                  <Award className="w-6 h-6 text-blue-400" />
                  <div>
                    <div className="text-white font-medium">Bundle Opportunity</div>
                    <div className="text-blue-200 text-sm">Add engagement shoot for 40% off</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/20">
                  <Clock className="w-6 h-6 text-purple-400" />
                  <div>
                    <div className="text-white font-medium">Urgent Booking</div>
                    <div className="text-purple-200 text-sm">2 hours response time guaranteed</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Conversion Optimization */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Why Clients Choose Us</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-green-500 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <div>
                    <div className="text-white font-medium">98% Satisfaction Rate</div>
                    <div className="text-purple-200 text-sm">From 847+ completed events</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">⚡</span>
                  </div>
                  <div>
                    <div className="text-white font-medium">24h Social Media Delivery</div>
                    <div className="text-purple-200 text-sm">Get shareable content immediately</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500 rounded-full w-8 h-8 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">🎯</span>
                  </div>
                  <div>
                    <div className="text-white font-medium">Cultural Expertise</div>
                    <div className="text-purple-200 text-sm">Authentic traditional ceremony coverage</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSystem;
