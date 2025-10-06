# Consultation Flow Routing Map
**Visual representation of all possible paths through the consultation flow**

---

## Phase Structure Overview

```
PHASE 1: Entry & Trust Building (5-7 steps)
    ↓
PHASE 2: Pain Point Detection & Context (1-6 steps, varies by pain point)
    ↓
PHASE 3: Deep Qualification (5 steps) OR Adventure Branch (4 steps)
    ↓
PHASE 4: Budget Qualification & Mismatch (3 steps)
    ↓
PHASE 5: Recommendation & Conversion (2 steps)
```

---

## Complete Routing Logic Diagram

### Phase 1: Entry & Trust Building

```mermaid
graph TD
    A[welcome] --> B[entry-motivation]
    
    B -->|referred| C[referral-details]
    B -->|trauma| D[trauma-resolution]
    B -->|exploring/serious/urgent/planning| E[budget-reality]
    
    C --> E
    D --> E
    
    E -->|figuring-out| F[budget-education]
    E -->|bronze/silver/gold/platinum| G[decision-maker]
    
    F --> E
    
    G --> H[service-type]
```

**Entry Paths:**
- **Referral Path:** welcome → entry-motivation (referred) → referral-details → budget-reality → decision-maker → service-type
- **Trauma Path:** welcome → entry-motivation (trauma) → trauma-resolution → budget-reality → decision-maker → service-type
- **Standard Path:** welcome → entry-motivation (exploring/serious/urgent/planning) → budget-reality → decision-maker → service-type
- **Budget Education Loop:** budget-reality (figuring-out) → budget-education → budget-reality (retry)

**Step Count:** 5-7 steps depending on entry motivation and budget clarity

---

### Phase 2: Pain Point Detection & Context

```mermaid
graph TD
    H[service-type] --> I[pain-point-detection]
    
    I -->|venue| J1[venue-intelligence]
    I -->|timeline| J2[timeline-urgency]
    I -->|cultural-balance| J3[cultural-approach]
    I -->|privacy| J4[privacy-preferences]
    I -->|vendor-trauma| J5[vendor-trauma-details]
    I -->|budget-concern/none| J6{Service Type?}
    
    J1 -->|challenges| K1[venue-challenges]
    J1 -->|booked/looking| J6
    
    K1 --> J6
    J2 --> J6
    J3 -->|very-traditional| L[religious-requirements]
    J3 -->|other| J6
    L --> J6
    J4 --> J6
    J5 --> J6
    
    J6 -->|adventure| M1[adventure-destination]
    J6 -->|other| M2[event-scale]
```

**Pain Point Routing:**

1. **Venue Path:**
   - pain-point-detection (venue) → venue-intelligence → (challenges) → venue-challenges → next phase
   - pain-point-detection (venue) → venue-intelligence → (booked/looking) → next phase

2. **Timeline Path:**
   - pain-point-detection (timeline) → timeline-urgency → next phase

3. **Cultural Balance Path:**
   - pain-point-detection (cultural-balance) → cultural-approach → (very-traditional) → religious-requirements → next phase
   - pain-point-detection (cultural-balance) → cultural-approach → (other) → next phase

4. **Privacy Path:**
   - pain-point-detection (privacy) → privacy-preferences → next phase

5. **Vendor Trauma Path:**
   - pain-point-detection (vendor-trauma) → vendor-trauma-details → next phase

6. **Budget Concern / None Path:**
   - pain-point-detection (budget-concern/none) → next phase (no intermediate steps)

**Step Count:** 1-6 steps depending on pain point selected and follow-up questions

---

### Phase 3A: Wedding/Cultural/Family/Atelier Deep Qualification

```mermaid
graph TD
    M2[event-scale] -->|intimate| N[scale-intent]
    M2 -->|medium/large/grand| O[family-dynamics]
    
    N --> O
    O --> P[coverage-context]
    P --> Q[priority-ranking]
    Q --> R[hesitation-surfacing]
```

**Deep Qualification Path:**
- event-scale → (intimate) → scale-intent → family-dynamics → coverage-context → priority-ranking → hesitation-surfacing
- event-scale → (medium/large/grand) → family-dynamics → coverage-context → priority-ranking → hesitation-surfacing

**Special Routing:**
- **Scale Intent Trigger:** Only shown if event-scale = "Intimate gathering (up to 50 guests)"
- **Bronze Dignity Modal:** Triggered if scale-intent = "budget" (but currently not working)

**Step Count:** 5 steps (6 if intimate scale)

---

### Phase 3B: Adventure Branch

```mermaid
graph TD
    M1[adventure-destination] --> AD1[adventure-travel]
    AD1 --> AD2[adventure-style]
    AD2 --> AD3[adventure-duration]
    AD3 --> AD4[recommendation]
```

**Adventure Path:**
- adventure-destination → adventure-travel → adventure-style → adventure-duration → recommendation

