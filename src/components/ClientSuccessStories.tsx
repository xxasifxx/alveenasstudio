import React, { useState } from 'react';
import { Heart, Calendar, TrendingUp, Users, Camera, Star, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { featuredStory, hardcodedStories } from '@/content/HardcodedStories';
import type { HardcodedStory } from '@/types/StoryTypes';

const ClientSuccessStories = () => {
  const [selectedStory, setSelectedStory] = useState<HardcodedStory | null>(null);

  // Featured hardcoded story - with safety check
  const mainStory = featuredStory;
  
  // Safe array access with bounds checking
  const zainabStory = hardcodedStories[2] || null;
  const drFaisaStory = hardcodedStories[3] || null;
  const ahmedUmairStory = hardcodedStories[5] || null;

  const successStories = [
    {
      family: "The Multi-Generation Trust",
      story: "When one family member chose us for their special day, word spread through their extended network. Over the years, we've been honored to capture celebrations across different branches of wonderful families - from intimate ceremonies to grand festivities.",
      totalEvents: "Multi-family",
      timespan: "2019-2023",
      icon: <Users className="w-6 h-6 text-yellow-400" />
    },
    {
      family: "Complete Love Stories",
      story: "Some couples choose us for their entire journey - from engagement shoots to wedding day celebrations. These complete narratives showcase relationships blossoming into beautiful marriages, captured with consistency and care.",
      totalEvents: "Full Journey",
      timespan: "Multi-year",
      icon: <Heart className="w-6 h-6 text-yellow-400" />
    },
    {
      family: "Premium Celebrations",
      story: "For those special occasions that demand perfection, our most elaborate celebrations showcase what's possible when vision meets artistry. These clients seek timeless elegance captured with uncompromising quality.",
      totalEvents: "Luxury Tier",
      timespan: "Peak Years",
      icon: <TrendingUp className="w-6 h-6 text-yellow-400" />
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-black via-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-ballet gold-text-gradient mb-4">
            Stories That Span Generations
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Behind every celebration is a family's trust, a love story, and moments that matter. 
            Here are the beautiful journeys we've been honored to capture.
          </p>
        </div>

        {/* Featured Hardcoded Story - Atiqa's Sacred Journey (Bronze Tier) */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 p-8 rounded-3xl border border-yellow-400/30 mb-8">
            <div className="flex items-center mb-6">
              <Heart className="w-8 h-8 text-yellow-400 mr-3" />
              <div>
                <h3 className="text-2xl font-playfair text-white">{mainStory.title}</h3>
                <p className="text-yellow-400 font-medium">{mainStory.subtitle}</p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-4 rounded-xl mb-6 border border-yellow-400/20">
              <p className="text-center text-white font-playfair text-lg italic">
                "Every family deserves to feel honored and respected, regardless of budget. 
                Cultural traditions are priceless - they carry the same meaning in every celebration."
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {mainStory.narrativeDescription}
                </p>
                
                <div className="bg-black/30 p-4 rounded-xl mb-4">
                  <h4 className="text-yellow-400 font-playfair mb-2">Cultural Context</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {mainStory.culturalContext}
                  </p>
                </div>
              </div>
              
              <div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-black/30 p-4 rounded-xl text-center">
                    <div className="text-yellow-400 font-bold text-xl">PKR {mainStory.bookingPrice.toLocaleString()}</div>
                    <div className="text-gray-400 text-sm">{mainStory.tier} Tier - Same Honor</div>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl text-center">
                    <div className="text-yellow-400 font-bold text-xl">{mainStory.duration} Days</div>
                    <div className="text-gray-400 text-sm">Full Cultural Respect</div>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl text-center">
                    <div className="text-yellow-400 font-bold text-xl">{mainStory.teamSize.photographers}</div>
                    <div className="text-gray-400 text-sm">Photographers</div>
                  </div>
                  <div className="bg-black/30 p-4 rounded-xl text-center">
                    <div className="text-yellow-400 font-bold text-xl">{mainStory.teamSize.videographers}</div>
                    <div className="text-gray-400 text-sm">Videographers</div>
                  </div>
                </div>
                
                <div className="bg-black/30 p-4 rounded-xl">
                  <h4 className="text-yellow-400 font-playfair mb-2">Cultural Promise</h4>
                  <p className="text-gray-300 text-sm mb-3">{mainStory.operationsFeat}</p>
                  
                  <h4 className="text-yellow-400 font-playfair mb-2">Beautiful Moments</h4>
                  <p className="text-gray-300 text-sm">{mainStory.creativeHighlight}</p>
                </div>
              </div>
            </div>
            
            {/* Family Testimonial */}
            <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-6 rounded-xl border border-yellow-400/20">
              <div className="flex items-start">
                <Heart className="w-6 h-6 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 italic leading-relaxed mb-2">
                    "{mainStory.familyTestimonial}"
                  </p>
                  <p className="text-yellow-400 text-sm font-medium">- {mainStory.clientName}'s Family</p>
                </div>
              </div>
            </div>
            
            {/* Photographer Reflection */}
            <div className="mt-6 bg-black/20 p-6 rounded-xl">
              <div className="flex items-start">
                <Camera className="w-6 h-6 text-yellow-400 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-yellow-400 font-playfair mb-2">Alveena's Promise</h4>
                  <p className="text-gray-300 italic leading-relaxed">
                    {mainStory.photographerReflection}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Hardcoded Stories Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-ballet gold-text-gradient text-center mb-8">
            Every Family's Story Matters
          </h3>
          <p className="text-center text-gray-300 mb-8 max-w-3xl mx-auto">
            From intimate Bronze celebrations to grand Platinum events - every family receives the same cultural respect, 
            professional excellence, and heartfelt care. Your budget doesn't determine your worth.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Zainab Family Network Story */}
            {zainabStory && (
              <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 p-6 rounded-2xl border border-yellow-400/30">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-yellow-400 mr-3" />
                  <div>
                    <h4 className="text-xl font-playfair text-white">{zainabStory.title}</h4>
                    <p className="text-yellow-400 text-sm">{zainabStory.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {zainabStory.narrativeDescription.substring(0, 200)}...
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-400 font-bold">PKR {zainabStory.bookingPrice.toLocaleString()}</div>
                    <div className="text-gray-400 text-xs">Total Value</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-400 font-bold">4</div>
                    <div className="text-gray-400 text-xs">Events</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-400 font-bold">20</div>
                    <div className="text-gray-400 text-xs">Months</div>
                  </div>
                </div>
                
                <div className="bg-black/20 p-4 rounded-lg">
                  <p className="text-gray-300 italic text-sm">
                    "{zainabStory.familyTestimonial.substring(0, 120)}..."
                  </p>
                  <p className="text-yellow-400 text-xs mt-2">- {zainabStory.clientName}</p>
                </div>
              </div>
            )}

            {/* Dr. Faisa Professional Story */}
            {drFaisaStory && (
              <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-700/20 p-6 rounded-2xl border border-yellow-500/30">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-yellow-500 mr-3" />
                  <div>
                    <h4 className="text-xl font-playfair text-white">{drFaisaStory.title}</h4>
                    <p className="text-yellow-500 text-sm">{drFaisaStory.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {drFaisaStory.narrativeDescription.substring(0, 200)}...
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-500 font-bold">PKR {drFaisaStory.bookingPrice.toLocaleString()}</div>
                    <div className="text-gray-400 text-xs">{drFaisaStory.tier} Tier</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-500 font-bold">{drFaisaStory.duration}</div>
                    <div className="text-gray-400 text-xs">Days</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-500 font-bold">{drFaisaStory.teamSize.photographers + drFaisaStory.teamSize.videographers}</div>
                    <div className="text-gray-400 text-xs">Team</div>
                  </div>
                </div>
                
                <div className="bg-black/20 p-4 rounded-lg">
                  <p className="text-gray-300 italic text-sm">
                    "{drFaisaStory.familyTestimonial.substring(0, 120)}..."
                  </p>
                  <p className="text-yellow-500 text-xs mt-2">- {drFaisaStory.clientName}'s Parents</p>
                </div>
              </div>
            )}

            {/* Ahmed Umair's Simple Sacred Wedding - Silver Tier */}
            {ahmedUmairStory && (
              <div className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 p-6 rounded-2xl border border-yellow-600/30">
                <div className="flex items-center mb-4">
                  <Heart className="w-6 h-6 text-yellow-600 mr-3" />
                  <div>
                    <h4 className="text-xl font-playfair text-white">{ahmedUmairStory.title}</h4>
                    <p className="text-yellow-600 text-sm">{ahmedUmairStory.subtitle}</p>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  {ahmedUmairStory.narrativeDescription.substring(0, 180)}...
                </p>
                
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-600 font-bold">PKR {ahmedUmairStory.bookingPrice.toLocaleString()}</div>
                    <div className="text-gray-400 text-xs">{ahmedUmairStory.tier} - Same Honor</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-600 font-bold">{ahmedUmairStory.duration}</div>
                    <div className="text-gray-400 text-xs">Days</div>
                  </div>
                  <div className="bg-black/30 p-3 rounded-lg text-center">
                    <div className="text-yellow-600 font-bold">{ahmedUmairStory.teamSize.photographers + ahmedUmairStory.teamSize.videographers}</div>
                    <div className="text-gray-400 text-xs">Team</div>
                  </div>
                </div>
                
                <div className="bg-black/20 p-4 rounded-lg">
                  <p className="text-gray-300 italic text-sm">
                    "{ahmedUmairStory.familyTestimonial.substring(0, 100)}..."
                  </p>
                  <p className="text-yellow-600 text-xs mt-2">- {ahmedUmairStory.clientName}'s Family</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <Card key={index} className="bg-gradient-to-br from-yellow-400/10 to-yellow-600/10 border-yellow-400/20 hover:border-yellow-400/40 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {story.icon}
                  <h3 className="text-xl font-playfair text-white ml-3">{story.family}</h3>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                  {story.story}
                </p>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-yellow-400 font-bold text-lg">{story.totalEvents}</div>
                    <div className="text-gray-400 text-xs">Experience</div>
                  </div>
                  <div>
                    <div className="text-yellow-400 font-bold text-lg">{story.timespan}</div>
                    <div className="text-gray-400 text-xs">Journey</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-8 rounded-3xl border border-yellow-400/20">
            <h3 className="text-2xl font-playfair text-white mb-4">Our Legacy</h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-yellow-400">2016</div>
                <div className="text-gray-300">Journey Began</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">8+ Years</div>
                <div className="text-gray-300">Experience Gained</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">2018-2023</div>
                <div className="text-gray-300">Peak Excellence</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">2026</div>
                <div className="text-gray-300">Strategic Return</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientSuccessStories;
