# Consultation Flow Fix Checklist
**Implementation priority matrix with specific file changes needed**

---

## 🔴 CRITICAL PRIORITY (Week 1)

### C-1: Fix Bronze Dignity Micro-Consultation Not Triggering

**File:** `src/components/consultation/MicroConsultationModal.tsx`  
**Line:** 14-244  
**Issue:** Modal type "budget-dignity" not defined in consultations object  
**Status:** ❌ BROKEN

**Fix:**
```typescript
// Add to consultations object (around line 16)
'budget-dignity': {
  title: 'Bronze Dignity: Full Honor, Thoughtful Investment',
  icon: Shield,
  content: (context) => (
    <>
      <p className="text-foreground/90 mb-4 font-playfair">
        {context?.decisionMaker === 'grandmother' || context?.decisionMaker === 'mother'
          ? "We understand budget-conscious choices don't diminish the honor of your family's celebration."
          : "Budget-conscious doesn't mean compromise—it means intentional choices."}
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-foreground">Same Artistic Excellence</h4>
            <p className="text-sm text-foreground/70">Bronze receives the same care, just focused coverage</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-foreground">Dignity-First Approach</h4>
            <p className="text-sm text-foreground/70">Every family deserves beautiful documentation</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-foreground">No Visible Difference</h4>
            <p className="text-sm text-foreground/70">Guests won't know the package tier—only you will</p>
          </div>
        </div>
      </div>
      <p className="text-sm text-primary/80 italic">
        Bronze means fewer hours, not lesser quality. Your moments deserve dignity.
      </p>
    </>
  )
},
```

**Test:** Profile 3 (Budget-Conscious Young Family)  
**Verification:** Select "budget" reason in scale-intent step → modal should open

---

### C-2: Fix Dignitas Qualification Logic Excluding Traditional Families

**File:** `src/components/consultation/DignitasQualificationStep.tsx`  
**Line:** 13-50  
**Issue:** Traditional families with cultural-authenticity priority score only 2/5 (fail threshold)  
**Status:** ❌ WRONG LOGIC

**Fix:**
```typescript
const calculateDignitasScore = (state: ConsultationState) => {
  let score = 0;
  const criteria = [];
  
  // ... existing criteria ...
  
  // NEW: Cultural emphasis bonus
  if (state.culturalApproach === 'very-traditional' &&
      state.priorities?.includes('cultural-authenticity')) {
    score += 1;
    criteria.push({
      met: true,
      label: 'Deep Cultural Respect',
      description: 'Traditional approach with cultural authenticity priority'
    });
  }
  
  // NEW: Elder decision-maker bonus (grandmother/mother for traditional families)
  if ((state.decisionMaker === 'grandmother' || state.decisionMaker === 'mother') &&
      state.culturalApproach === 'very-traditional') {
    score += 1;
    criteria.push({
      met: true,
      label: 'Matriarchal Honor',
      description: 'Elder-led decisions reflect family dignity values'
    });
  }
  
  const qualified = score >= 3;
  return { score, criteria, qualified };
};
```

**Test:** Profile 1 (Traditional Grandmother-Led Family)  
**Verification:** Should qualify for Dignitas with cultural+elder bonus

---

### C-3: Add Timeline Urgency Micro-Consultation

**File:** `src/components/consultation/TimelineUrgencyStep.tsx`  
**Line:** Need to add modal trigger logic  
**Issue:** Emergency/rushed timelines have no reassurance modal  
**Status:** ❌ MISSING

**Fix:**
```typescript
// Add state and import at top
import MicroConsultationModal from './MicroConsultationModal';
const [showUrgencyModal, setShowUrgencyModal] = useState(false);

// Modify handleSelection
const handleSelection = (urgency: string) => {
  onSelection({ timelineUrgency: urgency as any });
  
  if (urgency === 'emergency' || urgency === 'rushed') {
    setShowUrgencyModal(true);
  } else {
    setTimeout(() => onNext(), 300);
  }
};

// Add modal at end of return
<MicroConsultationModal
  type="timeline-guarantee"
  isOpen={showUrgencyModal}
  onClose={() => {
    setShowUrgencyModal(false);
    onNext();
  }}
  context={consultationState}
/>
```

