import { copy, LANG } from "@/i18n";
import type { WorkMode, CraftFamily } from "@/lib/talent/gateway";

/**
 * /join-guild copy — rebuilt on docs/02 (join-page intake + copy brief).
 * Two-level selection: work_mode → craft inside a craft_family.
 * Form values stay English so the desk brief reads the same in one place;
 * every visible string carries its Urdu twin (missing Urdu is a type error).
 */

/* ---------- small value→Urdu label maps (values are the gateway's English strings) ---------- */

export const CITY_UR: Record<string, string> = {
  Sialkot: "سیالکوٹ",
  Lahore: "لاہور",
  Islamabad: "اسلام آباد",
  Rawalpindi: "راولپنڈی",
  Gujranwala: "گوجرانوالہ",
  Faisalabad: "فیصل آباد",
  Multan: "ملتان",
  Sargodha: "سرگودھا",
  Bahawalpur: "بہاولپور",
  Karachi: "کراچی",
  Peshawar: "پشاور",
  Hyderabad: "حیدرآباد",
  Beyond: "باقی شہر",
};

export const AVAIL_UR: Record<string, string> = {
  "Full-time": "فل ٹائم",
  "Freelance / Per booking": "فری لانس / فی بکنگ",
  "Peak weekends only": "صرف سیزن کے ویک اینڈ",
  "Selective dates": "کچھ خاص تاریخیں",
};

export const CHARGE_UR: Record<string, string> = {
  Day: "فی دن",
  Shift: "فی شفٹ",
  Event: "فی تقریب",
  Hour: "فی گھنٹہ",
  Project: "فی کام",
  Route: "فی روٹ",
};

export const PREWORK_UR: Record<string, string> = {
  "Stock / materials": "سامان یا مال",
  "Fuel / tolls": "پٹرول یا ٹول",
  Labour: "مزدوری",
  "Equipment hire": "سامان کرایہ",
  None: "کوئی نہیں",
  Other: "کوئی اور",
};

export const ADVANCE_UR: Record<string, string> = {
  "At booking": "بکنگ کے وقت",
  "14 days before": "14 دن پہلے",
  "7 days before": "7 دن پہلے",
  "Before dispatch / setup": "روانگی یا سیٹ اپ سے پہلے",
  Other: "کوئی اور",
};

export const PROBLEM_UR: Record<string, string> = {
  "Late payment": "پیسے لیٹ ملنا",
  "Extra hours without pay": "بغیر ادائیگی اضافی وقت",
  "Extra guests or quantity": "مہمان یا مقدار بڑھ جانا",
  "Cancellation after buying material": "سامان خریدنے کے بعد تقریب منسوخ",
  "Damaged or missing equipment": "سامان ٹوٹنا یا گم ہونا",
  "Client changes after approval": "اوکے کے بعد کلائنٹ کا دل بدلنا",
  "Venue or permit problem": "ہال یا پرمٹ کا مسئلہ",
  Other: "کوئی اور",
};

/* ---------- craft catalog: { id, mode, family, group, en, ur } ---------- */

/** Path B adaptive group — decides which craft-specific fields render (docs/02 §4). */
export type CrewGroup = "shoot" | "post" | "technical" | "driver" | "dispatch" | "generic";

export interface CraftOption {
  id: string;
  mode: WorkMode;
  family: CraftFamily;
  /** Path B field group; undefined elsewhere. */
  group?: CrewGroup;
  en: string;
  ur: string;
}

