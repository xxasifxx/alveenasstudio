import React, { useState } from 'react';
import { Instagram, MessageCircle, TrendingUp, Share2, Play, Heart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SocialIntegration = () => {
  const [activeView, setActiveView] = useState('tiktok');

  const socialPlatforms = [
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: Play,
      engagement: '2.4M',
      conversion: '34%',
      avgViews: '180K',
      color: 'from-pink-500 to-red-500'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: Instagram,
      engagement: '1.8M',
      conversion: '28%',
      avgViews: '95K',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'stories',
      name: 'Stories',
      icon: MessageCircle,
      engagement: '890K',
      conversion: '42%',
      avgViews: '67K',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  const contentTypes = {
    tiktok: [
      { type: 'Mehndi Time-lapse', performance: '95%', views: '340K' },
      { type: 'Behind the Scenes', performance: '87%', views: '280K' },
      { type: 'Cultural Tutorials', performance: '92%', views: '195K' },
      { type: 'Transformation Videos', performance: '89%', views: '220K' }
    ],
    instagram: [
      { type: 'Portfolio Carousels', performance: '78%', views: '120K' },
      { type: 'Client Features', performance: '85%', views: '95K' },
      { type: 'Jewelry Details', performance: '91%', views: '150K' },
      { type: 'Venue Showcases', performance: '73%', views: '88K' }
    ],
    stories: [
      { type: 'Live Shoots', performance: '96%', views: '45K' },
      { type: 'Quick Tips', performance: '88%', views: '38K' },
      { type: 'Client Testimonials', performance: '94%', views: '52K' },
      { type: 'Price Reveals', performance: '79%', views: '29K' }
    ]
  };

  const activePlatform = socialPlatforms.find(p => p.id === activeView) || socialPlatforms[0];
  const activeContent = contentTypes[activeView] || contentTypes.tiktok;

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Sharing Sacred Moments with the World
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Thoughtful content creation that honors your story and connects with families who value authentic photography. 
            Every post crafted to inspire and celebrate the beauty of cultural traditions.
          </p>
        </div>

        {/* Platform Selector */}
        <div className="flex justify-center gap-4 mb-12">
          {socialPlatforms.map((platform) => {
            const Icon = platform.icon;
            return (
              <Button
                key={platform.id}
                variant={activeView === platform.id ? "default" : "outline"}
                className={`rounded-full px-6 py-3 transition-all duration-300 ${
                  activeView === platform.id
                    ? `bg-gradient-to-r ${platform.color} text-white shadow-lg scale-105`
                    : 'border-white/30 text-white hover:bg-white/10'
                }`}
                onClick={() => setActiveView(platform.id)}
              >
                <Icon className="w-5 h-5 mr-2" />
                {platform.name}
              </Button>
            );
          })}
        </div>

        {/* Platform Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className={`bg-gradient-to-br ${activePlatform.color} rounded-2xl p-6 text-white`}>
            <TrendingUp className="w-8 h-8 mb-4" />
            <div className="text-3xl font-bold mb-2">{activePlatform.engagement}</div>
            <div className="text-white/80">Total Engagement</div>
          </div>
          
          <div className={`bg-gradient-to-br ${activePlatform.color} rounded-2xl p-6 text-white`}>
            <Share2 className="w-8 h-8 mb-4" />
            <div className="text-3xl font-bold mb-2">{activePlatform.conversion}</div>
            <div className="text-white/80">Conversion Rate</div>
          </div>
          
          <div className={`bg-gradient-to-br ${activePlatform.color} rounded-2xl p-6 text-white`}>
            <Eye className="w-8 h-8 mb-4" />
            <div className="text-3xl font-bold mb-2">{activePlatform.avgViews}</div>
            <div className="text-white/80">Avg. Views</div>
          </div>
        </div>

        {/* Content Performance */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Top Performing Content</h3>
            <div className="space-y-4">
              {activeContent.map((content, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                  <div>
                    <div className="text-white font-medium">{content.type}</div>
                    <div className="text-purple-200 text-sm">{content.views} views</div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 font-bold">{content.performance}</div>
                    <div className="text-purple-200 text-sm">Success Rate</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">AI Content Optimizer</h3>
            <div className="space-y-6">
              <div className="p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-xl border border-green-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span className="text-white font-medium">Trending Opportunity</span>
                </div>
                <p className="text-green-200 text-sm">
                  "Mehndi transformation" hashtag trending +340%. Post recommended for Thursday 7PM.
                </p>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <Share2 className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-medium">Cross-Platform Sync</span>
                </div>
                <p className="text-blue-200 text-sm">
                  Instagram post scheduled to auto-adapt for TikTok and Stories with optimized formats.
                </p>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <span className="text-white font-medium">Engagement Prediction</span>
                </div>
                <p className="text-pink-200 text-sm">
                  Behind-the-scenes content predicted to generate 85% more saves based on audience behavior.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Content Creation Features */}
        <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Thoughtful Content Creation
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Perfect Timing</h4>
              <p className="text-purple-200 text-sm">Understanding when families are most engaged to share your beautiful work</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Share2 className="w-8 h-8 text-blue-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Multi-Platform Sharing</h4>
              <p className="text-purple-200 text-sm">Beautifully formatted content that looks perfect across all social platforms</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-yellow-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Meaningful Captions</h4>
              <p className="text-purple-200 text-sm">Stories that honor your celebration and connect with families who share your values</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-pink-400" />
              </div>
              <h4 className="text-white font-bold mb-2">Community Growth</h4>
              <p className="text-purple-200 text-sm">Building authentic connections with families who appreciate cultural photography</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialIntegration;
