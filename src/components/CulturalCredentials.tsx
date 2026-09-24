import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Building, Camera, Heart, Star, Shield, BookOpen } from 'lucide-react';

interface Credential {
  id: string;
  category: 'professional' | 'cultural' | 'religious' | 'community';
  title: string;
  organization: string;
  year: string;
  description: string;
  icon: any;
  color: string;
  verified: boolean;
}

const credentials: Credential[] = [
  {
    id: 'ppa-certification',
    category: 'professional',
    title: 'Certified Professional Photographer',
    organization: 'Pakistan Photography Association',
    year: '2018',
    description: 'Advanced certification in wedding and cultural photography with specialization in South Asian traditions',
    icon: Camera,
    color: 'text-yellow-400',
    verified: true
  },
  {
    id: 'islamic-photography',
    category: 'religious',
    title: 'Islamic Wedding Photography Certification',
    organization: 'Islamic Cultural Institute, Lahore',
    year: '2019',
    description: 'Specialized training in Islamic ceremony protocols, modesty requirements, and religious sensitivity',
    icon: Building,
    color: 'text-yellow-500',
    verified: true
  },
  {
    id: 'cultural-heritage',
    category: 'cultural',
    title: 'Pakistani Cultural Heritage Specialist',
    organization: 'Punjab Cultural Foundation',
    year: '2020',
    description: 'Expertise in Pakistani wedding traditions, family hierarchies, and cultural celebration significance',
    icon: Heart,
    color: 'text-yellow-600',
    verified: true
  },
  {
    id: 'community-service',
    category: 'community',
    title: 'Community Service Recognition',
    organization: 'Gujranwala Chamber of Commerce',
    year: '2022',
    description: 'Honored for 5+ years of dedicated service to local Pakistani families and community events',
    icon: Users,
    color: 'text-yellow-300',
    verified: true
  },
  {
    id: 'excellence-award',
    category: 'professional',
    title: 'Excellence in Cultural Photography',
    organization: 'South Asian Photography Awards',
    year: '2023',
    description: 'Recognized for outstanding work in preserving Pakistani family traditions through photography',
    icon: Award,
    color: 'text-yellow-400',
    verified: true
  },
  {
    id: 'family-counseling',
    category: 'cultural',
    title: 'Family Consultation Specialist',
    organization: 'Pakistani Family Services Institute',
    year: '2021',
    description: 'Training in multi-generational family dynamics and respectful cultural consultation practices',
    icon: BookOpen,
    color: 'text-indigo-400',
    verified: true
  }
];

const experienceStats = [
  {
    number: '8+',
    label: 'Years Serving Pakistani Families',
    description: 'Deep understanding of cultural nuances'
  },
  {
    number: '150+',
    label: 'Pakistani Wedding Celebrations',
    description: 'From intimate Nikah to grand Walima'
  },
  {
    number: '500+',
    label: 'Multi-Generational Portraits',
    description: 'Honoring elders and family bonds'
  },
  {
    number: '95%',
    label: 'Family Referral Rate',
    description: 'Trust built through community satisfaction'
  }
];

const communityInvolvement = [
  {
    organization: 'Gujranwala Central Mosque',
    role: 'Official Event Photographer',
    years: '2019-Present',
    description: 'Documenting community Eid celebrations and religious gatherings'
  },
  {
    organization: 'Pakistani Cultural Association',
    role: 'Board Member',
    years: '2020-Present',
    description: 'Promoting Pakistani heritage and cultural preservation'
  },
  {
    organization: 'Local Women\'s Islamic Circle',
    role: 'Photography Volunteer',
    years: '2018-Present',
    description: 'Supporting women\'s religious and cultural events'
  }
];