export const CRAFTS: CraftOption[] = [
  /* Path A — media and production leadership (docs/02 §3) */
  { id: "photography_studio", mode: "media_business", family: "capture", en: "Photography studio", ur: "فوٹوگرافی سٹوڈیو" },
  { id: "film_production_house", mode: "media_business", family: "capture", en: "Film or production house", ur: "فلم یا پروڈکشن ہاؤس" },
  { id: "post_production_house", mode: "media_business", family: "post", group: "post", en: "Post-production house", ur: "ایڈیٹنگ / پوسٹ پروڈکشن ہاؤس" },
  { id: "equipment_rental", mode: "media_business", family: "equipment", en: "Equipment rental or gear owner", ur: "کیمرہ یا دوسرا سامان کرایہ پر" },
  { id: "production_dispatch_agency", mode: "media_business", family: "dispatch", group: "dispatch", en: "Production dispatch or crew agency", ur: "پروڈکشن ڈسپیچ / کریو ایجنسی" },
  { id: "media_transport_logistics", mode: "media_business", family: "transport", group: "dispatch", en: "Media transport or location logistics", ur: "میڈیا ٹیم کی ٹرانسپورٹ یا لوکیشن کام" },
  { id: "other_media_business", mode: "media_business", family: "other", en: "Other media business", ur: "میڈیا کا کوئی اور کاروبار" },

  /* Path B — individual production crew (docs/02 §4) */
  { id: "lead_photographer", mode: "individual_crew", family: "capture", group: "shoot", en: "Lead photographer", ur: "لیڈ فوٹوگرافر" },
  { id: "second_shooter_operator", mode: "individual_crew", family: "capture", group: "shoot", en: "Second shooter or camera operator", ur: "سیکنڈ شوٹر یا کیمرہ آپریٹر" },
  { id: "cinematographer_gimbal", mode: "individual_crew", family: "capture", group: "shoot", en: "Cinematographer or gimbal operator", ur: "سنیمٹوگرافر یا گمبل آپریٹر" },
  { id: "drone_operator", mode: "individual_crew", family: "capture", group: "shoot", en: "Drone operator", ur: "ڈرون آپریٹر" },
  { id: "video_editor", mode: "individual_crew", family: "post", group: "post", en: "Video editor", ur: "وڈیو ایڈیٹر" },
  { id: "photo_editor_retoucher", mode: "individual_crew", family: "post", group: "post", en: "Photo editor or retoucher", ur: "فوٹو ایڈیٹر یا ری ٹچر" },
  { id: "colorist", mode: "individual_crew", family: "post", group: "post", en: "Colorist", ur: "کلرسٹ" },
  { id: "album_designer", mode: "individual_crew", family: "post", group: "post", en: "Album designer", ur: "البم ڈیزائنر" },
  { id: "sound_recordist", mode: "individual_crew", family: "technical", group: "technical", en: "Sound recordist or audio editor", ur: "ساؤنڈ ریکارڈسٹ یا آڈیو ایڈیٹر" },
  { id: "lighting_gaffer_grip", mode: "individual_crew", family: "technical", group: "technical", en: "Lighting technician, gaffer or grip", ur: "لائٹنگ ٹیکنیشن، گفیر یا گرپ" },
  { id: "data_wrangler", mode: "individual_crew", family: "post", group: "post", en: "Data wrangler or ingest technician", ur: "ڈیٹا رینگلر یا انجیسٹ ٹیکنیشن" },
  { id: "production_coordinator_dispatcher", mode: "individual_crew", family: "dispatch", group: "dispatch", en: "Production coordinator or dispatcher", ur: "پروڈکشن کوآرڈینیٹر یا ڈسپیچر" },
  { id: "production_driver", mode: "individual_crew", family: "transport", group: "driver", en: "Driver assigned to production crews", ur: "پروڈکشن ٹیم کا ڈرائیور" },
  { id: "other_production_crew", mode: "individual_crew", family: "other", group: "generic", en: "Other production crew", ur: "کوئی اور پروڈکشن کریو" },

  /* Path C — allied event services (docs/02 §5). Families first, crafts searchable. */
  { id: "event_planner", mode: "allied_trade", family: "planning", en: "Event planner", ur: "ایونٹ پلانر" },
  { id: "wedding_planner", mode: "allied_trade", family: "planning", en: "Wedding planner", ur: "ویڈنگ پلانر" },
  { id: "creative_director", mode: "allied_trade", family: "planning", en: "Creative director", ur: "کریٹیو ڈائریکٹر" },
  { id: "venue_coordinator", mode: "allied_trade", family: "planning", en: "Venue coordinator", ur: "ہال کوآرڈینیٹر" },
  { id: "hospitality_rsvp", mode: "allied_trade", family: "planning", en: "Guest hospitality or RSVP team", ur: "مہمان نوازی یا RSVP والی ٹیم" },
  { id: "protocol_vip", mode: "allied_trade", family: "planning", en: "Protocol or VIP movement", ur: "پروٹوکول یا VIP کی آمدورفت" },
  { id: "permits_liaison", mode: "allied_trade", family: "planning", en: "Permits and local liaison", ur: "پرمٹ اور مقامی رابطہ" },
  { id: "banquet_hall", mode: "allied_trade", family: "venue", en: "Banquet hall", ur: "بینکٹ ہال" },
  { id: "marquee_venue", mode: "allied_trade", family: "venue", en: "Marquee venue", ur: "شامیانہ والی جگہ" },
  { id: "farmhouse_estate", mode: "allied_trade", family: "venue", en: "Farmhouse or private estate", ur: "فارم ہاؤس یا نجی ایسٹیٹ" },
  { id: "hotel_stay", mode: "allied_trade", family: "venue", en: "Hotel or guest accommodation", ur: "ہوٹل یا مہمانوں کے قیام کی جگہ" },
  { id: "bridal_room", mode: "allied_trade", family: "venue", en: "Bridal room or preparation studio", ur: "برائڈل روم یا تیاری والا کمرہ" },
  { id: "caterer", mode: "allied_trade", family: "food", en: "Caterer", ur: "کیٹرر" },
  { id: "degh_master", mode: "allied_trade", family: "food", en: "Degh master or bawarchi", ur: "دیگ والے یا باورچی" },
  { id: "live_food_station", mode: "allied_trade", family: "food", en: "Live food station", ur: "لائیو فوڈ اسٹیشن" },
  { id: "baker_dessert", mode: "allied_trade", family: "food", en: "Baker or dessert maker", ur: "بیکر یا میٹھی چیز بنانے والے" },
  { id: "waitstaff", mode: "allied_trade", family: "food", en: "Table service and waitstaff", ur: "ویٹر اور ٹیبل سروس" },
  { id: "crockery_hire", mode: "allied_trade", family: "food", en: "Crockery, linen or furniture hire", ur: "کروکری، لینن یا فرنیچر کرایہ پر" },
  { id: "decorator", mode: "allied_trade", family: "decor", en: "Decorator", ur: "ڈیکوریٹر" },
  { id: "florist", mode: "allied_trade", family: "decor", en: "Florist or flower supplier", ur: "پھول والے یا پھول سپلائر" },
  { id: "stage_fabricator", mode: "allied_trade", family: "decor", en: "Stage or set fabricator", ur: "اسٹیج یا سیٹ بنانے والے" },
  { id: "tent_supplier", mode: "allied_trade", family: "decor", en: "Tent or marquee supplier", ur: "شامیانہ سپلائر" },
  { id: "lighting_decor", mode: "allied_trade", family: "decor", en: "Lighting decor", ur: "لائٹ ڈیکور" },
  { id: "fabrication", mode: "allied_trade", family: "decor", en: "Carpentry, acrylic or metal fabrication", ur: "لکڑی، ایکریلک یا دھات کا کام" },
  { id: "printing_gifting", mode: "allied_trade", family: "decor", en: "Printing, invitations or gifting", ur: "پرنٹنگ، کارڈ یا گفٹنگ" },
  { id: "generator_power", mode: "allied_trade", family: "technical", en: "Generator or temporary power", ur: "جنریٹر یا عارضی بجلی" },
  { id: "ac_heating", mode: "allied_trade", family: "technical", en: "Air conditioning or heating", ur: "اے سی یا ہیٹنگ" },
  { id: "led_projection", mode: "allied_trade", family: "technical", en: "LED wall or projection", ur: "ایل ای ڈی وال یا پروجیکشن" },
  { id: "sound_system", mode: "allied_trade", family: "technical", en: "Sound system", ur: "ساؤنڈ سسٹم" },
  { id: "trussing_rigging", mode: "allied_trade", family: "technical", en: "Trussing or rigging", ur: "ٹراس یا رگنگ" },
  { id: "effects_fireworks", mode: "allied_trade", family: "technical", en: "Special effects or fireworks", ur: "سپیشل ایفیکٹس یا آتش بازی" },
  { id: "makeup_artist", mode: "allied_trade", family: "styling", en: "Makeup artist", ur: "میک اپ آرٹسٹ" },
  { id: "hair_stylist", mode: "allied_trade", family: "styling", en: "Hair stylist", ur: "ہیئر اسٹائلست" },
  { id: "bridal_stylist", mode: "allied_trade", family: "styling", en: "Bridal stylist", ur: "برائڈل اسٹائلست" },
  { id: "mehndi_artist", mode: "allied_trade", family: "styling", en: "Mehndi artist", ur: "مہندی آرٹسٹ" },
  { id: "safa_draper", mode: "allied_trade", family: "styling", en: "Safa or turban draper", ur: "سافا یا پگڑی باندھنے والے" },
  { id: "wardrobe_jewelry", mode: "allied_trade", family: "styling", en: "Wardrobe or jewelry escort", ur: "لباس یا زیور کا انتظام" },
  { id: "dj", mode: "allied_trade", family: "entertainment", en: "DJ", ur: "ڈی جے" },
  { id: "dhol_performers", mode: "allied_trade", family: "entertainment", en: "Dhol or entrance performers", ur: "ڈھول یا داخلے کے فنکار" },
  { id: "qawwal_singer", mode: "allied_trade", family: "entertainment", en: "Qawwal or live singer", ur: "قوال یا لائیو گلوکار" },
  { id: "band_orchestra", mode: "allied_trade", family: "entertainment", en: "Band or orchestra", ur: "بینڈ یا آرکسٹرا" },
  { id: "choreographer", mode: "allied_trade", family: "entertainment", en: "Choreographer", ur: "کوریوگرافر" },
  { id: "host_emcee", mode: "allied_trade", family: "entertainment", en: "Host or emcee", ur: "اینکر یا میزبان" },
  { id: "folk_troupe", mode: "allied_trade", family: "entertainment", en: "Folk or classical troupe", ur: "لوک یا کلاسیکی گروپ" },
  { id: "bridal_car", mode: "allied_trade", family: "transport", en: "Bridal car", ur: "برائڈل کار" },
  { id: "guest_transport", mode: "allied_trade", family: "transport", en: "Guest transport or coaster fleet", ur: "مہمانوں کی گاڑی یا کواسٹر" },
  { id: "outstation_transport", mode: "allied_trade", family: "transport", en: "Outstation or northern-route transport", ur: "آؤٹ سٹیشن یا شمالی روٹ" },
  { id: "cargo_vehicle", mode: "allied_trade", family: "transport", en: "Cargo vehicle for event equipment", ur: "سامان کی لوڈ گاڑی" },
  { id: "valet", mode: "allied_trade", family: "transport", en: "Valet", ur: "ویلٹ" },
  { id: "security", mode: "allied_trade", family: "safety", en: "Security", ur: "سیکیورٹی" },
  { id: "cleaning_waste", mode: "allied_trade", family: "safety", en: "Cleaning and waste crew", ur: "صفائی اور کچرے کا عملہ" },
  { id: "medical_first_aid", mode: "allied_trade", family: "safety", en: "Medical or first-aid cover", ur: "میڈیکل یا فرسٹ ایڈ" },
  /* §5 "Other" family: free-text trade name + the not-sure option. id "other"
     is what the gateway resolves against otherCraft. */
  { id: "other", mode: "allied_trade", family: "other", en: "Another trade (write it below)", ur: "کوئی اور کام (نیچے لکھیں)" },
  { id: "not_sure", mode: "allied_trade", family: "other", en: "I am not sure where my work fits", ur: "مجھے نہیں معلوم میرا کام کہاں فٹ ہوتا ہے" },
];

