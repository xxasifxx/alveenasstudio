import React from 'react';
import PillarHub from '@/components/PillarHub';

const FAQS = [
  { question: 'Do you handle product styling and talent?', answer: 'Yes — we coordinate styling, models and on-set hair & makeup as add-ons. Brief us on the look you need.' },
  { question: 'What usage rights are included?', answer: 'Web and social usage is included by default. Print, paid ads and broadcast usage are quoted separately.' },
  { question: 'Can you turn one shoot into reels and posts?', answer: 'A Social Media Cutdowns add-on produces vertical reels for Instagram, TikTok and YouTube Shorts.' },
  { question: 'Do you shoot video too?', answer: 'Yes — commercial video and ad spots are part of our brand offering, single or multi-day.' },
];

const BrandCommercial: React.FC = () => <PillarHub clientTypeId="brand" faqs={FAQS} />;
export default BrandCommercial;
