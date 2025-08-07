
import React from 'react';
import { Users, Heart, Briefcase, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PersonaDashboardProps {
  currentPersona: string;
  setCurrentPersona: (persona: string) => void;
}

const PersonaDashboard = ({ currentPersona, setCurrentPersona }: PersonaDashboardProps) => {
  const personas = [
    {
      id: 'modern-couple',
      name: 'Modern Couples',
      icon: Heart,
      description: 'Young, social media savvy couples who discovered us through TikTok and Instagram',
      stats: { conversion: '34%', avgValue: '$4,200', platform: 'TikTok/Instagram' },
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 'traditional-family',
      name: 'Traditional Families',
      icon: Users,
      description: 'Families focused on cultural traditions and elegant, sophisticated presentations',
      stats: { conversion: '28%', avgValue: '$5,800', platform: 'Facebook/Google' },
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'corporate-clients',
      name: 'Corporate Clients',
      icon: Briefcase,
      description: 'Professional headshots, corporate events, and commercial photography',
      stats: { conversion: '45%', avgValue: '$3,500', platform: 'LinkedIn/Google' },
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'luxury-events',
      name: 'Luxury Events',
      icon: Star,
      description: 'High-end celebrations requiring premium service and discretion',
      stats: { conversion: '52%', avgValue: '$12,000', platform: 'Referrals/Direct' },
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Dynamic Persona Intelligence
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Every visitor gets a completely personalized experience based on their digital behavior, 
            demographics, and cultural preferences. Watch conversion rates skyrocket.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {personas.map((persona) => {
            const Icon = persona.icon;
            const isActive = currentPersona === persona.id;
            
            return (
              <div
                key={persona.id}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 ${
                  isActive 
                    ? 'scale-105 shadow-2xl' 
                    : 'hover:scale-102 hover:shadow-xl'
                }`}
                onClick={() => setCurrentPersona(persona.id)}
              >
                <div className={`bg-gradient-to-br ${persona.color} p-6 h-full`}>
                  <div className="bg-white/20 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-white font-bold text-xl mb-2">{persona.name}</h3>
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">{persona.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Conversion Rate</span>
                      <span className="text-white font-bold">{persona.stats.conversion}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Avg. Value</span>
                      <span className="text-white font-bold">{persona.stats.avgValue}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Top Platform</span>
                      <span className="text-white font-bold text-xs">{persona.stats.platform}</span>
                    </div>
                  </div>
                  
                  {isActive && (
                    <div className="absolute inset-0 border-4 border-white/50 rounded-2xl animate-pulse" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-white mb-4">Real-Time Persona Adaptation</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">89%</div>
              <div className="text-purple-200">Higher engagement with personalized content</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">156%</div>
              <div className="text-purple-200">Increase in booking conversion rates</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">240%</div>
              <div className="text-purple-200">Growth in average client value</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaDashboard;