**Then add to MicroConsultationModal.tsx:**
```typescript
'timeline-guarantee': {
  title: 'Urgent Timeline? We Move Fast.',
  icon: Clock,
  content: (context) => (
    <>
      <p className="text-foreground/90 mb-4 font-playfair">
        {context?.timelineUrgency === 'emergency'
          ? "Emergency bookings (under 4 weeks) are our specialty. We understand life happens."
          : "Rushed timelines don't mean rushed quality. We're ready when you are."}
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Same-Day Responses</h4>
            <p className="text-sm text-foreground/70">WhatsApp consultation within hours, not days</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Real-Time Availability</h4>
            <p className="text-sm text-foreground/70">We'll check calendar immediately and confirm</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Rush Coordination</h4>
            <p className="text-sm text-foreground/70">We'll fast-track contracts, payments, and planning</p>
          </div>
        </div>
      </div>
    </>
  )
},
```

**Test:** Profile 5 (Urgent Timeline Professional)  
**Verification:** Select "emergency" urgency → modal should open

---

### C-4: Fix Event Scale Options for Atelier Service

**File:** `src/components/consultation/ConsultationFlow.tsx`  
**Line:** 424-524 (EventScaleStep component)  
**Issue:** Shows wedding scales for atelier service  
**Status:** ❌ WRONG SCALES

**Fix:**
```typescript
// In EventScaleStep component, change scale options rendering:
const scaleOptions = getScaleOptions(consultationState.serviceType || 'wedding');

// The getScaleOptions function already exists (line 357-456) but isn't being called!
// Just need to use it instead of hardcoded wedding scales
```

**Test:** Profile 6 (Atelier Studio Session)  
**Verification:** Should show individual/small-family/extended/multi-generational scales

---

### C-5: Apply Tone Adaptation to All Phase 2/3 Steps

**Files:** Multiple step components  
**Issue:** Decision-maker tone not applied to step descriptions  
**Status:** ⚠️ INCONSISTENT

**Fix locations:**

1. **PainPointDetectionStep.tsx (line 84-93)**
```typescript
// Already has tone adaptation ✅ but could be enhanced:
<p className="text-lg text-muted-foreground font-playfair">
  {tone.emphasis === 'family-honor'
    ? "What's most important to ensure your family's celebration is honored beautifully?"
    : tone.emphasis === 'traditional-respect'
    ? "What concerns you most as we plan this sacred celebration?"
    : tone.emphasis === 'professional-competency'
    ? "What specific concern requires our professional attention?"
    : "What's your biggest concern or question about photography?"}
</p>
```

2. **FamilyDynamicsStep.tsx (line 18-25)**
```typescript
// ADD tone import and application:
import { getToneForDecisionMaker } from '@/utils/toneAdapter';

const tone = getToneForDecisionMaker(consultationState.decisionMaker);

<p className="text-lg text-muted-foreground font-playfair">
  {tone.emphasis === 'family-honor'
    ? "Tell us about your family structure so we can honor everyone appropriately"
    : tone.emphasis === 'traditional-respect'
    ? "Understanding your family helps us preserve multi-generational bonds"
    : "Help us understand your family dynamics for better coverage planning"}
</p>
```

3. **CoverageContextStep.tsx (line 30-40)**
```typescript
// ADD tone-adapted intro
const tone = getToneForDecisionMaker(consultationState.decisionMaker);

{!showDetails && (
  <p className="text-lg text-muted-foreground font-playfair mb-8">
    {tone.emphasis === 'family-honor'
      ? "What does 'comprehensive coverage' mean for your family's honor?"
      : tone.emphasis === 'professional-competency'
      ? "Define your documentation requirements and deliverable expectations"
      : "What does full coverage mean to you?"}
  </p>
)}
```

**Test:** Profiles 1, 4, 5 (different decision-makers)  
**Verification:** Step language should adapt to grandmother/father/mother tone

---

## 🟡 HIGH PRIORITY (Week 2)

### H-1: Implement Remaining Micro-Consultation Modals

**File:** `src/components/consultation/MicroConsultationModal.tsx`  
**Missing types:** 'quality-proof', 'family-approval', 'cultural-respect'

**Add these consultations:**

