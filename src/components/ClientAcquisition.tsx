import React, { useState } from 'react';
import { Zap, Target, Brain, TrendingUp, Users, MessageCircle, Calendar, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ClientAcquisition = () => {
  const [activeStrategy, setActiveStrategy] = useState('predictive');

  const strategies = [
    {
      id: 'predictive',
      name: 'Meaningful Connections',
      icon: Brain,
      description: 'Understanding families who value capturing their sacred moments',
      color: 'from-purple-500 to-indigo-500',
      stats: { accuracy: '89%', leadQuality: '94%', conversionBoost: '+267%' }
    },
    {
      id: 'behavioral',
      name: 'Cultural Understanding',
      icon: Target,
      description: 'Recognizing the importance of tradition in family celebrations',
      color: 'from-blue-500 to-cyan-500',
      stats: { accuracy: '76%', leadQuality: '87%', conversionBoost: '+189%' }
    },
    {
      id: 'social',
      name: 'Celebration Discovery',
      icon: TrendingUp,
      description: 'Finding families planning their special cultural celebrations',
      color: 'from-green-500 to-emerald-500',
      stats: { accuracy: '82%', leadQuality: '91%', conversionBoost: '+203%' }
    },
    {
      id: 'referral',
      name: 'Community Recommendations',
      icon: Users,
      description: 'Building trust through authentic family recommendations',
      color: 'from-yellow-500 to-orange-500',
      stats: { accuracy: '95%', leadQuality: '98%', conversionBoost: '+340%' }
    }
  ];

  const celebrationMoments = [
    {
      signal: 'Engagement Celebrations',
      description: 'Couples sharing their joyful engagement moments',
      confidence: '92%',
      timeframe: '6-12 months',
      volume: '1,247 families celebrating this month'
    },
    {
      signal: 'Venue Selections',
      description: 'Families choosing venues for their special celebrations',
      confidence: '88%',
      timeframe: '3-8 months',
      volume: '834 families planning this month'
    },
    {
      signal: 'Wedding Planning Journey',
      description: 'Families researching and planning their dream celebrations',
      confidence: '74%',
      timeframe: '2-10 months',
      volume: '2,156 families preparing this month'
    },
    {
      signal: 'Cultural Ceremony Planning',
      description: 'Families honoring traditions with cultural ceremony preparations',
      confidence: '96%',
      timeframe: '1-6 months',
      volume: '687 families celebrating heritage this month'
    }
  ];

  const activeStrategy_ = strategies.find(s => s.id === activeStrategy) || strategies[0];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Connecting with Families Who Value Sacred Moments
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            We understand the importance of finding the right photographer for your story. 
            Through cultural understanding and authentic connections, we help families discover 
            photography that honors their traditions and celebrates their most precious moments.
          </p>
        </div>

        {/* Strategy Selector */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {strategies.map((strategy) => {
            const Icon = strategy.icon;
            const isActive = activeStrategy === strategy.id;
            
            return (
              <div
                key={strategy.id}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 ${
                  isActive 
                    ? 'scale-105 shadow-2xl' 
                    : 'hover:scale-102 hover:shadow-xl'
                }`}
                onClick={() => setActiveStrategy(strategy.id)}
              >
                <div className={`bg-gradient-to-br ${strategy.color} p-6 h-full`}>
                  <div className="bg-white/20 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-white font-bold text-xl mb-2">{strategy.name}</h3>
                  <p className="text-white/80 text-sm mb-4 leading-relaxed">{strategy.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Accuracy</span>
                      <span className="text-white font-bold">{strategy.stats.accuracy}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Lead Quality</span>
                      <span className="text-white font-bold">{strategy.stats.leadQuality}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70 text-xs">Conversion</span>
                      <span className="text-white font-bold">{strategy.stats.conversionBoost}</span>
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

        {/* Celebration Moments */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10 mb-12">
          <h3 className="text-2xl font-bold text-white mb-8">Sacred Celebration Moments</h3>
          <div className="grid lg:grid-cols-2 gap-6">
            {celebrationMoments.map((signal, index) => (
              <div key={index} className="bg-white/10 rounded-2xl p-6 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-bold text-lg">{signal.signal}</h4>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    parseInt(signal.confidence) >= 90 ? 'bg-green-500/20 text-green-300' :
                    parseInt(signal.confidence) >= 80 ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-blue-500/20 text-blue-300'
                  }`}>
                    {signal.confidence} confidence
                  </div>
                </div>
                
                <p className="text-purple-200 text-sm mb-4">{signal.description}</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-purple-300 text-xs mb-1">Typical Timeframe</div>
                    <div className="text-white font-medium">{signal.timeframe}</div>
                  </div>
                  <div>
                    <div className="text-purple-300 text-xs mb-1">Detection Volume</div>
                    <div className="text-white font-medium">{signal.volume}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Connection Journey */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Our Connection Journey</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-purple-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">1</div>
                <div>
                  <h4 className="text-white font-medium mb-1">Understanding Your Story</h4>
                  <p className="text-purple-200 text-sm">We listen to families sharing their celebration plans</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">2</div>
                <div>
                  <h4 className="text-white font-medium mb-1">Cultural Appreciation</h4>
                  <p className="text-purple-200 text-sm">Recognizing the beauty and significance of your traditions</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-green-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">3</div>
                <div>
                  <h4 className="text-white font-medium mb-1">Authentic Connection</h4>
                  <p className="text-purple-200 text-sm">Sharing our passion for capturing sacred moments</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-yellow-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-bold text-sm">4</div>
                <div>
                  <h4 className="text-white font-medium mb-1">Perfect Match</h4>
                  <p className="text-purple-200 text-sm">Creating photography packages that honor your vision</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Sacred Moments Shared</h3>
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                <div>
                  <div className="text-white font-medium">Families Connected</div>
                  <div className="text-purple-200 text-sm">Building meaningful relationships</div>
                </div>
                <div className="text-2xl font-bold text-green-400">2,847</div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                <div>
                  <div className="text-white font-medium">Upcoming Celebrations</div>
                  <div className="text-purple-200 text-sm">Ready to begin their story</div>
                </div>
                <div className="text-2xl font-bold text-yellow-400">156</div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                <div>
                  <div className="text-white font-medium">This Week's Stories</div>
                  <div className="text-purple-200 text-sm">New families joining our journey</div>
                </div>
                <div className="text-2xl font-bold text-blue-400">23</div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                <div>
                  <div className="text-white font-medium">Celebration Value</div>
                  <div className="text-purple-200 text-sm">Sacred moments to capture</div>
                </div>
                <div className="text-2xl font-bold text-purple-400">₨34.7L</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sacred Stories */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Sacred Moments, Beautiful Connections
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <Crown className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">The Dream Venue</h4>
              <p className="text-purple-200 text-sm">
                A family shared their venue selection journey. Our understanding of their vision led to capturing their perfect luxury celebration.
              </p>
            </div>
            
            <div className="text-center">
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">The Modern Couple</h4>
              <p className="text-purple-200 text-sm">
                Their love for sharing moments online inspired our social-ready photography package that perfectly captured their style.
              </p>
            </div>
            
            <div className="text-center">
              <Calendar className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h4 className="text-white font-bold text-lg mb-2">The Heritage Celebration</h4>
              <p className="text-purple-200 text-sm">
                Their traditional ceremony planning revealed deep cultural values. Our cultural expertise honored their heritage beautifully.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientAcquisition;
