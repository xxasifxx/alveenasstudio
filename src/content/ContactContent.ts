import { Phone, MessageCircle, Instagram, Mail, LucideIcon } from 'lucide-react';

export interface ContactMethod {
  icon: LucideIcon;
  title: string;
  value: string;
  link: string;
  description: string;
  color: string;
  type: 'direct_call' | 'whatsapp' | 'social' | 'email';
}

export interface ContactContent {
  sectionTitle: string;
  subtitle: string;
  contactMethods: ContactMethod[];
  quickBookingTitle: string;
  quickBookingDescription: string;
  whatsappButtonText: string;
  callButtonText: string;
  userLocation: string;
  referralSource: string;
  culturalContext: string;
}

export const contactContent: ContactContent = {
  sectionTitle: "Share Your Family's Sacred Vision With Us",
  subtitle: "We understand that choosing a photographer for your most precious celebrations is a family decision. Let's have a respectful conversation about your traditions, your family's needs, and how we can honor your sacred moments together.",
  contactMethods: [
    {
      icon: Phone,
      title: 'Call for Family Consultation',
      value: '+92 327 532 4081',
      link: 'tel:+923275324081',
      description: 'Available 9 AM - 8 PM (prayer time aware)',
      color: 'text-yellow-400',
      type: 'direct_call'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Family Chat',
      value: '+92 327 532 4081',
      link: 'https://wa.me/923275324081',
      description: 'Family-friendly conversations, quick responses',
      color: 'text-yellow-500',
      type: 'whatsapp'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      value: '@AlveenasPhotography',
      link: 'https://instagram.com/alveenasphotography',
      description: 'See our latest work',
      color: 'text-yellow-600',
      type: 'social'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'hello@alveenas.com',
      link: 'mailto:hello@alveenas.com',
      description: 'For detailed inquiries',
      color: 'text-yellow-300',
      type: 'email'
    }
  ],
  quickBookingTitle: "Ready for Your Family Consultation?",
  quickBookingDescription: "Let's discuss your family's sacred celebrations, understand your traditions, and create a plan that honors your cultural values and Islamic traditions.",
  whatsappButtonText: "Begin Family Conversation",
  callButtonText: "Schedule Family Consultation",
  userLocation: "Gujranwala",
  referralSource: "website",
  culturalContext: "South Asian"
};

// Static placeholder content
export const contactPlaceholderContent: ContactContent = {
  sectionTitle: "Let's Create Magic Together",
  subtitle: "Loading contact information...",
  contactMethods: [
    {
      icon: Phone,
      title: 'Phone',
      value: 'Loading...',
      link: '#',
      description: 'Contact details loading...',
      color: 'text-gray-400',
      type: 'direct_call'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      value: 'Loading...',
      link: '#',
      description: 'Contact details loading...',
      color: 'text-gray-400',
      type: 'whatsapp'
    },
    {
      icon: Instagram,
      title: 'Social',
      value: 'Loading...',
      link: '#',
      description: 'Contact details loading...',
      color: 'text-gray-400',
      type: 'social'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'Loading...',
      link: '#',
      description: 'Contact details loading...',
      color: 'text-gray-400',
      type: 'email'
    }
  ],
  quickBookingTitle: "Ready to Book?",
  quickBookingDescription: "Loading booking information...",
  whatsappButtonText: "Loading...",
  callButtonText: "Loading...",
  userLocation: "Gujranwala",
  referralSource: "website",
  culturalContext: "South Asian"
};
