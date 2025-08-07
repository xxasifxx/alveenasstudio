
import React from 'react';
import { TrendingUp, Eye, DollarSign, Users, Target, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const AnalyticsDashboard = () => {
  const performanceData = [
    { month: 'Jan', bookings: 45, revenue: 67000, leads: 180 },
    { month: 'Feb', bookings: 52, revenue: 78000, leads: 210 },
    { month: 'Mar', bookings: 68, revenue: 102000, leads: 280 },
    { month: 'Apr', bookings: 71, revenue: 110000, leads: 295 },
    { month: 'May', bookings: 89, revenue: 145000, leads: 380 },
    { month: 'Jun', bookings: 95, revenue: 156000, leads: 420 }
  ];

  const platformData = [
    { platform: 'TikTok', conversions: 34, color: '#ff6b6b' },
    { platform: 'Instagram', conversions: 28, color: '#4ecdc4' },
    { platform: 'Facebook', conversions: 22, color: '#45b7d1' },
    { platform: 'Google', conversions: 41, color: '#96ceb4' },
    { platform: 'Referrals', conversions: 52, color: '#ffeaa7' }
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Bloomberg Terminal for Photography
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Real-time intelligence that transforms data into revenue. Every decision backed by AI-powered insights.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-8 h-8 text-pink-400" />
              <span className="text-green-400 text-sm font-medium">+156%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-2">$1.2M</div>
            <div className="text-purple-200 text-sm">Revenue This Quarter</div>
          </div>

          <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <Target className="w-8 h-8 text-blue-400" />
              <span className="text-green-400 text-sm font-medium">+89%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-2">847</div>
            <div className="text-purple-200 text-sm">Total Bookings</div>
          </div>

          <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-green-400" />
              <span className="text-green-400 text-sm font-medium">+234%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-2">12.4K</div>
            <div className="text-purple-200 text-sm">Active Leads</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <Zap className="w-8 h-8 text-yellow-400" />
              <span className="text-green-400 text-sm font-medium">+67%</span>
            </div>
            <div className="text-3xl font-bold text-white mb-2">41%</div>
            <div className="text-purple-200 text-sm">Conversion Rate</div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Revenue & Booking Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0,0,0,0.8)', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: 'white'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="bookings" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 6 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="leads" 
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: '#06b6d4', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Platform Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="platform" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0,0,0,0.8)', 
                    border: 'none', 
                    borderRadius: '12px',
                    color: 'white'
                  }} 
                />
                <Bar 
                  dataKey="conversions" 
                  fill="url(#colorGradient)"
                  radius={[8, 8, 0, 0]}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6">AI-Powered Insights</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/10 rounded-2xl p-6">
              <TrendingUp className="w-8 h-8 text-green-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Opportunity Alert</h4>
              <p className="text-purple-200 text-sm">
                Pakistani wedding season starting in 6 weeks. Increase TikTok ads by 40% for maximum reach.
              </p>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-6">
              <Eye className="w-8 h-8 text-blue-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Content Optimization</h4>
              <p className="text-purple-200 text-sm">
                Mehndi time-lapse videos perform 3x better on Saturdays. Schedule next post for optimal engagement.
              </p>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-6">
              <Target className="w-8 h-8 text-yellow-400 mb-4" />
              <h4 className="text-white font-bold mb-2">Competitor Intelligence</h4>
              <p className="text-purple-200 text-sm">
                3 competitors raised prices by 15%. Perfect opportunity to capture price-sensitive clients.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
