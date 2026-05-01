import React from 'react';
import PillarHub from '@/components/PillarHub';

const FAQS = [
  { question: 'Can you live-stream conferences?', answer: 'Yes — multi-platform live streaming is available as an add-on, paired with multi-camera coverage.' },
  { question: 'Do you cover NGO field work and documentaries?', answer: 'We cover NGO programmes, field stories and documentaries with interview kits and respectful crew presence.' },
  { question: 'Can we get same-day edits for press?', answer: 'Same-day edit delivery is an add-on for press releases, social posts and recap reels.' },
  { question: 'Do you cover school graduations?', answer: 'Yes — graduations, ceremonies and class portraits across the Golden Triangle.' },
];

const EventsInstitutional: React.FC = () => <PillarHub clientTypeId="event" faqs={FAQS} />;
export default EventsInstitutional;