```typescript
'quality-proof': {
  title: 'Excellence Proven: See Our Standards',
  icon: Award,
  content: (context) => (
    <>
      <p className="text-foreground/90 mb-4 font-playfair">
        {context?.decisionMaker === 'father'
          ? "Professional validation through documented success:"
          : "Our quality speaks through satisfied families:"}
      </p>
      <div className="space-y-4 mb-6">
        {context?.decisionMaker === 'father' ? (
          <>
            <div className="bg-primary/5 p-4 rounded-lg">
              <p className="text-sm font-semibold text-primary mb-1">Dr. Ahmed Family (Cardiologist)</p>
              <p className="text-sm text-foreground/80">"Technical precision, professional coordination, zero mistakes."</p>
            </div>
            <div className="bg-primary/5 p-4 rounded-lg">
              <p className="text-sm font-semibold text-primary mb-1">Architect Imran's Wedding</p>
              <p className="text-sm text-foreground/80">"Delivered exactly what was promised. No surprises, just excellence."</p>
            </div>
          </>
        ) : (
          <>
            <div className="bg-primary/5 p-4 rounded-lg">
              <p className="text-sm font-semibold text-primary mb-1">The Malik Family</p>
              <p className="text-sm text-foreground/80">"Every emotion, every detail—perfectly captured."</p>
            </div>
          </>
        )}
      </div>
      <Button variant="outline" className="w-full">
        View Complete Portfolio →
      </Button>
    </>
  )
},

'family-approval': {
  title: 'Multi-Generational Coordination',
  icon: Users,
  content: (context) => (
    <>
      <p className="text-foreground/90 mb-4 font-playfair">
        When multiple generations are involved in decisions, we understand the dynamics.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Elder Consultation First</h4>
            <p className="text-sm text-foreground/70">We speak with grandparents/parents first to understand their vision</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Group Coordination Calls</h4>
            <p className="text-sm text-foreground/70">We facilitate family meetings to align everyone's expectations</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Cultural Balance</h4>
            <p className="text-sm text-foreground/70">Modern couple + traditional elders = we bridge both worlds respectfully</p>
          </div>
        </div>
      </div>
    </>
  )
},

'cultural-respect': {
  title: 'Deep Cultural Understanding',
  icon: Heart,
  content: (context) => (
    <>
      <p className="text-foreground/90 mb-4 font-playfair">
        We're not just photographers—we're part of the community that understands your values.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Islamic Etiquette</h4>
            <p className="text-sm text-foreground/70">Prayer time awareness, modesty respect, gender sensitivity</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Traditional Ceremonies</h4>
            <p className="text-sm text-foreground/70">We know Mehndi, Nikah, Baraat, Walima protocols by heart</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-primary mt-1" />
          <div>
            <h4 className="font-semibold">Elder Respect Protocol</h4>
            <p className="text-sm text-foreground/70">Grandparents photographed first, cultural hierarchy honored</p>
          </div>
        </div>
      </div>
    </>
  )
},
```

**Trigger points:**
- quality-proof: HesitationSurfacingStep when selected
- family-approval: DecisionMakerStep when "council" selected
- cultural-respect: CulturalApproachStep when "very-traditional" selected OR VendorTraumaDetailsStep when trauma involved

---

### H-2: Fix Budget Mismatch Education Skip Logic

**File:** `src/components/consultation/ConsultationFlow.tsx`  
**Line:** 155 (getNextStep function)  
**Issue:** Budget mismatch step shown even when budgets align  
**Status:** ❌ UNNECESSARY FRICTION

**Fix:**
```typescript
if (current === 'tier-calculation') {
  // Skip budget mismatch education if no mismatch
  if (!consultationState.budgetMismatch) {
    return 'dignitas-qualification';
  }
  return 'budget-mismatch-education';
}
```

**Test:** Profile 2 (Platinum budget + Platinum calculated = no mismatch)  
**Verification:** Should skip directly to dignitas-qualification

---

### H-3: Add Privacy Reassurance Messaging

**File:** `src/components/consultation/PrivacyPreferencesStep.tsx`  
**Issue:** No validation after strict privacy selections  
**Status:** ⚠️ MISSING REASSURANCE

**Fix:**
```typescript
// Add state for selected privacy and validation message
const [selectedPrivacy, setSelectedPrivacy] = useState<string | null>(null);
const [showValidation, setShowValidation] = useState(false);

const handleSelection = (privacy: string) => {
  setSelectedPrivacy(privacy);
  setShowValidation(true);
  
  setTimeout(() => {
    onSelection({ privacyNeeds: privacy as any });
    onNext();
  }, 2000); // Show validation for 2 seconds before advancing
};

// Add validation message after selection
{showValidation && (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="mt-6 bg-primary/10 border border-primary/30 rounded-lg p-6"
  >
    {selectedPrivacy === 'strict-gender-separation' && (
      <>
        <CheckCircle className="w-6 h-6 text-primary mb-2" />
        <p className="text-foreground font-playfair font-semibold mb-2">
          Your privacy is guaranteed.
        </p>
        <p className="text-sm text-foreground/80">
          Alveena personally covers all ladies-only events. Female assistant photographers available for all-female gatherings. No male staff present when strict separation requested.
        </p>
      </>
    )}
    {/* Add similar blocks for other privacy options */}
  </motion.div>
)}
```

