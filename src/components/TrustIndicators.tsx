import React from 'react';
import { motion } from 'framer-motion';
import { Shield, CheckCircle, Clock, Users, Heart, Phone, FileText, Award, Lock, Handshake } from 'lucide-react';

interface TrustIndicator {
  id: string;
  category: 'guarantee' | 'process' | 'security' | 'experience';
  title: string;
  description: string;
  icon: any;
  color: string;
  details: string[];
}

const trustIndicators: TrustIndicator[] = [
  {
    id: 'satisfaction-guarantee',
    category: 'guarantee',
    title: '100% Family Satisfaction Guarantee',
    description: 'If your family is not completely satisfied with our cultural sensitivity and service quality, we will make it right or provide a full refund.',
    icon: Shield,
    color: 'text-yellow-400',
    details: [
      'Complete satisfaction or full refund policy',
      'Family consultation before any final delivery',
      'Unlimited revisions until family approval',
      'Elder approval process included'
    ]
  },
  {
    id: 'consultation-process',
    category: 'process',
    title: 'Comprehensive Family Consultation',
    description: 'We meet with your entire family to understand your traditions, preferences, and cultural requirements before your celebration.',
    icon: Users,
    color: 'text-yellow-500',
    details: [
      'Pre-event family meeting with parents and elders',
      'Cultural tradition discussion and planning',
      'Islamic ceremony protocol review',
      'Family hierarchy and respect protocols',
      'Prayer time and modesty considerations'
    ]
  },
  {
    id: 'cultural-sensitivity',
    category: 'experience',
    title: 'Proven Cultural Competency',
    description: '8+ years serving Pakistani families with deep understanding of Islamic traditions and family values.',
    icon: Heart,
    color: 'text-yellow-600',
    details: [
      '150+ Pakistani wedding celebrations documented',
      'Islamic ceremony protocol expertise',
      'Multi-generational family respect training',
      'Community leader endorsements',
      'Religious sensitivity certification'
    ]
  },
  {
    id: 'secure-delivery',
    category: 'security',
    title: 'Secure & Private Delivery',
    description: 'Your precious family moments are protected with secure storage, private galleries, and family-controlled access.',
    icon: Lock,
    color: 'text-yellow-300',
    details: [
      'Encrypted cloud storage for all photos',
      'Private family galleries with password protection',
      'Family-controlled sharing permissions',
      'Backup storage in multiple secure locations',
      'Lifetime access guarantee'
    ]
  },
  {
    id: 'transparent-pricing',
    category: 'process',
    title: 'Transparent Family-Friendly Pricing',
    description: 'Clear, upfront pricing with no hidden costs. Payment plans available to respect family budgeting needs.',
    icon: FileText,
    color: 'text-yellow-400',
    details: [
      'No hidden fees or surprise charges',
      'Detailed written contracts in Urdu/English',
      'Flexible payment plans available',
      'Family budget consultation included',
      'Elder-approved pricing discussions'
    ]
  },
  {
    id: 'professional-insurance',
    category: 'security',
    title: 'Professional Insurance & Backup',
    description: 'Fully insured with professional liability coverage and backup equipment to ensure your celebration is never at risk.',
    icon: Award,
    color: 'text-indigo-400',
    details: [
      'Professional liability insurance coverage',
      'Equipment backup and redundancy',
      'Second photographer for important events',
      'Weather and emergency contingency plans',
      'Professional association membership'
    ]
  }
];

const consultationSteps = [
  {
    step: 1,
    title: 'Initial Family Meeting',
    description: 'We meet with parents, elders, and the couple to understand your family\'s traditions and expectations.',
    duration: '1-2 hours',
    includes: ['Family tradition discussion', 'Cultural requirements review', 'Islamic protocol planning']
  },
  {
    step: 2,
    title: 'Cultural Planning Session',
    description: 'Detailed planning of ceremony protocols, family hierarchy respect, and cultural sensitivity requirements.',
    duration: '1 hour',
    includes: ['Prayer time coordination', 'Modesty guidelines', 'Elder respect protocols']
  },
  {
    step: 3,
    title: 'Pre-Event Confirmation',
    description: 'Final confirmation with family elders and review of all cultural and religious considerations.',
    duration: '30 minutes',
    includes: ['Final family approval', 'Last-minute adjustments', 'Emergency contact setup']
  },
  {
    step: 4,
    title: 'Post-Event Family Review',
    description: 'Family preview and approval process before final delivery, ensuring complete satisfaction.',
    duration: '1 hour',
    includes: ['Family photo review', 'Elder approval process', 'Final adjustments if needed']
  }
];