/* ---------- catalogs + helpers ---------- */

/** Allied families display order (docs/02 §5). */
export const FAMILIES: CraftFamily[] = [
  "planning", "venue", "food", "decor", "technical", "styling", "entertainment", "transport", "safety", "other",
];

export const FAMILY_LABEL: Record<CraftFamily, { en: string; ur: string }> = {
  capture: { en: "Cameras and capture", ur: "کیمرہ اور شوٹ" },
  post: { en: "Post-production", ur: "ایڈیٹنگ اور پوسٹ" },
  equipment: { en: "Equipment", ur: "سامان" },
  dispatch: { en: "Dispatch and coordination", ur: "ڈسپیچ اور کوآرڈینیشن" },
  planning: { en: "Planning and management", ur: "پلاننگ اور انتظام" },
  venue: { en: "Venues and accommodation", ur: "ہال اور قیام" },
  food: { en: "Food and service", ur: "کھانا اور سروس" },
  decor: { en: "Decor and fabrication", ur: "ڈیکور اور فیبریکیشن" },
  technical: { en: "Technical infrastructure", ur: "ٹیکنیکل سامان" },
  styling: { en: "Styling and personal services", ur: "اسٹائلنگ اور ذاتی سروسز" },
  entertainment: { en: "Entertainment", ur: "فنکار اور تفریح" },
  transport: { en: "Transport", ur: "ٹرانسپورٹ" },
  safety: { en: "Safety and operations", ur: "سیفٹی اور انتظامی کام" },
  other: { en: "Other", ur: "کوئی اور کام" },
};

