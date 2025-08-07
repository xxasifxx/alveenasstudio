import React, { useState } from 'react';
import { Globe, Heart, Camera, Star, Users, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import OptimizedImage from './OptimizedImage';

const CulturalSpecialization = () => {
  const [activeCulture, setActiveCulture] = useState('pakistani');

  const cultures = [
    {
      id: 'pakistani',
      name: 'Pakistani Weddings',
      icon: Crown,
      description: 'Mehndi, Nikah, Walima ceremonies with traditional elegance',
      specialties: ['Mehndi Photography', 'Nikah Ceremonies', 'Traditional Portraits', 'Family Gatherings'],
      stats: { bookings: 156, avgValue: '$5,200', satisfaction: '98%' },
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'indian',
      name: 'Indian Celebrations',
      icon: Star,
      description: 'Vibrant ceremonies with rich cultural traditions',
      specialties: ['Sangeet Photography', 'Haldi Ceremonies', 'Reception Events', 'Religious Rituals'],
      stats: { bookings: 89, avgValue: '$4,800', satisfaction: '97%' },
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'bengali',
      name: 'Bengali Traditions',
      icon: Heart,
      description: 'Traditional Bengali ceremonies and cultural events',
      specialties: ['Gaye Holud', 'Traditional Weddings', 'Cultural Events', 'Family Portraits'],
      stats: { bookings: 67, avgValue: '$4,500', satisfaction: '99%' },
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'modern-fusion',
      name: 'Modern Fusion',
      icon: Globe,
      description: 'Contemporary celebrations blending multiple cultures',
      specialties: ['Fusion Ceremonies', 'Destination Weddings', 'Contemporary Portraits', 'International Events'],
      stats: { bookings: 124, avgValue: '$7,200', satisfaction: '96%' },
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const activeCultureData = cultures.find(c => c.id === activeCulture) || cultures[0];
  const Icon = activeCultureData.icon;

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-ballet gold-text-gradient mb-6 brand-flourish relative">
            Sacred Cultural Traditions
          </h2>
          <p className="text-xl text-gray-300 font-playfair italic max-w-3xl mx-auto">
            Every celebration tells a unique story rooted in beautiful traditions. We honor 
            each culture's sacred moments with authentic understanding and respectful artistry.
          </p>
        </div>

        {/* Culture Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {cultures.map((culture) => (
            <Button
              key={culture.id}
              variant={activeCulture === culture.id ? "ornate" : "ornate-outline"}
              size="ornate"
              className={`rounded-full font-playfair ornate-transition ${
                activeCulture === culture.id
                  ? 'ornate-border-deluxe'
                  : 'ornate-hover'
              }`}
              onClick={() => setActiveCulture(culture.id)}
            >
              <culture.icon className="w-5 h-5 mr-2" />
              {culture.name}
            </Button>
          ))}
        </div>

        {/* Active Culture Display */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-3 sacred-card rounded-full px-6 py-3 mb-6 ornate-border">
                <Icon className="w-6 h-6 text-yellow-400" />
                <span className="gold-text-gradient font-playfair font-semibold text-lg">{activeCultureData.name}</span>
              </div>
              
              <p className="text-xl text-gray-300 font-playfair italic mb-8">{activeCultureData.description}</p>
              
              <div className="grid grid-cols-2 gap-4">
                {activeCultureData.specialties.map((specialty, index) => (
                  <div key={index} className="sacred-card rounded-xl p-4 ornate-border ornate-hover">
                    <Camera className="w-6 h-6 text-yellow-400 mb-2" />
                    <div className="text-gray-200 font-playfair font-medium">
                      {specialty.includes('Mehndi') && <span className="mehndi-accent">Mehndi</span>}
                      {specialty.includes('Nikah') && <span className="nikah-accent">Nikah</span>}
                      {specialty.includes('Walima') && <span className="walima-accent">Walima</span>}
                      {!specialty.includes('Mehndi') && !specialty.includes('Nikah') && !specialty.includes('Walima') && specialty}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="sacred-card rounded-2xl p-6 ornate-border cultural-pattern">
              <h4 className="gold-text-gradient font-ballet text-xl mb-4 text-center">Sacred Moments Captured</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{activeCultureData.stats.bookings}</div>
                  <div className="text-gray-300 text-sm font-playfair">Celebrations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{activeCultureData.stats.avgValue}</div>
                  <div className="text-gray-300 text-sm font-playfair">Investment</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{activeCultureData.stats.satisfaction}</div>
                  <div className="text-gray-300 text-sm font-playfair">Joy Shared</div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden group cursor-pointer">
                  <OptimizedImage
                    src={`https://images.unsplash.com/photo-${1580000000000 + i * 1000000}-${Math.random().toString(36).substr(2, 9)}?w=400&h=400&fit=crop`}
                    alt={`${activeCultureData.name} ${i}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    priority={i <= 2}
                    onLoad={() => {}}
                    onError={() => {}}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cultural Sensitivity Features */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Cultural Intelligence Features
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Users className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">All-Female Teams</h4>
              <p className="text-purple-200">Specialized female photography teams for traditional and religious ceremonies requiring cultural sensitivity.</p>
            </div>
            
            <div className="text-center">
              <Camera className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">Ceremonial Expertise</h4>
              <p className="text-purple-200">Deep understanding of religious traditions, ceremonial timing, and cultural protocols for authentic documentation.</p>
            </div>
            
            <div className="text-center">
              <Globe className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">Language Support</h4>
              <p className="text-purple-200">Multi-language communication and culturally appropriate presentation materials for diverse communities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulturalSpecialization;
