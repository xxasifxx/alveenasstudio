import React from 'react';
import { motion } from 'framer-motion';

interface SocialMediaLink {
  platform: string;
  url: string;
  text: string;
  className: string;
}

interface LastChanceComponentProps {
  title?: string;
  subtitle?: string;
  socialLinks?: SocialMediaLink[];
  className?: string;
}

const defaultSocialLinks: SocialMediaLink[] = [
  {
    platform: 'instagram',
    url: 'https://instagram.com/alveena_photography',
    text: 'Follow on Instagram',
    className: 'bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-pink-400 hover:to-purple-500 transition-all duration-300'
  },
  {
    platform: 'facebook',
    url: 'https://facebook.com/alveena.photography',
    text: 'Follow on Facebook',
    className: 'bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-400 hover:to-blue-500 transition-all duration-300'
  }
];

const LastChanceComponent: React.FC<LastChanceComponentProps> = ({
  title = "Stay Connected with Alveena",
  subtitle = "Follow our journey and see more beautiful celebrations.",
  socialLinks = defaultSocialLinks,
  className = ""
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`py-16 px-4 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border-t border-yellow-400/20 ${className}`}
    >
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="text-3xl font-playfair gold-text-gradient mb-6">
          {title}
        </h3>
        <p className="text-lg text-gray-300 mb-8">
          {subtitle}
        </p>
        <div className="flex justify-center space-x-6 flex-wrap gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={link.className}
            >
              {link.text}
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default LastChanceComponent;

