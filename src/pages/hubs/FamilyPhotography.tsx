import React from 'react';
import PillarHub from '@/components/PillarHub';

const FAQS = [
  { question: 'Do you travel between Lahore, Islamabad and Rawalpindi?', answer: 'Yes — we cover all three cities of the Golden Triangle. Travel beyond is quoted on request.' },
  { question: 'Can sessions be ladies-only?', answer: 'Absolutely. We provide a female lead photographer and a discreet two-person setup for ladies-only or pardah sessions.' },
  { question: 'What should we wear?', answer: 'We share a wardrobe guide once your date is locked in — coordinated palettes work best on camera.' },
  { question: 'How long until we get our photos?', answer: 'Online gallery in 7–10 days; printed albums 4–6 weeks if added on.' },
];

const FamilyPhotography: React.FC = () => <PillarHub clientTypeId="family" faqs={FAQS} />;
export default FamilyPhotography;
