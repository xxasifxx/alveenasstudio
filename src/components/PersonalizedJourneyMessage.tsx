import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Camera, Star } from 'lucide-react';
import { storyBridges, photographerPersonality } from '../content/StoryContent';

interface PersonalizedJourneyMessageProps {
  journeyType: string | null;
}

const PersonalizedJourneyMessage: React.FC<PersonalizedJourneyMessageProps> = ({ journeyType }) => {
  if (!journeyType) return null;

  const getJourneyMessage = (type: string) => {
    switch (type) {
      case 'weddings':
        return {
          icon: Heart,
          title: "Your Sacred Union Deserves Genuine Understanding",
          message: "We know that Pakistani weddings are about more than two people—they unite families, honor Islamic traditions, and celebrate community bonds. Your wedding isn't just your celebration—it's your parents' dreams coming true, your grandparents' blessings manifested, and your family's legacy continuing. From the blessed Nikah ceremony before Allah to the joyous Walima with your loved ones, we understand what each moment means to your family's heart.",
          culturalDepth: "From the emotional Mayun ceremony where mothers share their wisdom, to the vibrant Baraat procession celebrating your union, to the elegant Walima reception honoring your new beginning—each tradition deserves to be captured with the cultural understanding and artistic excellence your family's investment deserves.",
          familyConnection: "I understand that your mother has dreamed of this day, that your father wants to see you honored with dignity, and that your elders want traditions respected. Your wedding photography will become treasured family heirlooms, passed down through generations.",
          storyBridge: "Now, let me show you how these sacred moments come to life through my lens—each image honoring the cultural significance while creating the artistic beauty your family celebration deserves.",
          emphasis: "Trusted by Gujranwala families for 8+ years - we honor Islamic traditions, respect family hierarchies, and capture your celebrations with the cultural sensitivity your family deserves."
        };
      case 'portraits':
        return {
          icon: Users,
          title: "Three Generations United in Love and Tradition",
          message: "Where Dadi's wisdom meets Ammi's love and your dreams—we understand the beautiful chain of Pakistani family heritage. In Pakistani culture, family portraits aren't just photographs—they're visual prayers, capturing the bonds that connect generations and the love that defines our identity. Our portraits celebrate the elders who guide us, the parents who nurture us, and the children who carry our legacy forward.",
          culturalDepth: "I understand the importance of representing your family with honor and dignity, ensuring that every family member—from the respected elders to the youngest children—is captured in a way that reflects their place in the family hierarchy and the love that binds you together.",
          familyConnection: "These aren't just pictures for social media—they're the images that will hang in your family home, that your children will treasure, and that will remind future generations of the love, values, and traditions that shaped their heritage.",
          storyBridge: "Discover how I create family portraits that honor your cultural values while capturing the authentic emotions and connections that make your family unique.",
          emphasis: "Honoring the family bonds that make Pakistani culture so beautiful—from grandparents' blessings to parents' hopes to children's bright futures."
        };
      case 'events':
        return {
          icon: Star,
          title: "Community Celebrations That Honor Our Heritage",
          message: "From Eid gatherings where the whole family comes together to engagement ceremonies that unite two families—we understand how Pakistani celebrations strengthen community bonds and honor our cultural traditions. Pakistani family celebrations are profound expressions of our culture, faith, and community bonds, and every event is a chapter in your family's story of belonging and faith.",
          culturalDepth: "I approach every cultural event with the respect it deserves, understanding the religious significance, family dynamics, and traditional protocols that make each celebration meaningful. Whether it's capturing the solemnity of religious observances or the joy of family reunions, I ensure every moment is preserved with cultural authenticity.",
          familyConnection: "These celebrations strengthen the bonds between family members, honor our traditions, and create memories that connect us to our heritage. The photographs become visual reminders of the love, faith, and cultural pride that define your family's identity.",
          storyBridge: "See how I document cultural celebrations with the sensitivity and artistic vision that honors both your traditions and your family's unique story.",
          emphasis: "Celebrating the moments that bring Pakistani families and communities together in joy, tradition, and Islamic brotherhood."
        };
      case 'lifestyle':
        return {
          icon: Camera,
          title: "The Beautiful Rhythm of Pakistani Family Life",
          message: "The moments that make our hearts full—children reciting Quran with Dadi, Ammi's hands preparing family meals, fathers teaching sons about honor and respect. The most precious moments often happen in the quiet spaces between celebrations—when Nani shares stories with grandchildren, when families gather for evening tea, when children play while parents watch with loving eyes. We capture the authentic beauty of Pakistani family life where love, tradition, and faith interweave in daily moments.",
          culturalDepth: "I capture the authentic beauty of Pakistani family life—the way families gather, the respect shown to elders, the joy of children, the quiet moments of prayer and reflection. These images honor the values and traditions that make Pakistani families strong while celebrating the unique personality of your family.",
          familyConnection: "These lifestyle portraits become the visual diary of your family's daily love—the images that will remind you of this precious time when children were small, when grandparents were present, when the family was together in these beautiful, ordinary moments.",
          storyBridge: "Explore how I capture the authentic beauty of family life, creating images that honor your cultural values while celebrating the unique love that defines your family.",
          emphasis: "Because the everyday moments of Pakistani family life—filled with love, respect, and Islamic values—are truly extraordinary."
        };
      default:
        return null;
    }
  };

  const journeyData = getJourneyMessage(journeyType);
  if (!journeyData) return null;

  const IconComponent = journeyData.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-black/80 via-gray-900/80 to-black/80 backdrop-blur-md border border-yellow-400/20 rounded-xl p-8 mx-8 mb-12 relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 border border-yellow-400/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-20 h-20 border border-yellow-400/5 rounded-full translate-y-10 -translate-x-10"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-full flex items-center justify-center border border-yellow-400/30">
            <IconComponent className="w-8 h-8 text-yellow-400" />
          </div>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-ballet gold-text-gradient mb-4">
          {journeyData.title}
        </h3>
        
        <p className="text-lg text-gray-300 font-playfair leading-relaxed mb-6">
          {journeyData.message}
        </p>
        
        {journeyData.culturalDepth && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 rounded-lg border border-yellow-400/20">
            <p className="text-gray-300 font-playfair leading-relaxed">
              {journeyData.culturalDepth}
            </p>
          </div>
        )}
        
        {journeyData.familyConnection && (
          <div className="mb-6 p-4 bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-lg border border-gray-600/20">
            <p className="text-gray-300 font-playfair leading-relaxed italic">
              {journeyData.familyConnection}
            </p>
          </div>
        )}
        
        {journeyData.storyBridge && (
          <div className="mb-6 p-4 bg-gradient-to-r from-yellow-500/5 to-yellow-600/5 rounded-lg border border-yellow-400/10">
            <p className="text-yellow-200 font-playfair leading-relaxed">
              {journeyData.storyBridge}
            </p>
          </div>
        )}
        
        <div className="w-16 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-4"></div>
        
        <p className="text-yellow-400 font-playfair italic text-lg text-center">
          {journeyData.emphasis}
        </p>
      </div>
    </motion.div>
  );
};

export default PersonalizedJourneyMessage;