**⚠️ Issue:** Adventure bypasses all Phase 4 & 5 steps (qualification, tier calculation, Dignitas check, lingering concerns)

**Step Count:** 4 steps (then directly to recommendation)

---

### Phase 4: Budget Qualification & Mismatch

```mermaid
graph TD
    R[hesitation-surfacing] --> S[tier-calculation]
    S --> T[budget-mismatch-education]
    T --> U[dignitas-qualification]
```

**Budget Qualification Path:**
- hesitation-surfacing → tier-calculation → budget-mismatch-education → dignitas-qualification

**Tier Calculation Logic:**
Score based on:
- Event scale (intimate=0, medium=1, large=2, grand=3)
- Coverage style (essential=0, storytelling=1, cinematic=2, comprehensive=3)
- Timeline urgency (emergency/rushed=+1)
- Priorities (cultural/artistic/family/comprehensive=+1 each)
- Family dynamics (professional-community=+1)
- Venue challenges (multiple challenges=+1)

**Score to Tier Mapping:**
- 0-2: Bronze
- 3-5: Silver
- 6-8: Gold
- 9+: Platinum

**Budget Mismatch Detection:**
If calculated tier ≠ stated budget, `budgetMismatch = true`

**⚠️ Issue:** Mismatch education step shown even when no mismatch exists

**Step Count:** 3 steps

---

### Phase 5: Recommendation & Conversion

```mermaid
graph TD
    U[dignitas-qualification] --> V[lingering-concerns]
    V --> W[recommendation]
```

**Final Path:**
- dignitas-qualification → lingering-concerns → recommendation

**Dignitas Eligibility Logic:**
- Adventure service = always eligible
- OR fitScore >= 3 where fitScore counts:
  - Cultural depth priority
  - Artistic vision priority
  - Family legacy priority
  - Comprehensive coverage style
  - Complex event scale (large/grand)

**⚠️ Issue:** Dignitas invitation not rendered at recommendation step

**Step Count:** 2 steps

---

## Complete Path Examples by Profile

### Shortest Path: Luxury Adventure (9 steps)
```
welcome 
→ entry-motivation (serious) 
→ budget-reality (premium) 
→ decision-maker (couple) 
→ service-type (adventure) 
→ pain-point-detection (none) 
→ adventure-destination 
→ adventure-travel 
→ adventure-style 
→ adventure-duration 
→ recommendation
```

### Longest Path: Traumatized Traditional Family with Venue Challenges (22 steps)
```
welcome 
→ entry-motivation (trauma) 
→ trauma-resolution 
→ budget-reality (figuring-out) 
→ budget-education 
→ budget-reality (bronze) 
→ decision-maker (grandmother) 
→ service-type (wedding) 
→ pain-point-detection (venue) 
→ venue-intelligence (challenges) 
→ venue-challenges 
→ event-scale (intimate) 
→ scale-intent (budget) 
→ [Bronze Dignity Modal - should show] 
→ family-dynamics 
→ coverage-context 
→ priority-ranking 
→ hesitation-surfacing 
→ tier-calculation 
→ budget-mismatch-education 
→ dignitas-qualification 
→ lingering-concerns 
→ recommendation
```

### Standard Wedding Path: Professional Couple (18 steps)
```
welcome 
→ entry-motivation (serious) 
→ budget-reality (platinum) 
→ decision-maker (couple) 
→ service-type (wedding) 
→ pain-point-detection (none) 
→ event-scale (grand) 
→ family-dynamics 
→ coverage-context 
→ priority-ranking 
→ hesitation-surfacing 
→ tier-calculation 
→ budget-mismatch-education 
→ dignitas-qualification 
→ lingering-concerns 
→ recommendation
```

### Cultural Privacy Path: Ladies-Only Event (19 steps)
```
welcome 
→ entry-motivation (referred) 
→ referral-details 
→ budget-reality (gold) 
→ decision-maker (mother) 
→ service-type (cultural) 
→ pain-point-detection (privacy) 
→ privacy-preferences (strict-gender-separation) 
→ event-scale (large) 
→ family-dynamics 
→ coverage-context 
→ priority-ranking 
→ hesitation-surfacing 
→ tier-calculation 
→ budget-mismatch-education 
→ dignitas-qualification 
→ lingering-concerns 
→ recommendation
```

### Atelier Studio Path: Extended Family (16 steps)
```
welcome 
→ entry-motivation (planning) 
→ budget-reality (gold) 
→ decision-maker (council) 
→ service-type (atelier) 
→ pain-point-detection (none) 
→ event-scale (extended) [⚠️ should show atelier-specific scales] 
→ family-dynamics 
→ coverage-context [⚠️ confusing for studio session]
→ priority-ranking 
→ hesitation-surfacing 
→ tier-calculation [⚠️ irrelevant for fixed studio pricing]
→ budget-mismatch-education 
→ dignitas-qualification 
→ lingering-concerns 
→ recommendation
```

---

## Conditional Logic Summary

