
import React, { useState, useEffect } from 'react';
import { Users, MapPin, Calendar, Phone, Mail, Star, TrendingUp, Filter, Search, Plus, DollarSign, Target, Award } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  source: string;
  eventType: string;
  eventDate: string;
  budget: string;
  status: 'new' | 'contacted' | 'quoted' | 'booked' | 'completed';
  notes: string;
  createdAt: string;
}

const LeadManagementDashboard = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  // Real historical data from Alveena's client records
  const historicalPerformance = [
    { month: 'Nov 2021', bookings: 4, revenue: 815000, averageValue: 203750 },
    { month: 'Dec 2021', bookings: 4, revenue: 735000, averageValue: 183750 },
    { month: 'Jan 2022', bookings: 3, revenue: 390000, averageValue: 130000 },
    { month: 'Feb 2022', bookings: 3, revenue: 455000, averageValue: 151667 },
    { month: 'Mar 2022', bookings: 3, revenue: 485000, averageValue: 161667 },
    { month: 'Apr 2022', bookings: 4, revenue: 855000, averageValue: 213750 },
    { month: 'Nov 2022', bookings: 1, revenue: 190000, averageValue: 190000 },
    { month: 'Dec 2022', bookings: 4, revenue: 725000, averageValue: 181250 },
    { month: 'Jan 2023', bookings: 3, revenue: 450000, averageValue: 150000 },
    { month: 'Feb 2023', bookings: 3, revenue: 610000, averageValue: 203333 }
  ];

  const tierAnalysis = [
    { tier: 'Bronze', count: 22, totalRevenue: 3655000, averageValue: 166136 },
    { tier: 'Silver', count: 11, totalRevenue: 2068000, averageValue: 188000 },
    { tier: 'Gold', count: 4, totalRevenue: 1035000, averageValue: 258750 },
    { tier: 'Platinum', count: 4, totalRevenue: 1010000, averageValue: 252500 }
  ];

  const clientRetentionData = [
    { family: 'Zainab Family', events: 4, totalValue: 573000, span: '2022-2023' },
    { family: 'Atiqa', events: 2, totalValue: 285000, span: '2021-2022' },
    { family: 'Maham Shabber', events: 2, totalValue: 395000, span: '2023' },
    { family: 'Ahmed Umair', events: 2, totalValue: 275000, span: '2021-2023' },
    { family: 'Fizza Family', events: 2, totalValue: 300000, span: '2022' }
  ];

  const COLORS = ['#ffd700', '#ffb347', '#d4af37', '#cd853f'];

  // Mock current leads
  useEffect(() => {
    const mockLeads: Lead[] = [
      {
        id: '1',
        name: 'Fatima Ahmed',
        email: 'fatima@email.com',
        phone: '+92 327 532 4081',
        location: 'DHA Gujranwala',
        source: 'Instagram',
        eventType: 'Wedding',
        eventDate: '2024-08-15',
        budget: 'PKR 250,000',
        status: 'new',
        notes: 'Interested in Gold tier package',
        createdAt: '2024-06-14'
      },
      {
        id: '2',
        name: 'Sarah Khan',
        email: 'sarah.k@email.com',
        phone: '+92 327 532 4081',
        location: 'Model Town Gujranwala',
        source: 'Referral',
        eventType: 'Engagement',
        eventDate: '2024-07-20',
        budget: 'PKR 80,000',
        status: 'contacted',
        notes: 'Referred by Zainab family',
        createdAt: '2024-06-13'
      }
    ];
    setLeads(mockLeads);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-500';
      case 'contacted': return 'bg-yellow-500';
      case 'quoted': return 'bg-purple-500';
      case 'booked': return 'bg-green-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  const filteredLeads = leads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.status === filter;
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) ||
                         lead.email.toLowerCase().includes(search.toLowerCase()) ||
                         lead.location.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalHistoricalRevenue = 7768000; // Sum from the data
  const totalClients = 41;
  const averageBookingValue = totalHistoricalRevenue / totalClients;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-ballet gold-text-gradient mb-4">Analytics Dashboard</h1>
          <p className="text-gray-400">Real insights from 41 successful celebrations and PKR 7.77M in client trust</p>
        </div>

        {/* Key Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 border-yellow-400/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-yellow-400 flex items-center">
                <DollarSign className="w-5 h-5 mr-2" />
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">PKR 7.77M</div>
              <div className="text-yellow-200 text-sm">2021-2023 Historical</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-400/10 to-blue-600/10 border-blue-400/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-blue-400 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Total Events
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">41</div>
              <div className="text-blue-200 text-sm">Successful Celebrations</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-400/10 to-green-600/10 border-green-400/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-green-400 flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Average Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">PKR {Math.round(averageBookingValue).toLocaleString()}</div>
              <div className="text-green-200 text-sm">Per Booking</div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-400/10 to-purple-600/10 border-purple-400/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-purple-400 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Return Families
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">12+</div>
              <div className="text-purple-200 text-sm">Multi-Event Clients</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Revenue Trends (2021-2023)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={historicalPerformance}>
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
                    dataKey="revenue" 
                    stroke="#ffd700" 
                    strokeWidth={3}
                    dot={{ fill: '#ffd700', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Package Tier Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={tierAnalysis}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {tierAnalysis.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      border: 'none', 
                      borderRadius: '12px',
                      color: 'white'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {tierAnalysis.map((tier, index) => (
                  <div key={tier.tier} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: COLORS[index] }}
                    ></div>
                    <span className="text-white text-sm">{tier.tier} ({tier.count})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Client Success Stories */}
        <Card className="bg-gray-800/50 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Multi-Event Family Success Stories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-5 gap-4">
              {clientRetentionData.map((family, index) => (
                <div key={index} className="bg-yellow-400/10 p-4 rounded-lg border border-yellow-400/20 text-center">
                  <h4 className="text-yellow-400 font-semibold mb-2">{family.family}</h4>
                  <div className="text-white text-2xl font-bold">{family.events}</div>
                  <div className="text-gray-400 text-xs mb-2">Events</div>
                  <div className="text-yellow-400 font-semibold">PKR {family.totalValue.toLocaleString()}</div>
                  <div className="text-gray-400 text-xs">{family.span}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Current Leads Management */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-white">Current Pipeline</CardTitle>
            <Button className="bg-yellow-500 text-black hover:bg-yellow-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Lead
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{lead.name}</h3>
                      <div className="flex items-center gap-4 text-gray-400 mb-2">
                        <span className="flex items-center"><Mail className="w-4 h-4 mr-1" />{lead.email}</span>
                        <span className="flex items-center"><Phone className="w-4 h-4 mr-1" />{lead.phone}</span>
                        <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{lead.location}</span>
                      </div>
                      <p className="text-gray-300">{lead.notes}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(lead.status)} text-white mb-2`}>
                        {lead.status}
                      </Badge>
                      <div className="text-yellow-400 font-semibold">{lead.budget}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeadManagementDashboard;