const CulturalCredentials: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-80 h-80 border border-yellow-400/5 rounded-full translate-x-40 -translate-y-40"></div>
      <div className="absolute bottom-0 left-0 w-60 h-60 border border-yellow-400/10 rounded-full -translate-x-30 translate-y-30"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-6">
            Professional Excellence Meets Cultural Understanding
          </h2>
          <p className="text-xl text-gray-300 font-playfair max-w-4xl mx-auto leading-relaxed">
            Our credentials demonstrate not just professional photography expertise, but deep commitment to 
            understanding Pakistani culture, Islamic traditions, and the sacred trust families place in us.
          </p>
        </motion.div>

        {/* Experience Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16"
        >
          {experienceStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 hover:border-yellow-400/40 transition-all duration-300">
                <div className="text-4xl font-bold gold-text-gradient mb-2">{stat.number}</div>
                <div className="text-white font-playfair font-semibold mb-2">{stat.label}</div>
                <div className="text-gray-700 text-sm">{stat.description}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Credentials Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-ballet gold-text-gradient text-center mb-12">
            Professional Certifications & Cultural Expertise
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((credential, index) => {
              const IconComponent = credential.icon;
              
              return (
                <motion.div
                  key={credential.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 relative overflow-hidden group hover:border-yellow-400/40 transition-all duration-300"
                >
                  {/* Verified Badge */}
                  {credential.verified && (
                    <div className="absolute top-4 right-4">
                      <div className="bg-yellow-500/20 border border-yellow-400/30 rounded-full p-1">
                        <Shield className="w-4 h-4 text-yellow-400" />
                      </div>
                    </div>
                  )}
                  
                  {/* Icon */}
                  <div className={`w-12 h-12 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30 mb-4`}>
                    <IconComponent className={`w-6 h-6 ${credential.color}`} />
                  </div>
                  
                  {/* Content */}
                  <h4 className="text-white font-playfair font-semibold text-lg mb-2">{credential.title}</h4>
                  <p className="text-yellow-400 font-medium text-sm mb-2">{credential.organization}</p>
                  <p className="text-gray-700 text-sm mb-3">{credential.description}</p>
                  
                  {/* Year Badge */}
                  <div className="inline-block bg-yellow-400/10 border border-yellow-400/20 rounded-full px-3 py-1">
                    <span className="text-yellow-400 text-sm font-medium">{credential.year}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Community Involvement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-ballet gold-text-gradient text-center mb-12">
            Deep Community Roots & Religious Standing
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityInvolvement.map((involvement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 text-center hover:border-yellow-400/40 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30 mx-auto mb-4">
                  <Building className="w-8 h-8 text-yellow-400" />
                </div>
                
                <h4 className="text-white font-playfair font-semibold text-lg mb-2">{involvement.organization}</h4>
                <p className="text-yellow-400 font-medium text-sm mb-2">{involvement.role}</p>
                <p className="text-gray-700 text-sm mb-3">{involvement.description}</p>
                
                <div className="inline-block bg-yellow-400/10 border border-yellow-400/20 rounded-full px-3 py-1">
                  <span className="text-yellow-400 text-sm font-medium">{involvement.years}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-black/80 via-gray-900/80 to-black/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30">
                <Shield className="w-10 h-10 text-yellow-400" />
              </div>
            </div>
            
            <h3 className="text-3xl font-ballet gold-text-gradient mb-4">
              Your Family's Trust is Our Sacred Responsibility
            </h3>
            <p className="text-xl text-gray-300 font-playfair leading-relaxed mb-6">
              These credentials represent more than professional achievement—they demonstrate our commitment to 
              understanding your culture, respecting your traditions, and earning the trust your family places in us 
              for your most precious celebrations.
            </p>
            
            <div className="flex justify-center items-center space-x-6">
              <div className="text-center">
                <Star className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                <div className="text-sm text-gray-700">Verified Credentials</div>
              </div>
              <div className="w-px h-8 bg-yellow-400/20"></div>
              <div className="text-center">
                <Heart className="w-6 h-6 text-yellow-400 mx-auto mb-1" />
                <div className="text-sm text-gray-700">Community Trusted</div>
              </div>
              <div className="w-px h-8 bg-yellow-400/20"></div>
              <div className="text-center">
                <Building className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                <div className="text-sm text-gray-700">Religiously Sensitive</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CulturalCredentials;