### Entry Motivation Routing:
- `referred` → referral-details (adds 1 step)
- `trauma` → trauma-resolution (adds 1 step)
- Others → skip directly to budget-reality

### Budget Reality Routing:
- `figuring-out` → budget-education → loop back (adds 1 step)
- Specific tier → decision-maker

### Pain Point Routing:
- `venue` → venue-intelligence → (maybe venue-challenges) (adds 1-2 steps)
- `timeline` → timeline-urgency (adds 1 step)
- `cultural-balance` → cultural-approach → (maybe religious-requirements) (adds 1-2 steps)
- `privacy` → privacy-preferences (adds 1 step)
- `vendor-trauma` → vendor-trauma-details (adds 1 step)
- `budget-concern` / `none` → skip to event-scale (adds 0 steps)

### Service Type Routing:
- `adventure` → adventure branch (4 steps to recommendation)
- Others → standard qualification path (12 steps to recommendation)

### Event Scale Routing:
- `intimate` → scale-intent (adds 1 step)
- Others → skip to family-dynamics

### Cultural Approach Routing:
- `very-traditional` → religious-requirements (adds 1 step)
- Others → skip to next phase

### Venue Intelligence Routing:
- `challenges` → venue-challenges (adds 1 step)
- Others → skip to next phase

---

## Step Count Ranges by Service Type

### Wedding / Cultural Events:
- **Minimum:** 16 steps (standard path, no pain points, no loops)
- **Average:** 18-19 steps (typical pain point + intimate scale)
- **Maximum:** 22+ steps (trauma + budget education + venue challenges + intimate + traditional)

### Atelier Studio:
- **Minimum:** 14 steps (standard path)
- **Average:** 15-16 steps
- **Maximum:** 18 steps (council + referred + hesitations)

### Family Portraits:
- **Minimum:** 15 steps
- **Average:** 16-17 steps
- **Maximum:** 19 steps

### Adventure Photography:
- **Minimum:** 9 steps (current implementation)
- **Expected:** 13-15 steps (if qualification added)
- **Maximum:** 17 steps (if full path implemented)

---

## Routing Issues & Gaps

### Missing Routes:

1. **Adventure Qualification Path**
   - Current: adventure-duration → recommendation
   - Should be: adventure-duration → adventure-hesitation-surfacing → adventure-qualification → recommendation

2. **Atelier Service-Specific Scales**
   - Current: Shows wedding scales (intimate/medium/large/grand)
   - Should be: Shows studio scales (individual/small-family/extended/multi-generational)

3. **Cultural Event Sub-Types**
   - Current: Generic "cultural" service
   - Should be: cultural → cultural-event-type (Mehndi/Dholki/Eid/Ladies-gathering) → pain-point

4. **Privacy to Religious Requirements Link**
   - Current: Privacy preferences → event-scale (religious requirements only if cultural-approach = very-traditional)
   - Should be: Privacy (strict) → cultural-approach → religious-requirements

5. **Budget Concern to Venue Intelligence**
   - Current: Budget concern → event-scale (skips venue entirely)
   - Should be: Budget concern → event-scale → venue-intelligence (optional: "Home venue to save costs?")

### Illogical Routes:

1. **Budget Mismatch Education Always Shows**
   - Issue: Shown even when calculated tier = stated budget
   - Should skip if no mismatch

2. **Coverage Context for Atelier**
   - Issue: Two-stage "what does coverage mean" question irrelevant for studio session
   - Should skip or show studio-specific version

3. **Tier Calculation for Atelier**
   - Issue: Bronze/Silver/Gold/Platinum tiers don't apply to fixed studio packages
   - Should skip tier-calculation for atelier

4. **Venue Intelligence for "Looking" Status**
   - Issue: User says "still looking for venue" but flow treats same as "booked"
   - Should offer venue recommendations or referrals

---

## Back Button Routing

The flow uses `consultationState.pathTaken` array to track user's journey. Back button should:

```typescript
const handleBack = () => {
  const previousStep = consultationState.pathTaken[consultationState.pathTaken.length - 1];
  setCurrentStep(previousStep);
  setConsultationState(prev => ({
    ...prev,
    pathTaken: prev.pathTaken.slice(0, -1)
  }));
};
```

**⚠️ Potential Issue:** Multi-select steps (priority-ranking, hesitation-surfacing) may lose state when backing up.

**Fix:** Preserve selections in state even when navigating back.

---

## Conclusion

The routing map reveals:
- ✅ Clear phase structure
- ✅ Logical pain point branching
- ⚠️ Adventure path too abbreviated
- ⚠️ Atelier needs service-specific routing
- ⚠️ Several conditional branches missing
- ⚠️ Some routes illogical (budget mismatch always shown, etc.)

**Priority routing fixes:**
1. Add adventure qualification path
2. Implement atelier-specific scales
3. Fix budget mismatch skip logic
4. Add cultural event sub-types
5. Link privacy to religious requirements
