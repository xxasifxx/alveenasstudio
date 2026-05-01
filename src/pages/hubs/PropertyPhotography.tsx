import React from 'react';
import PillarHub from '@/components/PillarHub';

const FAQS = [
  { question: 'Do you shoot Airbnb / short-stay listings?', answer: 'Yes — Airbnb, Booking.com and short-stay listings are a core specialty, including twilight shots and 360° tours.' },
  { question: 'Can you supply drone footage?', answer: 'We are drone-equipped where local regulations permit. We confirm permissions before flying.' },
  { question: 'How fast can you deliver?', answer: 'Standard turnaround is 48 hours. Same-day delivery is available as an add-on.' },
  { question: 'Do you provide floor plans?', answer: 'Yes — 2D floor plan capture is offered as an add-on for listings.' },
];

const PropertyPhotography: React.FC = () => <PillarHub clientTypeId="property" faqs={FAQS} />;
export default PropertyPhotography;
