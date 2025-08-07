import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Users, Building } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  relationship: string;
  location: string;
  ceremony: string;
  image: string;
  quote: string;
  culturalContext: string;
  familyRole: 'mother' | 'father' | 'grandmother' | 'couple' | 'community_leader';
  rating: number;
  year: string;
}

const testimonials: Testimonial[] = [
  {
    id: 'ammi-fatima',
    name: 'Fatima Begum',
    relationship: 'Mother of the Bride',
    location: 'Gujranwala',
    ceremony: 'Nikah & Walima',
    image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=400&fit=crop',
    quote: 'Alveena understood our family values completely. She knew when to step back during prayers, respected our modesty requirements, and captured every blessing from the elders. My daughter\'s Nikah photos show the true spirit of our Islamic traditions.',
    culturalContext: 'Islamic ceremony protocols and family honor',
    familyRole: 'mother',
    rating: 5,
    year: '2023'
  },
  {
    id: 'dada-muhammad',
    name: 'Muhammad Akram',
    relationship: 'Father of the Groom',
    location: 'Sialkot',
    ceremony: 'Complete Wedding Journey',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    quote: 'As a father, I was concerned about finding a photographer who would respect our traditions. Alveena proved herself trustworthy - she understood the significance of each ceremony and captured our family\'s honor with dignity.',
    culturalContext: 'Family honor and traditional values',
    familyRole: 'father',
    rating: 5,
    year: '2023'
  },
  {
    id: 'dadi-khadija',
    name: 'Khadija Bibi',
    relationship: 'Grandmother',
    location: 'Gujranwala',
    ceremony: 'Three Generation Portraits',
    image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop',
    quote: 'In my 75 years, I have seen many photographers, but Alveena has something special - she understands the importance of family bonds. The way she captured three generations together, with such respect for elders, made my heart full.',
    culturalContext: 'Multi-generational family respect',
    familyRole: 'grandmother',
    rating: 5,
    year: '2022'
  },
  {
    id: 'couple-hassan-ayesha',
    name: 'Hassan & Ayesha',
    relationship: 'Newlyweds',
    location: 'Lahore',
    ceremony: 'Mehndi to Walima',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&h=400&fit=crop',
    quote: 'Our families were initially hesitant about hiring a photographer, but Alveena\'s understanding of Pakistani wedding traditions convinced everyone. She made our parents comfortable and captured moments that truly represent our culture.',
    culturalContext: 'Cultural tradition understanding',
    familyRole: 'couple',
    rating: 5,
    year: '2023'
  },
  {
    id: 'imam-abdullah',
    name: 'Imam Abdullah',
    relationship: 'Community Religious Leader',
    location: 'Gujranwala Central Mosque',
    ceremony: 'Multiple Nikah Ceremonies',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop',
    quote: 'I have recommended Alveena to many families in our community. She understands the sanctity of the Nikah ceremony, respects Islamic protocols, and captures these blessed moments with the reverence they deserve.',
    culturalContext: 'Islamic ceremony sanctity and religious protocols',
    familyRole: 'community_leader',
    rating: 5,
    year: '2023'
  },
  {
    id: 'ammi-rubina',
    name: 'Rubina Malik',
    relationship: 'Mother of the Groom',
    location: 'Gujranwala',
    ceremony: 'Baraat & Reception',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    quote: 'The way Alveena captured my son\'s Baraat - the pride on his father\'s face, the joy in our family\'s eyes, the beauty of our traditions - it brought tears to my eyes. She truly understands what these moments mean to Pakistani mothers.',
    culturalContext: 'Maternal pride and family celebration',
    familyRole: 'mother',
    rating: 5,
    year: '2022'
  }
];

const CommunityTestimonials: React.FC = () => {
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'mother':
      case 'grandmother':
        return Heart;
      case 'father':
        return Users;
      case 'couple':
        return Heart;
      case 'community_leader':
        return Building;
      default:
        return Star;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'mother':
      case 'grandmother':
        return 'text-yellow-400';
      case 'father':
        return 'text-yellow-500';
      case 'couple':
        return 'text-yellow-600';
      case 'community_leader':
        return 'text-yellow-300';
      default:
        return 'text-yellow-400';
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 border border-yellow-400/5 rounded-full -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 border border-yellow-400/10 rounded-full translate-x-32 translate-y-32"></div>
      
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
            Trusted by Pakistani Families Across Gujranwala
          </h2>
          <p className="text-xl text-gray-300 font-playfair max-w-4xl mx-auto leading-relaxed">
            For over 8 years, we've been honored to capture the most sacred moments for Pakistani families. 
            Here's what parents, grandparents, couples, and community leaders say about our genuine understanding 
            of Islamic traditions and cultural values.
          </p>
          
          <div className="flex justify-center items-center mt-8 space-x-8">
            <div className="text-center">
              <div className="text-3xl font-bold gold-text-gradient">150+</div>
              <div className="text-gray-400 font-playfair">Pakistani Families Served</div>
            </div>
            <div className="w-px h-12 bg-yellow-400/20"></div>
            <div className="text-center">
              <div className="text-3xl font-bold gold-text-gradient">8+</div>
              <div className="text-gray-400 font-playfair">Years in Gujranwala Community</div>
            </div>
            <div className="w-px h-12 bg-yellow-400/20"></div>
            <div className="text-center">
              <div className="text-3xl font-bold gold-text-gradient">5</div>
              <div className="text-gray-400 font-playfair">Local Mosques Recommend Us</div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const IconComponent = getRoleIcon(testimonial.familyRole);
            const iconColor = getRoleColor(testimonial.familyRole);
            
            return (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-900/80 via-black/80 to-gray-900/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-6 relative overflow-hidden group hover:border-yellow-400/40 transition-all duration-300"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-20 h-20 border-l border-b border-yellow-400/10 rounded-bl-xl"></div>
                
                {/* Profile Section */}
                <div className="flex items-center mb-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400/30"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-6 h-6 bg-gray-900 rounded-full flex items-center justify-center border border-yellow-400/30`}>
                      <IconComponent className={`w-3 h-3 ${iconColor}`} />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="font-playfair font-semibold text-white text-lg">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.relationship}</p>
                    <p className="text-yellow-400 text-xs">{testimonial.location} • {testimonial.year}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="ml-2 text-sm text-gray-400">{testimonial.ceremony}</span>
                </div>

                {/* Quote */}
                <blockquote className="text-gray-300 font-playfair italic leading-relaxed mb-4">
                  "{testimonial.quote}"
                </blockquote>

                {/* Cultural Context Badge */}
                <div className="inline-block bg-yellow-400/10 border border-yellow-400/20 rounded-full px-3 py-1">
                  <span className="text-yellow-400 text-xs font-medium">{testimonial.culturalContext}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Community Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-black/80 via-gray-900/80 to-black/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-ballet gold-text-gradient mb-4">
              Community Standing & Religious Endorsements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Building className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-white font-semibold">Gujranwala Central Mosque</div>
                <div className="text-gray-400 text-sm">Recommended for Islamic ceremonies</div>
              </div>
              <div>
                <Users className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-white font-semibold">Pakistani Cultural Association</div>
                <div className="text-gray-400 text-sm">Member since 2018</div>
              </div>
              <div>
                <Heart className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <div className="text-white font-semibold">Family Referral Network</div>
                <div className="text-gray-400 text-sm">95% of clients from family recommendations</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunityTestimonials;
