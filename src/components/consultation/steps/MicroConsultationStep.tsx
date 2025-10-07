import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, CheckCircle } from 'lucide-react';
import { ConsultationState } from '@/types/ConsultationTypes';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface MicroConsultationStepProps {
  consultationState: ConsultationState;
  onSelection: (updates: Partial<ConsultationState>) => void;
  onNext: () => void;
}

interface ConsultationTopic {
  id: string;
  title: string;
  description: string;
  content: string;
}

const MicroConsultationStep: React.FC<MicroConsultationStepProps> = ({ 
  consultationState, 
  onSelection, 
  onNext 
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [viewedTopics, setViewedTopics] = useState<string[]>(
    consultationState.microConsultationsViewed || []
  );

  const getTopicsForHesitations = (): ConsultationTopic[] => {
    const hesitations = consultationState.hesitations || [];
    const topics: ConsultationTopic[] = [];

    if (hesitations.includes('quality-concerns')) {
      topics.push({
        id: 'quality-proof',
        title: 'How We Ensure Quality',
        description: 'Technical excellence and artistic standards',
        content: `**Our Quality Guarantee:**

• Professional-grade equipment (Sony A7IV, Canon R5)
• Backup bodies and lenses at every event
• RAW format shooting for maximum post-processing flexibility
• Color-calibrated editing workflow
• Multiple quality checkpoints before delivery

**You'll receive:**
• High-resolution edited images (minimum 4000px)
• Print-ready files (300 DPI)
• Web-optimized versions for sharing
• Album-ready curated selection

**Past families report:**
• 98% satisfaction with final image quality
• Zero delivery delays in past 2 years
• Images featured in 3 Pakistani bridal magazines`
      });
    }

    if (hesitations.includes('budget-anxiety')) {
      topics.push({
        id: 'value-explanation',
        title: 'Understanding Photography Investment',
        description: 'Why professional photography costs what it does',
        content: `**What you're actually paying for:**

• 10+ years of mastery and cultural understanding
• ₨500,000+ in professional equipment
• 40+ hours of work per wedding (not just event day)
• Professional editing (8-12 hours per event)
• Business costs (insurance, travel, backup equipment)

**Bronze Tier Reality:**
• 6 hours coverage, 2 photographers
• ~600-800 edited images
• Equipment cost: ₨200K+ deployed
• Actual photographer time: 30+ hours total
• Per-hour reality: ₨2,500-3,000/hour

**Compare to alternatives:**
• Uncle with DSLR: Free, but photos lost forever if wrong settings
• Budget photographer: ₨40-60K, often 1 person, inconsistent quality
• Dignitas Excellence: ₨70-200K+, professional reliability & artistry

Your memories are once-in-a-lifetime. Quality documentation is an investment, not an expense.`
      });
    }

    if (hesitations.includes('family-approval')) {
      topics.push({
        id: 'elder-trust',
        title: 'Earning Family Trust',
        description: 'How we work with multi-generational decisions',
        content: `**We understand Pakistani family dynamics:**

${consultationState.decisionMaker === 'mother' ? '**For Ammi:**' :
  consultationState.decisionMaker === 'grandmother' ? '**For Dadi:**' :
  consultationState.decisionMaker === 'father' ? '**For Abbu:**' : '**For Your Family:**'}

• We offer family conference calls where elders can ask questions directly
• We explain our modesty protocols and cultural respect approach
• We show portfolios from families similar to yours
• We provide references from community members

**Common Elder Concerns We Address:**
• "Will they respect our traditions?" → We document Islamic ceremonies with deep reverence
• "Are they trustworthy?" → We provide references from local families
• "Will they understand our values?" → We're part of your community, not outsiders
• "Can we afford this?" → We explain investment value in generational terms

**Recent family testimonials:**
• "Dadi was initially hesitant, but after seeing the Nikah portfolio, she insisted we book them" - Ayesha & Ahmed, 2024
• "Ammi called them directly and felt immediate trust. That's what mattered most." - Fatima & Bilal, 2023`
      });
    }

    if (hesitations.includes('timing-concerns')) {
      topics.push({
        id: 'timeline-reality',
        title: 'Wedding Timeline Guidance',
        description: 'How we handle rushed bookings and tight schedules',
        content: `**Your Timeline: ${consultationState.timelineUrgency}**

${consultationState.timelineUrgency === 'emergency' ? `
**Emergency Booking (< 1 month):**
• We maintain buffer capacity for last-minute bookings
• 24-hour response guarantee for urgent inquiries
• Expedited planning process (single consultation call)
• Same-week contract signing available
• Rush delivery option (3 days for preview gallery)

**What we need from you:**
• Immediate venue details
• Final event schedule
• Key family contacts
• 50% deposit to confirm
` : consultationState.timelineUrgency === 'rushed' ? `
**Rushed Booking (1-3 months):**
• Comfortable timeframe for quality planning
• 2-3 business days for consultation scheduling
• Standard planning process (2 consultation calls)
• Normal delivery timeline (2 weeks previews, 6 weeks final)

**Recommended timeline:**
• Week 1: Consultation + contract
• Week 2-4: Planning call + venue coordination
• Event week: Final confirmations
• Post-event: Delivery as scheduled
` : `
**Comfortable Planning (3+ months):**
• Ideal timeframe for comprehensive planning
• Multiple consultation opportunities
• Venue site visits (if local)
• Family meeting options
• Discounts for early bookings

**We can offer:**
• Enhanced planning collaboration
• Venue lighting pre-assessment
• Engagement shoot inclusion
• Family portrait session before wedding
`}

**Delivery timeline reality:**
• Preview gallery: 7-10 days post-event
• Full edited collection: 4-6 weeks
• Rush delivery: +₨15K for 2-week completion`
      });
    }

    if (hesitations.includes('cultural-fit')) {
      topics.push({
        id: 'cultural-authenticity',
        title: 'Our Cultural Understanding',
        description: 'How we honor Pakistani wedding traditions',
        content: `**We don't just photograph Pakistani weddings - we understand them.**

**Islamic Ceremony Protocols:**
• No photography during actual Nikah recitation (audio recording only)
• Respectful distance during prayers
• Understanding of religious significance moments
• Coordination with Imam/Qari for timing

**Cultural Traditions We Honor:**
${consultationState.culturalApproach === 'very-traditional' ? `
**For Traditional Families:**
• Dua moments captured with reverence, not interruption
• Elder blessings documented as sacred moments
• Modesty maintained in all poses and angles
• Family hierarchy respected in groupings
• Traditional rituals (Mehndi, Mayun) documented authentically
` : `
**For Mixed Tradition Families:**
• Balance of traditional ceremony documentation + contemporary couple portraits
• Both elder-focused family moments AND modern artistic shots
• Respect for religious moments + creative freedom in social time
• Cultural authenticity without feeling outdated
`}

**Modesty & Privacy:**
• Female photographer available for ladies-only events
• Hijab-friendly photography (no awkward requests)
• Gender-separated coverage when needed
• Family privacy respected (no social media without permission)

**Community Testimonials:**
• "They knew exactly when to step back during Nikah - not like other photographers who are intrusive" - Bilal & Hira, 2024
• "Dadi approved because they understood our conservative family values" - Ahmed & Zainab, 2023`
      });
    }

    if (hesitations.includes('vendor-trust')) {
      topics.push({
        id: 'reliability-proof',
        title: 'Why We\'re Different from "That Photographer"',
        description: 'Addressing previous vendor trauma',
        content: `**We understand you've been hurt before.**

**Your previous photographer issues:**
${(consultationState.previousVendorIssues || []).map(issue => `• ${issue}`).join('\n')}

**Our reliability guarantees:**

**Contract Protection:**
• Detailed written contract (no verbal promises)
• Specific deliverables timeline
• Backup photographer clause (if emergency)
• Full refund policy if we fail to deliver

**Communication:**
• WhatsApp updates throughout planning
• 24-hour response time guarantee
• Pre-event venue coordination call
• Post-event delivery timeline confirmation

**Delivery Accountability:**
• Preview gallery: 7-10 days (with daily progress updates)
• Final delivery: 6 weeks maximum
• If we're late: ₨5,000 discount per week delayed
• Lifetime cloud backup (your images never lost)

**What makes us different:**
• Zero late deliveries in 2+ years (verifiable)
• Transparent pricing (no hidden fees)
• Equipment redundancy (backup for backup)
• Professional business (registered, insured, accountable)

**Recent testimonial from previously-burned client:**
"After our first photographer disappeared with our deposit, we were terrified to trust again. Dignitas provided references, showed us their insurance, and over-communicated every step. They delivered 2 days EARLY. Finally, professionals who care." - Sana & Hassan, 2024`
      });
    }

    // Default topic if no specific hesitations
    if (topics.length === 0) {
      topics.push({
        id: 'general-confidence',
        title: 'Why Families Trust Us',
        description: 'Our approach to earning your confidence',
        content: `**What makes Dignitas different:**

**Professionalism:**
• Registered business with proper insurance
• Written contracts protecting both parties
• Transparent pricing with no hidden fees
• Backup equipment and photographers for every event

**Cultural Competency:**
• Deep understanding of Pakistani wedding traditions
• Respect for Islamic ceremony protocols
• Modesty and privacy as default, not afterthought
• Fluent in family dynamics and elder respect

**Technical Excellence:**
• 10+ years combined experience
• Professional-grade equipment (Sony A7IV, Canon R5)
• Advanced lighting techniques for any venue
• Color-calibrated editing workflow

**Reliability:**
• Zero late deliveries in past 2 years
• 24-hour response time guarantee
• Lifetime cloud backup of your images
• Post-delivery support (reprints, albums, etc.)

**Recent testimonials:**
• "Professional in every sense - from contract to delivery" - Dr. Fahad & family
• "They made my grandmother comfortable, which is saying something" - Ayesha & Ahmed
• "Finally, photographers who understand both quality AND culture" - Fatima & Bilal`
      });
    }

    return topics;
  };

  const topics = getTopicsForHesitations();

  const handleTopicView = (topicId: string) => {
    setSelectedTopic(topicId);
    if (!viewedTopics.includes(topicId)) {
      const updated = [...viewedTopics, topicId];
      setViewedTopics(updated);
      onSelection({ microConsultationsViewed: updated });
    }
  };

  const handleContinue = () => {
    onSelection({ microConsultationsViewed: viewedTopics });
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto p-6"
    >
      <div className="text-center mb-8">
        <BookOpen className="w-12 h-12 mx-auto mb-4 text-primary" />
        <h2 className="text-3xl font-playfair text-primary mb-3">
          Let's Address Your Concerns
        </h2>
        <p className="text-lg text-muted-foreground">
          We've prepared detailed information about the topics that matter to you
        </p>
      </div>

      {/* Topic Cards */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {topics.map((topic) => (
          <Card
            key={topic.id}
            className="p-6 cursor-pointer hover:border-primary transition-all relative"
            onClick={() => handleTopicView(topic.id)}
          >
            {viewedTopics.includes(topic.id) && (
              <CheckCircle className="absolute top-4 right-4 w-5 h-5 text-primary" />
            )}
            <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
            <p className="text-sm text-muted-foreground">{topic.description}</p>
          </Card>
        ))}
      </div>

      {/* Expanded Topic Content */}
      <AnimatePresence mode="wait">
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <Card className="p-8 relative">
              <button
                onClick={() => setSelectedTopic(null)}
                className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              {topics.find(t => t.id === selectedTopic) && (
                <div>
                  <h3 className="text-2xl font-playfair text-primary mb-4">
                    {topics.find(t => t.id === selectedTopic)?.title}
                  </h3>
                  <div className="prose prose-sm max-w-none whitespace-pre-line text-foreground/80">
                    {topics.find(t => t.id === selectedTopic)?.content}
                  </div>
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress & Continue */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-4">
          {viewedTopics.length} of {topics.length} topics reviewed
        </p>
        <Button
          onClick={handleContinue}
          size="lg"
          className="px-8"
        >
          {viewedTopics.length === topics.length 
            ? 'Continue with Confidence' 
            : 'Continue (you can return to this later)'}
        </Button>
      </div>
    </motion.div>
  );
};

export default MicroConsultationStep;
