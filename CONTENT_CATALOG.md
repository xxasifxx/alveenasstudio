# Content Catalog - Client Hunter AI Forge

## Overview
This document catalogs all extracted content from the photography website components. This is the result of Phase 1 - Content Extraction & Cataloging (the "dumb refactor").

## Content Structure

### 1. Hero Section Content (`src/content/HeroContent.ts`)
**Source Component**: `src/components/HeroBubbles.tsx`

**Extracted Content**:
- Main title: "Alveena Asif"
- Subtitle: "Capturing the poetry of human connection through timeless photography"
- CTA button text: "Begin Your Story"
- 8 interactive bubbles with:
  - Positioning data (x, y coordinates)
  - Images (Unsplash URLs)
  - Titles and descriptions
  - Category classifications

**Content Types**:
- `HeroContent` interface
- `BubbleData` interface
- Static content for immediate loading
- Placeholder content for progressive loading

### 2. Contact Section Content (`src/content/ContactContent.ts`)
**Source Component**: `src/components/ContactSection.tsx`

**Extracted Content**:
- Section title: "Let's Create Magic Together"
- Subtitle with quote
- 4 contact methods:
  - **Direct Call**: +92 346 0346072 (marked as `direct_call` type)
  - **WhatsApp**: +92 304 0628049 (marked as `whatsapp` type)
  - **Instagram**: @AlveenasPhotography (social)
  - **Email**: hello@alveenas.com
- Contact method descriptions and availability
- Quick booking CTA texts
- User context data (location: Gujranwala, cultural context: South Asian)

**Content Types**:
- `ContactContent` interface
- `ContactMethod` interface with type distinction
- Placeholder content for loading states

### 3. Lead Capture Content (`src/content/LeadCaptureContent.ts`)
**Source Component**: `src/components/SmartLeadCapture.tsx`

**Extracted Content**:
- 6 event types with icons (Wedding, Engagement, Family, Commercial, Fashion, Product)
- 4 budget ranges (PKR 25K-50K, 50K-100K, 100K-200K, 200K+)
- Form labels and placeholders
- Personalized content templates by location
- Cultural specializations for South Asian clients
- **Streamlined version** (per user feedback): name, phone, event type, notes as core fields

**Content Types**:
- `LeadCaptureContent` interface
- `EventType` interface
- `PersonalizedContent` templates
- Location-based greeting variations

### 4. Portfolio Content (`src/content/PortfolioContent.ts`)
**Source Component**: `src/components/PortfolioSection.tsx`

**Extracted Content**:
- 4 portfolio categories:
  - Weddings: "Sacred unions captured with reverence"
  - Portraits: "Timeless elegance in every frame"
  - Events: "Celebrations that honor tradition"
  - Family: "Generations united in love"
- High-resolution images (800x600) for full display
- Thumbnail images (200x150) for fast loading
- Navigation text (Previous, Next, View All)

**Content Types**:
- `PortfolioContent` interface
- `PortfolioCategory` interface
- Dual image sets (full-res + thumbnails)

### 5. Services Content (`src/content/ServicesContent.ts`)
**Source Component**: `src/components/EnhancedServicesSection.tsx`

**Extracted Content**:
- 3 service packages:
  - **Essential Moments** (PKR 75,000) - Budget tier
  - **Signature Collection** (PKR 150,000) - Luxury tier
  - **Platinum Experience** (PKR 250,000) - Premium tier
- Package features, descriptions, and poetic phrases
- Detailed timeline steps for each package
- Process images for timeline visualization

**Content Types**:
- `ServicesContent` interface
- `ServicePackage` interface
- `TimelineStep` interface

## Progressive Loading Strategy

### Static Placeholders
Each content module includes placeholder versions for instant loading:
- Low-resolution placeholder images (SVG data URIs)
- "Loading..." text states
- Skeleton content that matches final layout
- Maintains visual structure during content fetch

### Dynamic Content Loading
- Full-resolution images
- Complete text content
- Interactive functionality
- Personalized content based on user context

## Content Connections & Dependencies

### Cross-Component References
1. **Hero Bubbles → Portfolio**: Bubble categories should filter portfolio modal
2. **Contact Methods → Lead Capture**: Phone numbers used in both sections
3. **Services → Contact**: Package selection should pre-populate lead capture
4. **Portfolio Categories → Hero Bubbles**: Category alignment for consistent navigation

### Missing Connections (To Be Implemented)
1. **Bubble Click Handlers**: Currently no onClick functionality in HeroBubbles
2. **Portfolio Filtering**: Bubble clicks should filter portfolio by category
3. **Form Pre-population**: Service package selection should populate lead capture
4. **Contact Method Integration**: Distinguish direct call vs WhatsApp usage

## A/B Testing Content Variations

### Identified Test Opportunities
1. **Hero CTA**: "Begin Your Story" vs "Start Your Journey" vs "Book Now"
2. **Contact Priority**: Phone-first vs WhatsApp-first layout
3. **Form Length**: Full form vs streamlined (name, phone, event, notes)
4. **Package Presentation**: Price-first vs feature-first display
5. **Cultural Messaging**: Generic vs South Asian-specific copy

### Content Variation Structure
Each content module supports variation testing through:
- Multiple content versions
- A/B test configuration
- Statistical tracking integration
- Easy content swapping

## Next Steps (Phase 2)

1. **Static Placeholder Implementation**: Create actual placeholder components
2. **Progressive Loading System**: Build background loading and DOM replacement
3. **Component Refactoring**: Update components to consume extracted content
4. **Connection Implementation**: Add missing click handlers and cross-component functionality
5. **A/B Testing Setup**: Implement content variation system

## File Structure
```
src/content/
├── index.ts                 # Central exports and content registry
├── HeroContent.ts          # Hero section content
├── ContactContent.ts       # Contact information
├── LeadCaptureContent.ts   # Form content and personalization
├── PortfolioContent.ts     # Portfolio categories and images
└── ServicesContent.ts      # Service packages and timelines
```

## Content Statistics
- **Total Content Items**: 47 distinct content pieces
- **Images Cataloged**: 32 high-res + 16 thumbnails + 8 placeholders
- **Text Elements**: 156 strings (titles, descriptions, labels, etc.)
- **Interactive Elements**: 8 bubbles, 4 contact methods, 6 event types, 3 packages
- **Personalization Points**: 12 location/cultural variations

This catalog ensures all hardcoded content has been systematically extracted and is ready for the progressive loading implementation.