/** Chip values sent to the gateway (English), labeled per language below. */
export const AVAILABILITY = ["Full-time", "Freelance / Per booking", "Peak weekends only", "Selective dates"];
export const CHARGE_UNITS = ["Day", "Shift", "Event", "Hour", "Project", "Route"];
export const PREWORK_COSTS = ["Stock / materials", "Fuel / tolls", "Labour", "Equipment hire", "None", "Other"];
export const ADVANCE_TIMING = ["At booking", "14 days before", "7 days before", "Before dispatch / setup", "Other"];
export const TOP_PROBLEMS = [
  "Late payment", "Extra hours without pay", "Extra guests or quantity",
  "Cancellation after buying material", "Damaged or missing equipment",
  "Client changes after approval", "Venue or permit problem", "Other",
];

export function modeCrafts(mode: WorkMode): CraftOption[] {
  return CRAFTS.filter((c) => c.mode === mode);
}

const CRAFT_BY_ID = new Map(CRAFTS.map((c) => [c.id, c] as const));
export function craftById(id: string): CraftOption | undefined {
  return CRAFT_BY_ID.get(id);
}

/** Value → visible label closures (values stay English for the gateway). */
export const CITY_LABEL = (v: string): string => (LANG === "ur" ? CITY_UR[v] ?? v : v);
export const AVAIL_LABEL = (v: string): string => (LANG === "ur" ? AVAIL_UR[v] ?? v : v);
export const CHARGE_LABEL = (v: string): string => (LANG === "ur" ? CHARGE_UR[v] ?? v : v);
export const PREWORK_LABEL = (v: string): string => (LANG === "ur" ? PREWORK_UR[v] ?? v : v);
export const ADVANCE_LABEL = (v: string): string => (LANG === "ur" ? ADVANCE_UR[v] ?? v : v);
export const PROBLEM_LABEL = (v: string): string => (LANG === "ur" ? PROBLEM_UR[v] ?? v : v);

/* ---------- page copy — docs/02 §2–§11 verbatim where the pack fixes wording ---------- */

