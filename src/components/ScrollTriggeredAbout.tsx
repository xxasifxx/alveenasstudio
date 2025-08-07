
import React, { useState, useEffect, useRef } from 'react';
import { Heart, Award, Users, MapPin, Camera, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ScrollTriggeredAbout = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const observers = new Map<string, IntersectionObserver>();

    Object.keys(sectionRefs.current).forEach(sectionId => {
      const element = sectionRefs.current[sectionId];
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setVisibleSections(prev => new Set(prev).add(sectionId));
            }
          });
        },
        { threshold: 0.2, rootMargin: '-50px' }
      );

      observer.observe(element);
      observers.set(sectionId, observer);
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  const setSectionRef = (sectionId: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[sectionId] = el;
  };

  const isVisible = (sectionId: string) => visibleSections.has(sectionId);

  return (
    <section id="about" className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto relative">
        {/* Header Section */}
        <div 
          ref={setSectionRef('header')}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible('header') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20'
          }`}
        >
          <h2 className="text-6xl font-ballet gold-text-gradient mb-6">
            About Alveena's Photography
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
          <p className="text-2xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            "Capturing love, one timeless frame at a time."
          </p>
        </div>

        {/* Journey Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div 
            ref={setSectionRef('journey-text')}
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible('journey-text') 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="ornate-border-deluxe p-8 rounded-3xl bg-gradient-to-br from-yellow-400/10 to-yellow-600/10">
              <h3 className="text-3xl font-playfair text-white mb-6">Our Journey</h3>
              
              {/* 2016-2018 Beginning */}
              <div 
                ref={setSectionRef('timeline-start')}
                className={`mb-6 transition-all duration-800 delay-500 ${
                  isVisible('timeline-start') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-yellow-400 font-semibold">2016-2018: The Foundation</span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Beginning as a freelance photographer, Alveena crafted her artistic vision through early on-call assignments, building the foundation of what would become a distinguished reputation throughout the region.
                </p>
              </div>

              {/* 2018-2021 Growth */}
              <div 
                ref={setSectionRef('timeline-growth')}
                className={`mb-6 transition-all duration-800 delay-700 ${
                  isVisible('timeline-growth') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-yellow-400 font-semibold">2018-2021: Rising Excellence</span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Consistent quality and cultural sensitivity earned regular bookings across Gujranwala, Lahore, Sialkot, and Gujrat regions, growing season by season through word-of-mouth recommendations.
                </p>
              </div>

              {/* 2021-2023 Peak */}
              <div 
                ref={setSectionRef('timeline-peak')}
                className={`mb-6 transition-all duration-800 delay-900 ${
                  isVisible('timeline-peak') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-yellow-400 font-semibold">2021-2023: Peak Achievement</span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Reached peak capacity bookings, establishing herself as a sought-after photographer known for capturing the authentic essence of South Asian celebrations with artistic excellence.
                </p>
              </div>

              {/* 2024-2026 Strategic Phase */}
              <div 
                ref={setSectionRef('timeline-future')}
                className={`transition-all duration-800 delay-1100 ${
                  isVisible('timeline-future') 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-yellow-400 font-semibold">2024-2026: Strategic Evolution</span>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  After marriage in 2024, taking intentional time for strategic planning and vision development, preparing for a 2026 return with enhanced approaches and refined artistic direction.
                </p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div 
            ref={setSectionRef('stats-grid')}
            className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-600 ${
              isVisible('stats-grid') 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-20'
            }`}
          >
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Camera className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-playfair text-white mb-2">2016-2023</h4>
              <p className="text-gray-400 text-sm">Eight Years of Growth</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Heart className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-playfair text-white mb-2">Peak Years</h4>
              <p className="text-gray-400 text-sm">Established Excellence</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Users className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-playfair text-white mb-2">Strategic</h4>
              <p className="text-gray-400 text-sm">Planning Phase</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-playfair text-white mb-2">2026</h4>
              <p className="text-gray-400 text-sm">Return Season</p>
            </div>
          </div>
        </div>

        {/* Philosophy Section */}
        <div 
          ref={setSectionRef('philosophy')}
          className={`bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-12 rounded-3xl border border-yellow-400/20 mb-16 transition-all duration-1000 delay-800 ${
            isVisible('philosophy') 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 translate-y-20 scale-95'
          }`}
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-ballet gold-text-gradient mb-6">Our Philosophy</h3>
            <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
              "Every pause in artistry is preparation for greater excellence. Our strategic hiatus ensures that when we return, we bring not just experience, but evolved vision to every celebration we capture."
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Cultural Mastery',
                description: 'Eight years of specializing in South Asian celebrations with deep cultural understanding',
                delay: 'delay-1000'
              },
              {
                icon: Award,
                title: 'Proven Excellence',
                description: 'From freelance beginnings to peak-capacity bookings through consistent artistic growth',
                delay: 'delay-1200'
              },
              {
                icon: Users,
                title: 'Strategic Vision',
                description: 'Currently developing next-generation approaches for 2026 season return',
                delay: 'delay-1400'
              }
            ].map((item, index) => (
              <div 
                key={index}
                ref={setSectionRef(`philosophy-${index}`)}
                className={`text-center transition-all duration-800 ${item.delay} ${
                  isVisible(`philosophy-${index}`) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
                }`}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-black" />
                </div>
                <h4 className="text-xl font-playfair text-white mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Competitive Advantages */}
        <div 
          ref={setSectionRef('advantages')}
          className={`max-w-4xl mx-auto transition-all duration-1000 delay-1000 ${
            isVisible('advantages') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-20'
          }`}
        >
          <h3 className="text-3xl font-playfair text-white mb-8 text-center">Why Our Approach Matters</h3>
          <div className="space-y-6">
            {[
              {
                title: 'Evolutionary Growth',
                description: 'Eight years of continuous learning, from freelance foundations to peak-season mastery.',
                delay: 'delay-1200'
              },
              {
                title: 'Strategic Positioning',
                description: 'Taking intentional time to develop enhanced approaches ensures exceptional service upon return.',
                delay: 'delay-1400'
              },
              {
                title: 'Regional Expertise',
                description: 'Deep understanding of celebration traditions across Gujranwala, Lahore, Sialkot, and Gujrat regions.',
                delay: 'delay-1600'
              }
            ].map((advantage, index) => (
              <div 
                key={index}
                ref={setSectionRef(`advantage-${index}`)}
                className={`flex items-start gap-4 transition-all duration-800 ${advantage.delay} ${
                  isVisible(`advantage-${index}`) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 -translate-x-10'
                }`}
              >
                <div className="w-2 h-2 bg-yellow-400 rounded-full mt-3 flex-shrink-0"></div>
                <div>
                  <h4 className="text-lg font-medium text-white mb-2">{advantage.title}</h4>
                  <p className="text-gray-400">{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div 
          ref={setSectionRef('cta')}
          className={`text-center mt-16 transition-all duration-1000 delay-1800 ${
            isVisible('cta') 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 translate-y-10 scale-95'
          }`}
        >
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black px-10 py-4 text-xl font-semibold transition-all duration-300 hover:scale-105"
          >
            <Heart className="mr-2 h-5 w-5" />
            Connect for 2026 Season
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ScrollTriggeredAbout;
