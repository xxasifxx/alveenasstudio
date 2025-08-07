
import React, { useState } from 'react';
import { Target, TrendingUp, DollarSign, Eye, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const CompetitorIntelligence = () => {
  const [selectedMetric, setSelectedMetric] = useState('pricing');

  const competitors = [
    {
      name: 'Studio Elite',
      followers: '45K',
      avgPrice: '$3,200',
      bookings: '~85/month',
      engagement: '2.4%',
      strongSuit: 'Corporate Events',
      weakness: 'Limited Cultural Understanding',
      threat: 'Medium'
    },
    {
      name: 'Cultural Lens',
      followers: '28K',
      avgPrice: '$4,100',
      bookings: '~62/month',
      engagement: '4.1%',
      strongSuit: 'Traditional Weddings',
      weakness: 'Poor Social Media Presence',
      threat: 'Low'
    },
    {
      name: 'Modern Captures',
      followers: '67K',
      avgPrice: '$2,800',
      bookings: '~120/month',
      engagement: '3.2%',
      strongSuit: 'Social Media Content',
      weakness: 'Higher Prices, Less Cultural Expertise',
      threat: 'High'
    }
  ];

  const metrics = [
    {
      id: 'pricing',
      name: 'Pricing Intelligence',
      icon: DollarSign,
      color: 'from-green-500 to-emerald-500',
      data: [
        { competitor: 'Studio Elite', value: '$3,200', change: '+5%', status: 'above' },
        { competitor: 'Cultural Lens', value: '$4,100', change: '+12%', status: 'above' },
        { competitor: 'Modern Captures', value: '$2,800', change: '-3%', status: 'below' },
        { competitor: 'Our Rate', value: '$3,800', change: '+8%', status: 'optimal' }
      ]
    },
    {
      id: 'social',
      name: 'Social Performance',
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500',
      data: [
        { competitor: 'Studio Elite', value: '2.4%', change: '-0.2%', status: 'below' },
        { competitor: 'Cultural Lens', value: '4.1%', change: '+0.8%', status: 'above' },
        { competitor: 'Modern Captures', value: '3.2%', change: '+0.1%', status: 'even' },
        { competitor: 'Our Performance', value: '6.8%', change: '+1.4%', status: 'optimal' }
      ]
    },
    {
      id: 'availability',
      name: 'Market Availability',
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      data: [
        { competitor: 'Studio Elite', value: '78%', change: '+5%', status: 'high' },
        { competitor: 'Cultural Lens', value: '45%', change: '-8%', status: 'low' },
        { competitor: 'Modern Captures', value: '89%', change: '+12%', status: 'high' },
        { competitor: 'Market Average', value: '71%', change: '+3%', status: 'baseline' }
      ]
    }
  ];

  const activeMetric = metrics.find(m => m.id === selectedMetric) || metrics[0];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Competitor Intelligence Center
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Real-time market intelligence that gives you unfair competitive advantages. 
            Know what your competitors are doing before they know it themselves.
          </p>
        </div>

        {/* Metric Selector */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <Button
                key={metric.id}
                variant={selectedMetric === metric.id ? "default" : "outline"}
                className={`rounded-full px-6 py-3 transition-all duration-300 ${
                  selectedMetric === metric.id
                    ? `bg-gradient-to-r ${metric.color} text-white shadow-lg scale-105`
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
                onClick={() => setSelectedMetric(metric.id)}
              >
                <Icon className="w-5 h-5 mr-2" />
                {metric.name}
              </Button>
            );
          })}
        </div>

        {/* Competitor Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {competitors.map((competitor, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">{competitor.name}</h3>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  competitor.threat === 'High' ? 'bg-red-500/20 text-red-300' :
                  competitor.threat === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' :
                  'bg-green-500/20 text-green-300'
                }`}>
                  {competitor.threat} Threat
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Followers</span>
                  <span className="text-white font-semibold">{competitor.followers}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Avg. Price</span>
                  <span className="text-white font-semibold">{competitor.avgPrice}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Monthly Bookings</span>
                  <span className="text-white font-semibold">{competitor.bookings}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Engagement</span>
                  <span className="text-white font-semibold">{competitor.engagement}</span>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="mb-3">
                  <div className="text-green-400 text-sm font-medium mb-1">Strength</div>
                  <div className="text-white text-sm">{competitor.strongSuit}</div>
                </div>
                <div>
                  <div className="text-red-400 text-sm font-medium mb-1">Weakness</div>
                  <div className="text-white text-sm">{competitor.weakness}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Metric Analysis */}
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">{activeMetric.name} Analysis</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeMetric.data.map((item, index) => (
              <div key={index} className="bg-white/10 rounded-2xl p-4">
                <div className="text-white font-medium mb-2">{item.competitor}</div>
                <div className="text-2xl font-bold text-white mb-2">{item.value}</div>
                <div className={`text-sm font-medium ${
                  item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
                }`}>
                  {item.change} vs last month
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Market Opportunities */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            AI-Identified Market Opportunities
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-2xl p-6">
              <Target className="w-8 h-8 text-green-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Price Gap Opportunity</h4>
              <p className="text-purple-200 text-sm mb-3">
                Modern Captures dropped prices 3%. Window to capture their premium clients with superior cultural expertise.
              </p>
              <div className="text-green-400 font-medium text-sm">Recommended Action: Targeted outreach campaign</div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-6">
              <MapPin className="w-8 h-8 text-blue-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Venue Partnership Gap</h4>
              <p className="text-purple-200 text-sm mb-3">
                3 premium venues have no exclusive photographer partnerships. First-mover advantage available.
              </p>
              <div className="text-blue-400 font-medium text-sm">Recommended Action: Partnership proposals ready</div>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-6">
              <Users className="w-8 h-8 text-yellow-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Cultural Market Dominance</h4>
              <p className="text-purple-200 text-sm mb-3">
                Pakistani wedding season approaching. Competitors lack cultural specialization and female teams.
              </p>
              <div className="text-yellow-400 font-medium text-sm">Recommended Action: Cultural campaign launch</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitorIntelligence;