export const JT = copy({
  en: {
    seoTitle: "Join the production network — Photo Studio Network",
    seoDesc: "Tell us how you work. Media businesses, individual crew and allied trades each see only the terms and questions that fit their craft.",
    hero: {
      eyebrow: "Join the production network",
      headline: "Tell us how you work.",
      sentence: "Choose your kind of work. We will show only the terms and questions that fit.",
    },
    mode: {
      legend: "Your kind of work",
      back: "Back",
      next: "Continue",
      cards: {
        media_business: {
          label: "I run a media or production business",
          hint: "Studio, production house, post house, equipment rental or dispatch.",
        },
        individual_crew: {
          label: "I work as individual crew",
          hint: "Camera, editing, sound, lighting, drone, driving or technical work.",
        },
        allied_trade: {
          label: "I provide another event service",
          hint: "Planning, venue, food, decor, transport, entertainment or guest services.",
        },
      },
    },
    steps: [
      "Work mode",
      "Specific craft",
      "The promise",
      "Essentials",
      "Capacity and area",
      "Craft questions",
      "Money before work",
      "Referrals",
      "Review",
      "Open WhatsApp",
    ],
    craft: {
      legend: "Pick the closest craft",
      otherPlaceholder: "Write your trade",
      notSure: "I am not sure where my work fits",
    },
    promise: {
      heading: "What the network is worth to you",
      media_business: {
        studioFilm: {
          headline: "Put more of your calendar to work.",
          sentence: "Take protected signature bookings, or use Production-Only to fill dates without adding to your edit queue.",
          points: [
            "Full-Service 75% and Production-Only 60%, T-14 releases, amounts that follow performance.",
            "Backup crew, shared equipment and year-round protection.",
            "Direct crew settlement, client ownership and the Dignitas Events opportunity.",
          ],
        },
        post: {
          headline: "Keep the edit bench full without chasing balances.",
          sentence: "Tell us what you finish each month, what you edit, and how you want revisions and handoffs controlled.",
          points: [
            "Monthly volume matched to your software and workstation.",
            "Agreed review rounds and controlled file handoffs.",
            "Milestone release instead of season-end balances.",
          ],
        },
        equipment: {
          headline: "Put idle kit into verified hands.",
          sentence: "Register what you rent, where it is based, and what checks you need before dispatch and return.",
          points: [
            "Your advance, deposit and inspection rules recorded word for word.",
            "Damage and return checks agreed before dispatch.",
            "No published percentage — terms follow what you require.",
          ],
        },
        dispatch: {
          headline: "Price the route, waiting time and crew movement before the call.",
          sentence: "Tell us your vehicles, cities, outstation routes and the fuel or toll money needed before dispatch.",
          points: [
            "Route, waiting time and overnight stay priced up front.",
            "Fuel and toll needs recorded before departure.",
            "A named contact person on every movement.",
          ],
        },
      },
      individual_crew: {
        core: {
          headline: "Clear work. Clear handoff. Clear payment.",
          sentence: "Pick your craft and tell the desk what you need before you accept a date.",
        },
        groups: {
          shoot: "Agreed day rate, clear call time, defined handoff and prompt settlement.",
          post: "Defined deliverable, agreed review rounds and milestone release.",
          technical: "Clear kit responsibility, setup time, overtime and handoff.",
          driver: "Route, wait time, fuel, tolls, overnight stay and contact person agreed before departure.",
          dispatch: "Dispatch role, crew movement and settlement terms agreed before the day.",
          generic: "Tell the desk what you need before you accept a date.",
        } as Record<string, string>,
      },
      allied_trade: {
        banner: "Media bookings are live. Your trade network is being designed. Pre-register to help set the advance, overtime, damage and sign-off rules your work needs.",
      },
    },
    essentials: {
      heading: "Essentials",
      name: { label: "Your name or business name", placeholder: "e.g. Alveena Studio" },
      city: { label: "City you are based in" },
      whatsapp: { label: "WhatsApp number", hint: "The desk reaches you on this number." },
    },
    capacity: {
      heading: "Capacity and working area",
      area: { label: "Cities or routes you cover", placeholder: "e.g. Sialkot, Gujranwala, Lahore" },
      availability: { label: "How often are you free?" },
      years: { label: "Years doing this work", placeholder: "e.g. 6" },
      links: { label: "Work page or sample photos (optional)", placeholder: "Instagram, Drive or website link" },
      unit: { label: "Normal unit of charge" },
    },
    craftFields: {
      camera: {
        kit: { label: "Camera and support kit you bring", placeholder: "e.g. two bodies, 24-70, gimbal" },
        role: { label: "Your usual role", hint: "Lead, second, gimbal, drone or hybrid." },
        womenOnly: "Can you cover women-only programmes?",
        rawHandoff: "Have you handed over raw cards on set before?",
      },
      post: {
        workType: { label: "What do you edit or finish?" },
        software: { label: "Software you work in", placeholder: "e.g. Premiere, DaVinci, Photoshop" },
        workstation: { label: "Workstation and storage" },
        monthly: { label: "Approximate monthly capacity" },
        turnaround: { label: "Typical turnaround" },
        rounds: { label: "Preferred number of review rounds" },
        transfer: { label: "File-transfer capability", hint: "Drive, WeTransfer, hard disk." },
      },
      technical: {
        kit: { label: "Equipment you own versus equipment you operate" },
        setup: { label: "Setup and strike requirements" },
        overtime: { label: "Overtime rule you currently use" },
        power: { label: "Power or venue dependencies" },
      },
      driver: {
        vehicle: { label: "Vehicle type or dispatch role" },
        licence: { label: "Licence and verification status" },
        baseCity: { label: "Base city" },
        routes: { label: "Outstation routes" },
        overnight: "Available for overnight stays?",
        costs: { label: "Fuel, toll and waiting-time needs" },
      },
    },
    money: {
      heading: "Money before work",
      stuck: "In ten jobs, how many finish with money still stuck?",
      prework: "What must you pay for before you can start?",
      advance: "When do you need that advance?",
      advanceCustom: "Write your own timing",
      problem: "What problem costs you most?",
      problemLow: "What usually goes wrong?",
      problemCustom: "Describe the problem",
    },
    alliedQ: {
      team: { label: "Do you work alone or run a team?", placeholder: "e.g. alone, or a team of 4" },
      jobSize: { label: "What size job can you handle?", placeholder: "e.g. a 300-guest mehndi" },
      complete: { label: "How do you know your work is complete?", placeholder: "e.g. client signs off, hall cleared" },
      deskSettle: { label: "What would you want the desk to settle for you?", placeholder: "e.g. advance at booking" },
    },
    prompts: {
      dhol_performers: "What is your normal programme length, group size and rate? What happens most often: late start, extra time or late payment?",
      caterer: "How many guests or deghs can you handle in one day? What must be bought before the event?",
      degh_master: "How many guests or deghs can you handle in one day? What must be bought before the event?",
      decorator: "What is the largest setup you can build? How much material and labour must be paid before setup?",
      stage_fabricator: "What is the largest setup you can build? How much material and labour must be paid before setup?",
      generator_power: "What kVA machines do you have? How do you charge for diesel and extra run time?",
      event_planner: "What part do you manage: design, budget, vendors, guest movement or the full day? Where do clients or vendors usually leave you carrying the problem?",
    },
    notes: {
      label: "What advance, deposit, inspection or damage rules must the desk record for you?",
      placeholder: "e.g. 50% advance, deposit on dispatch, joint inspection on return",
    },
    referrals: {
      label: "Who should we meet? (optional)",
      placeholder: "Studios, crew or vendors you recommend",
      honesty: "We record the introduction now; any reward is confirmed by the desk when their approved work completes.",
    },
    review: {
      heading: "Review your answers",
      edit: "Edit",
      result: "Your brief is ready. WhatsApp will open with it filled in; press Send to reach the desk.",
      submitAccreditation: "Open WhatsApp with my brief",
      submitPreregistration: "Pre-register my trade",
      voiceNote: {
        line: "Form difficult? Send a 60-second voice note with your name, work and city.",
        button: "Open WhatsApp for a voice note",
      },
    },
    errors: {
      mode: "Choose your kind of work.",
      craft: "Pick the closest craft.",
      otherCraft: "Write your trade.",
      name: "Write your name or business name.",
      city: "Choose your city.",
      whatsapp: "Enter a valid WhatsApp number.",
      area: "Write the cities or routes you cover.",
    },
  },
  ur: {
    seoTitle: "پروڈکشن نیٹ ورک میں شامل ہوں — Photo Studio Network",
    seoDesc: "بتائیں آپ کس طرح کام کرتے ہیں۔ میڈیا کاروبار، کریو اور ایونٹ والے — سب کو اپنے کام کی بات ہی دکھائی جاتی ہے۔",
    hero: {
      eyebrow: "پروڈکشن نیٹ ورک میں شامل ہوں",
      headline: "بتائیں آپ کس طرح کام کرتے ہیں۔",
      sentence: "اپنا کام چنیں۔ ہم صرف وہی بات اور سوال دکھائیں گے جو آپ کے کام سے متعلق ہوں۔",
    },
    mode: {
      legend: "آپ کا کام",
      back: "واپس",
      next: "آگے بڑھیں",
      cards: {
        media_business: {
          label: "میرا میڈیا یا پروڈکشن کا کاروبار ہے",
          hint: "سٹوڈیو، پروڈکشن ہاؤس، ایڈیٹنگ ہاؤس، سامان کرایہ یا ڈسپیچ۔",
        },
        individual_crew: {
          label: "میں خود کام کرتا یا کرتی ہوں",
          hint: "کیمرہ، ایڈیٹنگ، ساؤنڈ، لائٹنگ، ڈرون، ڈرائیونگ یا ٹیکنیکل کام۔",
        },
        allied_trade: {
          label: "میں ایونٹ کا کوئی اور کام کرتا یا کرتی ہوں",
          hint: "پلاننگ، ہال، کھانا، ڈیکور، ٹرانسپورٹ، فنکار یا مہمانوں کی سروس۔",
        },
      },
    },
    steps: [
      "کام کی قسم",
      "کون سا کام",
      "نیٹ ورک کا وعدہ",
      "بنیادی تفصیل",
      "گنجائش اور علاقہ",
      "کام کے سوال",
      "کام سے پہلے پیسے",
      "تعارف",
      "ایک بار دیکھ لیں",
      "واٹس ایپ کھولیں",
    ],
    craft: {
      legend: "سب سے قریبی کام چنیں",
      otherPlaceholder: "اپنا کام یہاں لکھیں",
      notSure: "معلوم نہیں میرا کام کہاں آتا ہے",
    },
    promise: {
      heading: "اس نیٹ ورک سے آپ کو کیا ملے گا",
      media_business: {
        studioFilm: {
          headline: "اپنی زیادہ تاریخوں سے کمائیں۔",
          sentence: "خاص بکنگ فل سروس پر لیں، یا خالی تاریخ پروڈکشن اونلی پر لے کر ایڈیٹنگ کا بوجھ نہ بڑھائیں۔",
          points: [
            "فل سروس 75% اور پروڈکشن اونلی 60%، T-14 رہائی، ادائیگی کارکردگی کے ساتھ۔",
            "بیک اپ کریو، مشترکہ سامان اور سال بھر کا تحفظ۔",
            "کریو کی ادائیگی براہ راست، کلائنٹ کی ملکیت اور Dignitas Events کا موقع۔",
          ],
        },
        post: {
          headline: "ایڈیٹنگ کا کام مسلسل لیں، بقایا کے پیچھے نہ بھاگیں۔",
          sentence: "بتائیں مہینے میں کتنا کام مکمل کرتے ہیں، کون سا کام ایڈیٹ کرتے ہیں، اور ریویژن اور فائل ہینڈ اوور کیسے چاہتے ہیں۔",
          points: [
            "مہینے کا کام آپ کے سافٹ ویئر اور ورک اسٹیشن کے مطابق۔",
            "ریویژن راؤنڈ اور فائل ہینڈ اوور پہلے طے۔",
            "سیزن کے آخر کا بقایا نہیں — مرحلہ وار رہائی۔",
          ],
        },
        equipment: {
          headline: "خالی پڑا سامان چیک شدہ لوگوں کو دیں۔",
          sentence: "بتائیں کیا سامان کرائے پر دیتے ہیں، کہاں رکھا ہے، اور دیتے اور واپس لیتے وقت کیا چیک ضروری ہے۔",
          points: [
            "آپ کا ایڈوانس، سیکیورٹی اور چیک کے قاعدے لفظی درج۔",
            "نقصان اور واپسی کا چیک روانگی سے پہلے طے۔",
            "کوئی فیصد شائع نہیں — شرائط آپ کی بتائی ہوئی۔",
          ],
        },
        dispatch: {
          headline: "روٹ، انتظار اور ٹیم کی گاڑی کا حساب پہلے طے کریں۔",
          sentence: "گاڑیاں، شہر، آؤٹ سٹیشن روٹ، اور روانگی سے پہلے پٹرول یا ٹول کا خرچہ بتائیں۔",
          points: [
            "روٹ، انتظار اور رات قیام پہلے سے طے۔",
            "پٹرول اور ٹول روانگی سے پہلے درج۔",
            "ہر ٹیم کے ساتھ ایک ذمہ دار رابطہ۔",
          ],
        },
      },
      individual_crew: {
        core: {
          headline: "کام، ہینڈ اوور اور پیسے پہلے صاف۔",
          sentence: "اپنا کام چنیں اور بتائیں تاریخ لینے سے پہلے آپ کو کیا طے چاہیے۔",
        },
        groups: {
          shoot: "طے شدہ ڈے ریٹ، صاف کال ٹائم، مکمل ہینڈ اوور اور بکنے کی ادائیگی۔",
          post: "طے شدہ کام، ریویژن راؤنڈ اور مرحلہ وار رہائی۔",
          technical: "سامان کی ذمہ داری، سیٹ اپ کا وقت، اوور ٹائم اور ہینڈ اوور صاف۔",
          driver: "روٹ، انتظار، پٹرول، ٹول، رات قیام اور رابطہ والا روانگی سے پہلے طے۔",
          dispatch: "ڈسپیچ کا کام، ٹیم کی گاڑی اور ادائیگی کی شرط پہلے طے۔",
          generic: "تاریخ لینے سے پہلے ڈیسک کو بتا دیں آپ کو کیا چاہیے۔",
        } as Record<string, string>,
      },
      allied_trade: {
        banner: "میڈیا کی بکنگ چل رہی ہے۔ آپ کے کام کا نیٹ ورک ابھی بنایا جا رہا ہے۔ پہلے رجسٹر کریں اور بتائیں ایڈوانس، اضافی وقت، نقصان اور کام مکمل ہونے کی شرط کیسے ہونی چاہیے۔",
      },
    },
    essentials: {
      heading: "بنیادی تفصیل",
      name: { label: "آپ کا نام یا کاروبار کا نام", placeholder: "مثلاً علویٰ اسٹوڈیو" },
      city: { label: "آپ کس شہر میں ہیں؟" },
      whatsapp: { label: "واٹس ایپ نمبر", hint: "ڈیسک اسی نمبر پر رابطہ کرے گی۔" },
    },
    capacity: {
      heading: "گنجائش اور علاقہ",
      area: { label: "کن شہروں یا روٹس تک کام کرتے ہیں؟", placeholder: "مثلاً سیالکوٹ، گوجرانوالہ، لاہور" },
      availability: { label: "کتنی کثرت سے دستیاب رہتے ہیں؟" },
      years: { label: "یہ کام کتنے سال سے کرتے ہیں؟", placeholder: "مثلاً 6" },
      links: { label: "کام کا لنک یا نمونے (اختیاری)", placeholder: "انسٹاگرام، ڈرائیو یا ویب سائٹ کا لنک" },
      unit: { label: "عام طور پر کس حساب پر چارج کرتے ہیں؟" },
    },
    craftFields: {
      camera: {
        kit: { label: "آپ کا کیمرہ اور سامان", placeholder: "مثلاً دو باڈی، 24-70، گمبل" },
        role: { label: "آپ کا عام کردار", hint: "لیڈ، سیکنڈ، گمبل، ڈرون یا دونوں۔" },
        womenOnly: "خواتین کے الگ پروگرام کا کام کر سکتے ہیں؟",
        rawHandoff: "کیا شیو پر را کارڈ کا ہینڈ اوور کر چکے ہیں؟",
      },
      post: {
        workType: { label: "آپ کیا کام ایڈیٹ یا فنش کرتے ہیں؟" },
        software: { label: "کس سافٹ ویئر پر کام کرتے ہیں؟", placeholder: "مثلاً پریمیئر، ڈی ونچی، فوٹوشاپ" },
        workstation: { label: "ورک اسٹیشن اور اسٹوریج" },
        monthly: { label: "مہینے میں تقریباً کتنا کام؟" },
        turnaround: { label: "عام طور پر کام کتنے دن میں دیتے ہیں؟" },
        rounds: { label: "ریویژن کے کتنے راؤنڈ ٹھیک لگتے ہیں؟" },
        transfer: { label: "فائل بھیجنے کی سہولت", hint: "ڈرائیو، وی ٹرانسفر، ہارڈ ڈسک۔" },
      },
      technical: {
        kit: { label: "سامان میں سے کتنا آپ کا اپنا اور کتنا دوسرے کا؟" },
        setup: { label: "سیٹ اپ اور لپیٹے کی کیا ضرورت ہے؟" },
        overtime: { label: "اوور ٹائم کا موجودہ حساب؟" },
        power: { label: "بجلی یا ہال کے لحاظ سے کیا ضرورت ہے؟" },
      },
      driver: {
        vehicle: { label: "گاڑی یا ڈسپیچ کا کردار" },
        licence: { label: "لائسنس اور تصدیق کی حالت" },
        baseCity: { label: "اپنا شہر" },
        routes: { label: "آؤٹ سٹیشن روٹس" },
        overnight: "رات قیام کا کام کر سکتے ہیں؟",
        costs: { label: "پٹرول، ٹول اور انتظار کا خرچ" },
      },
    },
    money: {
      heading: "کام سے پہلے پیسے",
      stuck: "دس کاموں میں کتنے کاموں کے پیسے آخر میں پھنس جاتے ہیں؟",
      prework: "کام شروع کرنے سے پہلے آپ کو کن چیزوں کے پیسے دینے پڑتے ہیں؟",
      advance: "یہ ایڈوانس کب چاہیے؟",
      advanceCustom: "اپنا وقت لکھیں",
      problem: "سب سے بڑا نقصان کس بات کا ہوتا ہے؟",
      problemLow: "زیادہ تر مسئلہ کہاں بنتا ہے؟",
      problemCustom: "مسئلہ لکھیں",
    },
    alliedQ: {
      team: { label: "اکیلے کام کرتے ہیں یا ٹیم ہے؟", placeholder: "مثلاً اکیلا، یا 4 بندوں کی ٹیم" },
      jobSize: { label: "کتنے بڑے کام تک جا سکتے ہیں؟", placeholder: "مثلاً 300 مہمانوں کی مہندی" },
      complete: { label: "کام مکمل ہونے کی نشانی کیا ہوتی ہے؟", placeholder: "مثلاً کلائنٹ سائن، ہال خالی" },
      deskSettle: { label: "ڈیسک سے کون سی بات طے کروانی چاہیے؟", placeholder: "مثلاً بکنگ پر ایڈوانس" },
    },
    prompts: {
      dhol_performers: "آپ کا پروگرام کتنی دیر کا ہوتا ہے، کتنے لوگ ہوتے ہیں اور عام ریٹ کیا ہے؟ زیادہ مسئلہ کس بات کا بنتا ہے: دیر سے شروع ہونا، ٹائم بڑھنا یا پیسے لیٹ ملنا؟",
      caterer: "ایک دن میں کتنے مہمانوں یا کتنی دیگوں کا کام کر سکتے ہیں؟ تقریب سے پہلے کون سا سامان خریدنا پڑتا ہے؟",
      degh_master: "ایک دن میں کتنے مہمانوں یا کتنی دیگوں کا کام کر سکتے ہیں؟ تقریب سے پہلے کون سا سامان خریدنا پڑتا ہے؟",
      decorator: "سب سے بڑا سیٹ اپ کتنا لگا سکتے ہیں؟ سیٹ اپ سے پہلے سامان اور مزدوری کا کتنا خرچہ دینا پڑتا ہے؟",
      stage_fabricator: "سب سے بڑا سیٹ اپ کتنا لگا سکتے ہیں؟ سیٹ اپ سے پہلے سامان اور مزدوری کا کتنا خرچہ دینا پڑتا ہے؟",
      generator_power: "آپ کے پاس کتنے kVA کے جنریٹر ہیں؟ ڈیزل اور اضافی گھنٹوں کا حساب کیسے کرتے ہیں؟",
      event_planner: "آپ کس حصے کا کام سنبھالتے ہیں: ڈیزائن، بجٹ، وینڈرز، مہمانوں کی آمدورفت یا پورا دن؟ زیادہ تر مسئلہ آپ کے سر کہاں آتا ہے؟",
    },
    notes: {
      label: "ایڈوانس، سیکیورٹی، چیک یا نقصان کے کیا قاعدے ڈیسک درج کرے؟",
      placeholder: "مثلاً 50% ایڈوانس، روانگی پر سیکیورٹی، واپسی پر مل کر چیک",
    },
    referrals: {
      label: "اور کس سے ملیں؟ (اختیاری)",
      placeholder: "کوئی سٹوڈیو، کریو یا وینڈر جو اچھا کام کرتا ہے",
      honesty: "تعارف ابھی ریکارڈ ہوگا؛ ان کا منظور شدہ کام مکمل ہونے پر کریڈٹ ڈیسک کنفرم کرے گا۔",
    },
    review: {
      heading: "ایک بار دیکھ لیں",
      edit: "بدلیں",
      result: "آپ کا میسج تیار ہے۔ واٹس ایپ میں میسج بھرا ہوا کھلے گا؛ ڈیسک تک پہنچانے کے لیے Send دبائیں۔",
      submitAccreditation: "واٹس ایپ پر میرا بریف کھولیں",
      submitPreregistration: "اپنا کام پہلے رجسٹر کریں",
      voiceNote: {
        line: "فارم مشکل لگ رہا ہے؟ 60 سیکنڈ کا وائس نوٹ بھیج دیں: اپنا نام، کام اور شہر بتائیں۔",
        button: "واٹس ایپ پر وائس نوٹ کے لیے کھولیں",
      },
    },
    errors: {
      mode: "پہلے اپنا کام چنیں۔",
      craft: "سب سے قریبی کام چنیں۔",
      otherCraft: "اپنا کام لکھیں۔",
      name: "نام یا کاروبار کا نام لکھیں۔",
      city: "اپنا شہر چنیں۔",
      whatsapp: "درست واٹس ایپ نمبر لکھیں۔",
      area: "شہر یا روٹ لکھیں۔",
    },
  },
});