const TrustIndicators: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-72 h-72 border border-yellow-400/5 rounded-full -translate-x-36 -translate-y-36"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 border border-yellow-400/10 rounded-full translate-x-48 translate-y-48"></div>
      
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
            Your Family's Trust is Our Sacred Promise
          </h2>
          <p className="text-xl text-gray-300 font-playfair max-w-4xl mx-auto leading-relaxed">
            We understand that choosing a photographer for your most precious celebrations is a significant family decision. 
            Here's how we ensure your complete confidence and peace of mind throughout our journey together.
          </p>
        </motion.div>

        {/* Trust Indicators Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {trustIndicators.map((indicator, index) => {
            const IconComponent = indicator.icon;
            
            return (
              <motion.div
                key={indicator.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 relative overflow-hidden group hover:border-yellow-400/40 transition-all duration-300"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-16 h-16 border-l border-b border-yellow-400/10 rounded-bl-xl"></div>
                
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30 mb-6`}>
                  <IconComponent className={`w-7 h-7 ${indicator.color}`} />
                </div>
                
                {/* Content */}
                <h3 className="text-white font-playfair font-semibold text-xl mb-3">{indicator.title}</h3>
                <p className="text-gray-300 font-playfair leading-relaxed mb-4">{indicator.description}</p>
                
                {/* Details List */}
                <ul className="space-y-2">
                  {indicator.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start">
                      <CheckCircle className="w-4 h-4 text-yellow-400 mt-0.5 mr-2 flex-shrink-0" />
                      <span className="text-gray-400 text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Family Consultation Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-ballet gold-text-gradient text-center mb-12">
            Our Family Consultation Process - Ensuring Cultural Respect Every Step
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connection Line */}
                {index < consultationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-yellow-400/40 to-transparent z-0"></div>
                )}
                
                <div className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 relative z-10 hover:border-yellow-400/40 transition-all duration-300">
                  {/* Step Number */}
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30 mb-4 mx-auto">
                    <span className="text-yellow-400 font-bold text-lg">{step.step}</span>
                  </div>
                  
                  <h4 className="text-white font-playfair font-semibold text-lg text-center mb-2">{step.title}</h4>
                  <p className="text-gray-300 text-sm text-center mb-3">{step.description}</p>
                  
                  <div className="text-center mb-4">
                    <div className="inline-block bg-yellow-400/10 border border-yellow-400/20 rounded-full px-3 py-1">
                      <Clock className="w-3 h-3 text-yellow-400 inline mr-1" />
                      <span className="text-yellow-400 text-xs font-medium">{step.duration}</span>
                    </div>
                  </div>
                  
                  <ul className="space-y-1">
                    {step.includes.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center">
                        <CheckCircle className="w-3 h-3 text-yellow-400 mr-2 flex-shrink-0" />
                        <span className="text-gray-400 text-xs">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Trust Assurance */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-black/80 via-gray-900/80 to-black/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 max-w-5xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30">
                <Handshake className="w-10 h-10 text-yellow-400" />
              </div>
            </div>
            
            <h3 className="text-3xl font-ballet gold-text-gradient mb-4">
              A Sacred Promise to Your Family
            </h3>
            <p className="text-xl text-gray-300 font-playfair leading-relaxed mb-8">
              When you choose us for your family's most precious celebrations, you're not just hiring a photographer—
              you're welcoming someone who understands the sacred trust Pakistani families place in preserving their 
              most meaningful moments. We promise to honor that trust with the respect, cultural sensitivity, and 
              professional excellence your family deserves.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Shield className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Protected & Guaranteed</div>
                <div className="text-gray-400 text-sm">Your investment and satisfaction secured</div>
              </div>
              <div>
                <Heart className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-white font-semibold">Culturally Respectful</div>
                <div className="text-gray-400 text-sm">Deep understanding of Pakistani traditions</div>
              </div>
              <div>
                <Users className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-white font-semibold">Family-Centered Service</div>
                <div className="text-gray-400 text-sm">Every family member's comfort prioritized</div>
              </div>
            </div>
            
            <div className="mt-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold px-8 py-3 rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 shadow-lg"
              >
                <Phone className="w-5 h-5 inline mr-2" />
                Schedule Your Family Consultation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustIndicators;