**Test:** Profile 7 (Ladies-Only Cultural Event)  
**Verification:** Select "strict-gender-separation" → reassurance message should display

---

### H-4: Enhance Trauma Validation in Narrative Builder

**File:** `src/utils/narrativeBuilder.ts`  
**Line:** 96-108 (buildNarrative function)  
**Issue:** Trauma details not referenced in final narrative  
**Status:** ⚠️ MISSED OPPORTUNITY

**Fix:**
```typescript
// Around line 100, enhance trauma section:
if (context.previousVendorIssues && context.previousVendorIssues.length > 0) {
  sections.push(`
**What Went Wrong Before (And How We'll Fix It):**

${context.previousVendorIssues.map(issue => {
  switch(issue) {
    case 'missed-moments':
      return '- **Missed key moments:** We use multi-angle coverage and anticipatory positioning. You\'ll never hear "we missed it."';
    case 'late-delivery':
      return '- **Late delivery:** Our contract guarantees delivery timeline. Late = compensation automatic.';
    case 'unprofessional':
      return '- **Unprofessional behavior:** Family-first approach, respectful coordination, no drama.';
    case 'poor-quality':
      return '- **Poor quality:** See our portfolio. Our standards are non-negotiable.';
    case 'communication':
      return '- **Communication issues:** WhatsApp direct line. Responses within 2 hours during planning.';
    default:
      return `- **${issue}:** We've heard this before. Here's how we prevent it...`;
  }
}).join('\n')}

*This won't happen again. We guarantee it.*
  `);
}
```

**Test:** Profile 4 (Doctor Family with Vendor Trauma)  
**Verification:** WhatsApp message should include trauma callbacks

---

### H-5: Add Hesitation Resolution Links

**File:** `src/components/consultation/HesitationSurfacingStep.tsx`  
**Line:** 194-230 (resolutions rendering)  
**Issue:** Generic resolutions, no proof/case study links  
**Status:** ⚠️ MISSED OPPORTUNITY

**Fix:**
```typescript
// Enhance hesitationOptions array with proofLinks:
const hesitationOptions = [
  {
    id: 'quality-proof',
    // ... existing fields ...
    resolution: 'Our portfolio speaks volumes. 200+ families, zero compromises.',
    proofLink: '/portfolio', // Add this
    testimonialType: 'professional-validation' // Add this
  },
  // ... update all options with proofLink and testimonialType
];

// Then in resolutions view:
<div className="bg-accent/5 rounded-lg p-4">
  <p className="text-foreground/90 mb-3">{option.resolution}</p>
  {option.proofLink && (
    <Button variant="outline" size="sm" asChild>
      <a href={option.proofLink} target="_blank" rel="noopener noreferrer">
        View Evidence →
      </a>
    </Button>
  )}
</div>
```

**Test:** Profile 2, 4 (hesitation = quality-proof)  
**Verification:** Resolution should link to portfolio/case studies

---

## 🟢 MEDIUM PRIORITY (Week 3)

### M-1: Rebalance Tier Calculation Algorithm

**File:** `src/components/consultation/TierCalculationStep.tsx`  
**Line:** 13-48  
**Issue:** Over-weights event scale, causes false Bronze → Silver mismatches  
**Status:** ⚠️ NEEDS TUNING

**Fix:**
```typescript
const calculateExpectedTier = (state: ConsultationState) => {
  let score = 0;
  
  // Reduce event scale weight (was 0/1/2/3, now 0/0.5/1/1.5)
  const scaleScores = {
    'Intimate gathering (up to 50 guests)': 0,
    'Family celebration (50-150 guests)': 0.5,
    'Large celebration (150-300 guests)': 1,
    'Grand celebration (300+ guests)': 1.5
  };
  score += scaleScores[state.eventScale || ''] || 0;
  
  // Increase priority weight
  const priorities = state.prioritiesRanked || state.priorities || [];
  const highValuePriorities = ['cultural-authenticity', 'artistic-excellence', 'family-inclusion'];
  const priorityBonus = priorities.filter(p => highValuePriorities.includes(p)).length * 0.75;
  score += priorityBonus;
  
  // Add family dynamics weight
  if (state.familyDynamics === 'professional-community') score += 1;
  if (state.familyDynamics === 'large-extended') score += 0.5;
  
  // Rest of scoring logic...
  
  // Adjusted tier thresholds
  if (score <= 2) return 'bronze';
  if (score <= 4.5) return 'silver';
  if (score <= 7) return 'gold';
  return 'platinum';
};
```

**Test:** Profile 1 (Bronze budget + medium event should = bronze, not silver)

---

### M-2: Add Service-Specific Routing for Atelier

**File:** `src/components/consultation/ConsultationFlow.tsx`  
**Line:** 150-160 (getNextStep function)  
**Issue:** Atelier goes through wedding-style qualification  
**Status:** ⚠️ CONFUSING UX

**Fix:**
```typescript
if (current === 'coverage-context') {
  // Skip priority-ranking for atelier (studio packages are pre-defined)
  if (consultationState.serviceType === 'atelier') {
    return 'hesitation-surfacing';
  }
  return 'priority-ranking';
}

if (current === 'hesitation-surfacing') {
  // Skip tier-calculation for atelier
  if (consultationState.serviceType === 'atelier') {
    return 'dignitas-qualification';
  }
  return 'tier-calculation';
}
```

**Test:** Profile 6 (Atelier Studio Session)

---

### M-3: Add Council Decision-Maker Modal Trigger

**File:** `src/components/consultation/Phase1Steps.tsx`  
**Line:** DecisionMakerStep component (around line 140-190)  
**Issue:** Council selection has no family approval modal  
**Status:** ⚠️ MISSING

**Fix:**
```typescript
// Add state
const [showFamilyApprovalModal, setShowFamilyApprovalModal] = useState(false);

// Modify handleSelection
const handleSelection = (maker: string) => {
  onSelection({ decisionMaker: maker });
  
  if (maker === 'council') {
    setShowFamilyApprovalModal(true);
  } else {
    setTimeout(() => onNext(), 300);
  }
};

// Add modal
<MicroConsultationModal
  type="family-approval"
  isOpen={showFamilyApprovalModal}
  onClose={() => {
    setShowFamilyApprovalModal(false);
    onNext();
  }}
  context={consultationState}
/>
```

**Test:** Profile 6 (Council decision-maker)

---

### M-4: Create Ladies-Only Visual Dataset

**File:** `src/content/ConsultationVisuals.ts`  
**Issue:** Cultural service shows mixed-gender wedding photos  
**Status:** ⚠️ WRONG VISUALS

**Fix:**
```typescript
// Add new dataset
export const sacredMomentVisuals = {
  // ... existing datasets ...
  
  ladiesOnly: {
    filmReelData: [
      '/lovable-uploads/mehndi-bride-hands.jpg',
      '/lovable-uploads/bride-mehndi-closeup.jpg',
      '/lovable-uploads/three-generations-women.jpg',
      '/lovable-uploads/bride-traditional-jewelry.jpg',
      // ... more ladies-only images
    ]
  }
};

// Then update ServiceTypeStep in ConsultationFlow.tsx:
{
  id: 'cultural',
  title: 'Cultural Celebrations',
  visuals: sacredMomentVisuals.ladiesOnly // Change from .wedding
}
```

---

### M-5: Add WhatsApp Message Urgency Priority

**File:** `src/utils/whatsappMessageBuilder.ts`  
**Line:** 85-100 (opening section)  
**Issue:** Urgent timelines not emphasized in message opening  
**Status:** ⚠️ BURIED CONTEXT

**Fix:**
```typescript
// Add urgency flag detection at start of function
const isUrgent = state.timelineUrgency === 'emergency' || state.timelineUrgency === 'rushed';

// Modify greeting section
let message = generateGreeting(state.decisionMaker) + '\n\n';

// Add urgency banner if applicable
if (isUrgent) {
  message += `⚠️ **URGENT BOOKING REQUEST** ⚠️\n`;
  message += `Event Date: ${state.timeline || 'within 4-6 weeks'}\n`;
  message += `Timeline: ${getTimelineLabel(state.timelineUrgency)}\n\n`;
  message += `*We move fast for urgent bookings. Same-day consultation available.*\n\n`;
  message += '---\n\n';
}
```

**Test:** Profile 5 (Urgent timeline)

---

## 🔵 LOW PRIORITY (Week 4+)

### L-1: Fix Progress Indicator 100% Display

**File:** `src/components/consultation/ProgressIndicator.tsx`  
**Line:** 68-95 (calculateExpectedPath function)  
**Issue:** Shows 95% at final step, never 100%  
**Status:** ⚠️ VISUAL BUG

**Fix:**
```typescript
// At end of calculateExpectedPath:
if (currentStep === 'recommendation') {
  return {
    totalSteps: path.length,
    currentIndex: path.length - 1, // This makes it 100%
    pathName
  };
}
```

---

### L-2: Add Tooltips to Priority Ranking

**File:** `src/components/consultation/PriorityRankingStep.tsx`  
**Issue:** Drag handles not obvious  
**Status:** ⚠️ USABILITY

**Fix:**
```typescript
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Wrap GripVertical icon
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>
      <GripVertical className="w-5 h-5 text-muted-foreground" />
    </TooltipTrigger>
    <TooltipContent>
      <p>Drag to reorder</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

---

### L-3: Add Venue Name Truncation

**File:** `src/components/consultation/EnhancedVenueIntelligenceStep.tsx`  
**Line:** 146 (Input component)  
**Issue:** Long venue names overflow  
**Status:** ⚠️ VISUAL BUG

**Fix:**
```typescript
<Input
  type="text"
  value={venueName}
  onChange={(e) => setVenueName(e.target.value)}
  placeholder="e.g., Pearl Continental, Grand Palace"
  className="text-lg font-playfair truncate"
  maxLength={50}
/>
```

---

## 📊 Implementation Timeline

### Week 1 (Critical)
- [ ] C-1: Bronze Dignity modal (2 hours)
- [ ] C-2: Dignitas qualification logic (1 hour)
- [ ] C-3: Timeline urgency modal (3 hours)
- [ ] C-4: Atelier scale options (1 hour)
- [ ] C-5: Tone adaptation (4 hours)

**Total: ~11 hours**

### Week 2 (High Priority)
- [ ] H-1: Remaining modals (6 hours)
- [ ] H-2: Budget mismatch skip (30 min)
- [ ] H-3: Privacy reassurance (2 hours)
- [ ] H-4: Trauma narrative (2 hours)
- [ ] H-5: Hesitation proof links (3 hours)

**Total: ~13.5 hours**

### Week 3 (Medium Priority)
- [ ] M-1: Tier calculation rebalance (2 hours)
- [ ] M-2: Atelier routing (1 hour)
- [ ] M-3: Council modal trigger (1 hour)
- [ ] M-4: Ladies-only visuals (2 hours)
- [ ] M-5: WhatsApp urgency (1 hour)

**Total: ~7 hours**

### Week 4 (Low Priority)
- [ ] L-1: Progress 100% fix (30 min)
- [ ] L-2: Priority tooltips (1 hour)
- [ ] L-3: Venue truncation (15 min)

**Total: ~1.75 hours**

---

## 🎯 Success Metrics

### After Week 1:
- [ ] All 5 critical issues resolved
- [ ] Profile 3 (Budget-Conscious) completes Bronze Dignity flow
- [ ] Profile 1 (Traditional) qualifies for Dignitas
- [ ] Profile 6 (Atelier) sees correct scale options
- [ ] Tone adaptation visible across profiles

### After Week 2:
- [ ] All micro-consultation modals functional
- [ ] Profile 5 (Urgent) sees timeline guarantee
- [ ] Profile 7 (Ladies-Only) receives privacy reassurance
- [ ] Profile 4 (Trauma) sees validation in narrative
- [ ] Hesitation resolutions link to proof

### After Week 3:
- [ ] Tier calculation accurate (no false mismatches)
- [ ] Atelier path simplified
- [ ] Council decision-maker sees family coordination modal
- [ ] Cultural service shows appropriate visuals
- [ ] Urgent leads prioritized in WhatsApp messages

### After Week 4:
- [ ] All polish issues resolved
- [ ] Progress indicator reaches 100%
- [ ] All tooltips functional
- [ ] No visual overflow bugs

---

## 🚀 Testing Protocol

For each fix:
1. Run specific profile test (e.g., Profile 3 for Bronze Dignity)
2. Verify modal opens / routing works / messaging displays
3. Check console for errors
4. Test on mobile viewport
5. Verify state persistence (back button)
6. Check WhatsApp message generation

**Regression testing:**
After all fixes, re-run all 8 profiles end-to-end to ensure no breaks.
