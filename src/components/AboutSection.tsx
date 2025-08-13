import React from 'react';
import { Heart, Award, Users, MapPin, Camera, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSection = () => {
  return (
    <section id="about" className="py-20 px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Ornate background decorations */}
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full"></div>
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-6xl font-ballet gold-text-gradient mb-6">
            About Alveena's Photography
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-6"></div>
          <p className="text-2xl text-gray-300 font-cormorant italic max-w-3xl mx-auto">
            "Capturing love, one timeless frame at a time."
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div className="space-y-8">
            <div className="ornate-border-deluxe p-8 rounded-3xl bg-gradient-to-br from-yellow-400/10 to-yellow-600/10">
              <h3 className="text-3xl font-cormorant text-white mb-6">Our Journey</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Beginning in 2016 as a freelance photographer, Alveena has crafted an eight-year journey deeply rooted in understanding South Asian wedding traditions. From early Mehndi ceremonies to grand Baraat processions, building a distinguished reputation throughout Gujranwala, Lahore, Sialkot, and Gujrat regions.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                By 2018, her genuine respect for cultural ceremonies and ability to capture the essence of Nikah, Sangeet, and Walima celebrations had earned regular bookings from families who valued authentic representation. Growing season by season until reaching peak capacity in 2021-2023. After her own marriage in 2024, Alveena took a strategic pause to develop her vision for the next chapter.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Now preparing for a 2026 return, this hiatus allows for strategic planning, ensuring that when we resume operations, we'll deliver an even more refined and purposeful photography experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Camera className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-cormorant text-white mb-2">2016-2023</h4>
              <p className="text-gray-400 text-sm">Eight Years of Growth</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Heart className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-cormorant text-white mb-2">Peak Years</h4>
              <p className="text-gray-400 text-sm">Established Excellence</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Users className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-cormorant text-white mb-2">Strategic</h4>
              <p className="text-gray-400 text-sm">Planning Phase</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 p-6 rounded-2xl border border-yellow-400/20 text-center">
              <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-xl font-cormorant text-white mb-2">2026</h4>
              <p className="text-gray-400 text-sm">Return Season</p>
            </div>
          </div>
        </div>

        {/* Mission & Values */}
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-12 rounded-3xl border border-yellow-400/20 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-ballet gold-text-gradient mb-6">Our Philosophy</h3>
            <p className="text-xl text-gray-300 font-cormorant italic max-w-3xl mx-auto">
              "Every pause in artistry is preparation for greater excellence. Our strategic hiatus ensures that when we return, we bring not just experience, but evolved vision to every celebration we capture."
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-cormorant text-white mb-3">Cultural Heritage Mastery</h4>
              <p className="text-gray-400 text-sm">Eight years specializing in Nikah, Mehndi, Sangeet, Haldi, Baraat, and Walima ceremonies with profound respect for tradition</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-cormorant text-white mb-3">Proven Excellence</h4>
              <p className="text-gray-400 text-sm">From freelance beginnings to peak-capacity bookings through consistent artistic growth</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-black" />
              </div>
              <h4 className="text-xl font-cormorant text-white mb-3">Strategic Vision</h4>
              <p className="text-gray-400 text-sm">Currently developing next-generation approaches for 2026 season return</p>
            </div>
          </div>
        </div>

        {/* Competitive Advantages */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-cormorant text-white mb-8 text-center">Why Our Approach Matters</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-3 flex-shrink-0"></div>
              <div>
                <h4 className="text-lg font-medium text-white mb-2">Evolutionary Growth</h4>
                <p className="text-gray-400">Eight years of continuous learning, from freelance foundations to peak-season mastery.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-3 flex-shrink-0"></div>
              <div>
                <h4 className="text-lg font-medium text-white mb-2">Strategic Positioning</h4>
                <p className="text-gray-400">Taking intentional time to develop enhanced approaches ensures exceptional service upon return.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mt-3 flex-shrink-0"></div>
              <div>
                <h4 className="text-lg font-medium text-white mb-2">Regional Cultural Expertise</h4>
                <p className="text-gray-400">Deep understanding of family traditions and ceremonial customs across Gujranwala, Lahore, Sialkot, and Gujrat regions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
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

export default AboutSection;
