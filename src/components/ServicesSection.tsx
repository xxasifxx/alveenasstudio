
import React from 'react';
import { Heart, Camera, Star, Users, Crown, Gift, Building, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const services = [
    {
      icon: Heart,
      title: 'Wedding Photography',
      description: 'Comprehensive wedding documentation from mehndi to reception',
      features: ['Pre-wedding shoots', 'Nikah ceremonies', 'Reception coverage', 'Cultural traditions'],
      price: 'Starting from PKR 150,000',
      popular: true,
      marketShare: 'Primary revenue stream with 200-300 annual bookings'
    },
    {
      icon: Building,
      title: 'Corporate Services',
      description: 'Professional imagery for businesses and corporate events',
      features: ['Executive headshots', 'Corporate events', 'Brand photography', 'Annual reports'],
      price: 'Starting from PKR 50,000',
      popular: false,
      marketShare: 'Growing demand in Gujranwala business district'
    },
    {
      icon: Gift,
      title: 'Restaurant & F&B',
      description: 'Food photography and restaurant ambiance documentation',
      features: ['Menu photography', 'Ambiance shots', 'Social media content', 'Promotional materials'],
      price: 'Starting from PKR 20,000',
      popular: false,
      marketShare: 'Expanding market with social media growth'
    },
    {
      icon: Camera,
      title: 'Real Estate Photography',
      description: 'Property documentation and architectural photography',
      features: ['Property listings', 'Architectural details', 'Virtual tours', 'Commercial spaces'],
      price: 'Starting from PKR 25,000',
      popular: false,
      marketShare: 'Underserved market opportunity'
    },
    {
      icon: Users,
      title: 'Personal Branding',
      description: 'Professional portraits for individuals and professionals',
      features: ['LinkedIn profiles', 'Personal portfolios', 'Social media content', 'Professional headshots'],
      price: 'Starting from PKR 15,000',
      popular: false,
      marketShare: 'Growing with digital presence needs'
    },
    {
      icon: GraduationCap,
      title: 'Education & Training',
      description: 'Photography workshops and educational sessions',
      features: ['Photography courses', 'Student workshops', 'Skills development', 'Certification programs'],
      price: 'Starting from PKR 5,000',
      popular: false,
      marketShare: 'Community building and off-peak revenue'
    }
  ];

  return (
    <section id="services" className="py-20 px-8 bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22none%22 fill-rule%3D%22evenodd%22%3E%3Cg fill%3D%22%23D4A574%22 fill-opacity%3D%220.6%22%3E%3Ccircle cx%3D%2230%22 cy%3D%2230%22 r%3D%221.5%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 border border-yellow-400/20 rounded-full opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 border border-yellow-400/30 rounded-full opacity-40"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-ballet gold-text-gradient mb-6">
            Our Professional Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
          <p className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            "Serving Gujranwala's diverse photography needs with cultural understanding and professional excellence"
          </p>
        </div>

        {/* Market Overview */}
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-8 rounded-3xl border border-yellow-400/20 mb-16">
          <h3 className="text-3xl font-playfair text-white mb-6 text-center">Market Position in Gujranwala</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">2.5M</div>
              <div className="text-gray-300">Gujranwala Population</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">15-17K</div>
              <div className="text-gray-300">Annual Weddings</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">65K</div>
              <div className="text-gray-300">Potential Event Bookings</div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`relative bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-8 rounded-3xl border transition-all duration-500 hover:scale-105 group ${
                  service.popular 
                    ? 'border-yellow-400/40 ring-2 ring-yellow-400/30' 
                    : 'border-yellow-400/20 hover:border-yellow-400/40'
                }`}
              >
                {/* Popular badge */}
                {service.popular && (
                  <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Primary Service
                  </div>
                )}

                {/* Ornate corners */}
                <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-yellow-400/40"></div>
                <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-yellow-400/40"></div>

                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                  <h3 className="text-2xl font-playfair text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <p className="text-sm text-yellow-400/80 italic mb-4">{service.marketShare}</p>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-300 text-sm">
                      <Star className="w-4 h-4 text-yellow-400 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="border-t border-yellow-400/20 pt-4">
                  <div className="text-yellow-400 font-semibold text-lg mb-4">{service.price}</div>
                  <Button 
                    className={`w-full transition-all duration-300 ${
                      service.popular
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black'
                        : 'border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                    }`}
                    variant={service.popular ? "default" : "outline"}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-12 rounded-3xl border border-yellow-400/20 mb-16">
          <h3 className="text-4xl font-ballet gold-text-gradient text-center mb-12">Projected Annual Revenue</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 9.91M</div>
              <div className="text-white font-medium mb-1">Wedding Services</div>
              <div className="text-gray-400 text-sm">Primary revenue stream</div>
            </div>
            
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 1.37M</div>
              <div className="text-white font-medium mb-1">Corporate Events</div>
              <div className="text-gray-400 text-sm">Growing market segment</div>
            </div>
            
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 1.41M</div>
              <div className="text-white font-medium mb-1">Real Estate</div>
              <div className="text-gray-400 text-sm">Underserved opportunity</div>
            </div>
            
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 1.41M</div>
              <div className="text-white font-medium mb-1">Personal Branding</div>
              <div className="text-gray-400 text-sm">Digital age demand</div>
            </div>
            
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 1.26M</div>
              <div className="text-white font-medium mb-1">Restaurant & F&B</div>
              <div className="text-gray-400 text-sm">Social media driven</div>
            </div>
            
            <div className="text-center p-6 bg-yellow-400/10 rounded-2xl">
              <div className="text-2xl font-bold text-yellow-400 mb-2">PKR 0.37M</div>
              <div className="text-white font-medium mb-1">Education & Training</div>
              <div className="text-gray-400 text-sm">Community building</div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <div className="text-4xl font-bold text-yellow-400 mb-2">PKR 15.73M</div>
            <div className="text-xl text-white">Total Projected Annual Revenue</div>
          </div>
        </div>

        {/* Process Section */}
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-12 rounded-3xl border border-yellow-400/20">
          <h3 className="text-4xl font-ballet gold-text-gradient text-center mb-12">Our Professional Process</h3>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', description: 'Understanding your vision and cultural requirements' },
              { step: '02', title: 'Planning', description: 'Detailed timeline, shot list, and logistics coordination' },
              { step: '03', title: 'Execution', description: 'Professional photography and videography services' },
              { step: '04', title: 'Delivery', description: 'Edited photos, albums, and digital galleries delivered' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-black font-bold text-xl">{item.step}</span>
                </div>
                <h4 className="text-xl font-playfair text-white mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
