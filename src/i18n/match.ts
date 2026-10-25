import { copy } from "@/i18n";
import type { NetworkSafeOccasion } from "@/lib/matcherSchema";
import type { DecisionMakerId, EiTriggerId, TriggerPanel } from "@/lib/eiTriggers";
import { TONE_PROFILES, TRIGGER_PANELS } from "@/lib/eiTriggers";
import { NETWORK_SAFE_OCCASIONS, OCCASION_SKELETONS } from "@/lib/matcherSchema";

/** Booking brief (/match) copy. The WhatsApp brief itself stays English for the desk. */
const occEn = Object.fromEntries(NETWORK_SAFE_OCCASIONS.map((o) => [o.code, o.label])) as Record<NetworkSafeOccasion, string>;
const toneEn = Object.fromEntries(TONE_PROFILES.map((p) => [p.id, { label: p.label, line: p.stage2Line }])) as Record<DecisionMakerId, { label: string; line: string }>;

export const MT = copy({
  en: {
    seoTitle: "The Production Desk Brief | Photo Studio Network",
    seoDesc:
      "Plan your wedding or family celebration with the Photo Studio Network. Tell the desk your dates, city, and privacy preferences. Verified matches in 2 hours.",
    seoKeywords:
      "wedding photography matcher Pakistan, book wedding photographer Lahore, ladies only photographer booking, Sialkot wedding filmmakers, wedding payment protection photography Islamabad",
    crumb: "The Production Desk Brief",
    eyebrow: "The Production Desk Brief",
    h1: "Tell the desk about your celebration.",
    intro: (h: number) =>
      `Share your dates, city, and the shape of your events. A senior desk coordinator reviews every request and matches accredited studios within ${h} hours — with zero booking fee to brief.`,
    directPre: "Direct Studio Request: ",
    directPost: ". The desk will verify calendar availability and gear requirements first.",
    step1: "1 · The Essentials — Occasion, City & Dates",
    step2: "2 · Family Context & Preferences — Opens as Needed",
    sla: (h: number) => `within ${h} hours during business hours`,
    readyEyebrow: "Production Brief Ready",
    readyH2: "Your brief is ready for the senior desk.",
    readyBody: (wa: string, sla: string) =>
      `WhatsApp will open with your brief already filled in — press Send there and it reaches the human desk (${wa}). A senior coordinator reviews crew availability, calibrates gear requirements, and replies ${sla}.`,
    summary: "Structured Brief Summary (Compiled for WhatsApp)",
    depositNote: "Your deposit is held by the network — released only as the work is delivered and you accept it.",
    slaTitle: "Response SLA",
    slaBody: (sla: string, open: string, close: string, deputy: string) =>
      `Guaranteed reply ${sla} (${open}–${close}). Active deputy continuity 7 days a week — deputy coordinator ${deputy}.`,
    billingTitle: "Billing Structure",
    billingBody: (fee: string) =>
      `Simple billing — ${fee} at booking to lock the date (held in desk custody), top up to 70% of the exact quote by T-14, final 30% due before first call time on the first shooting day. Zero surprise invoices.`,
    pricingTitle: "Pricing Transparency",
    pricingFrom: (n: string) => `From PKR ${n} against published city day-rate floors. `,
    pricingBody: "No artificial markups; full equipment underwrite included.",
    securityTitle: "Production Security",
    securityBody:
      "Raw media ingested into the network vault within 48 hours of wrap. Balance held under the Secured Milestone Protocol until finished films are delivered.",
    send: "Send Brief to the Desk on WhatsApp",
    sentTitle: "Opened in WhatsApp",
    sentBody: (sla: string) =>
      `Your brief is loaded in WhatsApp — press Send there and it reaches the desk. A senior coordinator replies ${sla}.`,
    edit: "Edit Brief Details",
    pledgeTitle: "Security Guarantee",
    pledge:
      " — Photo Studio Network Client Pledge: Submitting a brief incurs zero financial obligation. No payment is collected until you review a matched studio portfolio and confirm your date reservation.",
    s1Title: "Event Essentials",
    s1Sub: "Occasion, city, and dates. This is all we need to check collective availability.",
    occasionQ: "What is the occasion?",
    occasionPh: "Select your occasion…",
    otherQ: "Tell us the nature of your gathering",
    otherPh: "e.g., Son's Aqeeqah, Golden Anniversary dinner, or private reception",
    cityQ: "Which city hosts the main celebration?",
    cityPh: "Select your city…",
    cityHint:
      "Planning across multiple cities or an unlisted region? Select your primary hub — our regional production desks coordinate cross-city transport and gear logistics.",
    daysQ: "Schedule & Portions of the Event",
    daysHint:
      "Add each day of your celebration. Approximate dates are completely fine. For each day, you can specify key portions (e.g., ladies’ mehndi, couple portraits, stage entrance) and mark segments that require female camera operators for privacy.",
    addDay: "Add Another Event Day",
    continue: "Continue to Production Brief",
    continueHint:
      "If your brief needs no specialized privacy or tone adjustments, your WhatsApp dispatch compiles immediately — a short brief is a valid brief.",
    s2Title: "Family Context & Production Standards",
    s2Sub:
      "This section opened to help us configure your crew, privacy protections, and communication preferences. Answer what feels relevant; skip the rest.",
    dmQ: "Who is this decision sitting with?",
    dmPh: "Choose, or leave blank…",
    portionsReminder:
      "Name the key portions of each day directly on the day rows above — and flag any segment that requires female camera operators for privacy.",
    notesQ: "Specific stylistic or logistical notes (Optional)",
    notesPh:
      "e.g., Grand entrance with special lighting, intimate home ceremony, preference for candid documentary moments over posed portraits…",
    adjQ: "Any neighboring family celebrations around this date? (Optional)",
    adjPh: "e.g., Cousin's Walima the night before in the same hall, or sister's Mayun two days prior.",
    back: "Return to Essentials",
    compile: "Compile My Production Brief",
    trust1: "Verified suppliers only.",
    trust2: "Deposit held until you accept the work.",
    trust3: (sla: string) => `First reply ${sla}.`,
    // Day rows
    dayDate: "Date (approximate is fine)",
    dayName: "Day name (optional)",
    dayNamePh: "e.g., Mehndi Night, Baraat, or Walima Reception",
    removeDay: "Remove Day",
    portions: "Key Portions & Timeline Segments",
    portionsEg: "e.g., Bridal prep, stage arrivals, rukhsati, dinner & family portraits.",
    noPortions: "No portions yet — add one below.",
    segment: "Segment name",
    segmentPh: "Segment name (e.g., Ladies' Dholki & Dances)",
    ladiesOnly: "Ladies-Only / Privacy (Female Camera Operators Required)",
    removePortion: "Remove portion",
    addSegment: "Add Another Segment to This Day",
    occasions: occEn,
    skeletons: OCCASION_SKELETONS as Record<NetworkSafeOccasion, readonly string[]>,
    tones: toneEn,
    panels: TRIGGER_PANELS as Record<EiTriggerId, TriggerPanel>,
    errors: {} as Record<string, string>,
  },
  ur: {
    seoTitle: "اپنی تقریب بتائیں | Photo Studio Network",
    seoDesc:
      "اپنی شادی یا فیملی تقریب کی تاریخیں، شہر اور پرائیویسی کی ضرورت ڈیسک کو بتائیں۔ دو گھنٹے میں منظور شدہ سٹوڈیوز کے نام۔",
    seoKeywords:
      "شادی فوٹوگرافر بک کریں، ویڈنگ فوٹوگرافر لاہور، لیڈیز فوٹوگرافر بکنگ، سیالکوٹ ویڈنگ ویڈیو، اسلام آباد شادی فوٹوگرافی",
    crumb: "اپنی تقریب بتائیں",
    eyebrow: "بکنگ کی تفصیل",
    h1: "ڈیسک کو اپنی تقریب کے بارے میں بتائیں۔",
    intro: (h: number) =>
      `اپنی تاریخیں، شہر اور تقریبات کی تفصیل بتائیں۔ ڈیسک کا سینئر کوآرڈینیٹر ہر درخواست خود دیکھتا ہے اور ${h} گھنٹے میں منظور شدہ سٹوڈیو تجویز کرتا ہے۔ تفصیل بھیجنے کا کوئی چارج نہیں۔`,
    directPre: "آپ نے یہ سٹوڈیو مانگا ہے: ",
    directPost: "۔ ڈیسک پہلے ان کی تاریخ اور سامان چیک کرے گا۔",
    step1: "1 · بنیادی باتیں: تقریب، شہر اور تاریخیں",
    step2: "2 · فیملی کی تفصیل: ضرورت ہو تو کھلتا ہے",
    sla: (h: number) => `دفتری اوقات میں ${h} گھنٹے کے اندر`,
    readyEyebrow: "تفصیل تیار ہے",
    readyH2: "آپ کی تفصیل ڈیسک کو بھیجنے کے لیے تیار ہے۔",
    readyBody: (wa: string, sla: string) =>
      `واٹس ایپ آپ کی تفصیل بھری ہوئی کھلے گی — وہاں بھیجیں دبا دیں، یہ سیدھا ڈیسک کے انسان تک پہنچے گی (${wa})۔ یہاں انسان جواب دیتے ہیں، کوئی بوٹ نہیں۔ سینئر کوآرڈینیٹر ${sla} جواب دے گا۔`,
    summary: "واٹس ایپ پر جانے والی تفصیل",
    depositNote: "آپ کا ایڈوانس نیٹ ورک کے پاس رہتا ہے، اور اسی حساب سے آگے جاتا ہے جیسے کام ڈیلیور ہو اور آپ اسے قبول کریں۔",
    slaTitle: "جواب کب ملے گا",
    slaBody: (sla: string, open: string, close: string, deputy: string) =>
      `جواب ${sla} ملے گا (${open} سے ${close} تک)۔ ہفتے کے ساتوں دن ایک نائب کوآرڈینیٹر موجود رہتا ہے: ${deputy}۔`,
    billingTitle: "پیمنٹ کیسے ہوگی",
    billingBody: (fee: string) =>
      `سیدھا حساب: تاریخ پکی کرنے کے لیے \u2066${fee}\u2069، تقریب سے 14 دن پہلے کل \u206670%\u2069 تک، اور باقی رقم شوٹ کے پہلے دن۔`,
    pricingTitle: "ریٹ صاف صاف",
    pricingFrom: (n: string) => `شہر کے طے شدہ کم از کم ریٹ کے مطابق Rs ${n} سے شروع۔ `,
    pricingBody: "کوئی بناوٹی اضافہ نہیں، اور سامان کی ذمہ داری شامل ہے۔",
    securityTitle: "آپ کی فائلوں کی حفاظت",
    securityBody:
      "شوٹ ختم ہونے کے 24 سے 48 گھنٹے میں را فائلیں نیٹ ورک کے پاس محفوظ ہو جاتی ہیں۔ باقی رقم Secured Milestone Protocol کے تحت تب تک رکی رہتی ہے جب تک فائنل ویڈیو ڈیلیور نہ ہو۔",
    send: "واٹس ایپ پر ڈیسک کو بھیجیں",
    sentTitle: "واٹس ایپ میں کھل گئی",
    sentBody: (sla: string) =>
      `تفصیل واٹس ایپ میں تیار ہے — وہاں بھیجیں دبا دیں، یہ سیدھا ڈیسک کے پاس پہنچ جائے گی۔ سینئر کوآرڈینیٹر ${sla} جواب دے گا۔`,
    edit: "تفصیل میں تبدیلی کریں",
    pledgeTitle: "ہمارا وعدہ",
    pledge:
      "۔ تفصیل بھیجنے سے آپ پر کوئی پیسہ واجب نہیں ہوتا۔ جب تک آپ تجویز کیے گئے سٹوڈیو کا کام دیکھ کر اپنی تاریخ پکی نہ کریں، کوئی پیمنٹ نہیں لی جاتی۔",
    s1Title: "بنیادی باتیں",
    s1Sub: "تقریب، شہر اور تاریخیں۔ کون فارغ ہے، یہ دیکھنے کے لیے بس اتنا کافی ہے۔",
    occasionQ: "کون سی تقریب ہے؟",
    occasionPh: "تقریب چنیں…",
    otherQ: "اپنی تقریب کے بارے میں بتائیں",
    otherPh: "مثلاً بیٹے کا عقیقہ، شادی کی سالگرہ کا ڈنر، یا گھر کی کوئی تقریب",
    cityQ: "مین تقریب کس شہر میں ہے؟",
    cityPh: "شہر چنیں…",
    cityHint:
      "ایک سے زیادہ شہروں میں تقریبات ہیں یا آپ کا شہر لسٹ میں نہیں؟ مین شہر چن لیں، دوسرے شہروں کا سفر اور سامان ہمارا ڈیسک سنبھال لے گا۔",
    daysQ: "تقریب کے دن اور حصے",
    daysHint:
      "تقریب کا ہر دن الگ لکھیں۔ اندازاً تاریخ بھی ٹھیک ہے۔ ہر دن کے اہم حصے لکھ سکتے ہیں (مثلاً لیڈیز مہندی، دولہا دلہن کی تصویریں، سٹیج پر آمد) اور بتا سکتے ہیں کہ کس حصے میں صرف خواتین کیمرہ چلائیں گی۔",
    addDay: "ایک اور دن شامل کریں",
    continue: "آگے بڑھیں",
    continueHint:
      "اگر پرائیویسی یا کسی خاص بات کی ضرورت نہیں تو آپ کی تفصیل فوراً تیار ہو جائے گی۔ مختصر تفصیل بھی کافی ہے۔",
    s2Title: "فیملی کی تفصیل",
    s2Sub:
      "یہ حصہ اس لیے کھلا ہے تاکہ ہم ٹیم، پرائیویسی اور بات چیت کا انداز آپ کے حساب سے رکھ سکیں۔ جو ضروری لگے وہ بتائیں، باقی چھوڑ دیں۔",
    dmQ: "آخری فیصلہ کس کا ہے؟",
    dmPh: "چنیں، یا خالی چھوڑ دیں…",
    portionsReminder:
      "ہر دن کے اہم حصے اوپر والے دنوں میں لکھیں، اور جس حصے میں صرف خواتین کی ٹیم چاہیے اس پر نشان لگا دیں۔",
    notesQ: "انداز یا انتظام کے بارے میں کوئی خاص بات (اختیاری)",
    notesPh: "مثلاً خاص لائٹنگ کے ساتھ انٹری، گھر کی سادہ تقریب، پوز کی بجائے قدرتی تصویریں…",
    adjQ: "کیا اسی تاریخ کے آس پاس فیملی کی کوئی اور تقریب ہے؟ (اختیاری)",
    adjPh: "مثلاً ایک رات پہلے اسی ہال میں کزن کا ولیمہ، یا دو دن پہلے بہن کا مایوں۔",
    back: "واپس بنیادی باتوں پر",
    compile: "میری تفصیل تیار کریں",
    trust1: "صرف منظور شدہ سٹوڈیو۔",
    trust2: "کام قبول کرنے تک ایڈوانس ہمارے پاس۔",
    trust3: (sla: string) => `پہلا جواب ${sla}۔`,
    dayDate: "تاریخ (اندازاً بھی ٹھیک ہے)",
    dayName: "دن کا نام (اختیاری)",
    dayNamePh: "مثلاً مہندی کی رات، بارات، یا ولیمہ",
    removeDay: "یہ دن ہٹائیں",
    portions: "اس دن کے اہم حصے",
    portionsEg: "مثلاً دلہن کی تیاری، سٹیج پر آمد، رخصتی، کھانا اور فیملی تصویریں۔",
    noPortions: "ابھی کوئی حصہ نہیں، نیچے سے شامل کریں۔",
    segment: "حصے کا نام",
    segmentPh: "حصے کا نام (مثلاً لیڈیز ڈھولکی اور ڈانس)",
    ladiesOnly: "صرف خواتین / پرائیویسی (کیمرہ خواتین چلائیں گی)",
    removePortion: "یہ حصہ ہٹائیں",
    addSegment: "اس دن میں ایک اور حصہ شامل کریں",
    occasions: {
      WEDDING_ARC: "شادی: سارے فنکشن (مہندی، بارات، ولیمہ)",
      PORTRAITS_HERITAGE: "فیملی اور دولہا دلہن کا فوٹو شوٹ",
      CULTURAL_EVENT: "فیملی تقریب (ڈھولکی، قوالی، میلاد)",
      DESTINATION_ADVENTURE: "دوسرے شہر میں شادی یا کئی شہروں کا ٹور",
      CORPORATE: "کمرشل، ادارے یا برانڈ کا کام",
      OTHER: "کچھ اور",
    },
    skeletons: {
      WEDDING_ARC: ["مہندی", "بارات", "ولیمہ"],
      PORTRAITS_HERITAGE: ["فوٹو شوٹ"],
      CULTURAL_EVENT: ["تقریب کا دن"],
      DESTINATION_ADVENTURE: ["پہلا دن"],
      CORPORATE: ["تقریب کا دن"],
      OTHER: ["پہلا دن"],
    },
    tones: {
      mother: { label: "امی", line: "فیملی کی عزت اور پردے کا خیال سب سے پہلے۔ ڈیسک یقینی بناتا ہے کہ کیمرہ ٹیم سٹیج پر تمیز سے رہے، پرائیویسی کا خیال رکھے، اور سٹیج پر آنے جانے کا وقت فیملی کے ساتھ طے کرے۔" },
      father: { label: "ابو", line: "پیسوں کا حساب بالکل صاف۔ کوئی بھی ایڈوانس دینے سے پہلے ڈیسک پیمنٹ کے مرحلے، طے شدہ ریٹ اور سادہ زبان میں معاہدہ دیتا ہے۔" },
      grandmother: { label: "دادی", line: "خاندانی رسموں کا پورا خیال۔ ڈیسک ٹیم کو اہم رسمیں، تینوں نسلوں کی فیملی تصویریں اور روایتی رفتار پہلے سے سمجھا دیتا ہے۔" },
      couple: { label: "ہم دونوں مل کر فیصلہ کر رہے ہیں", line: "کہانی اور فلمی انداز۔ ڈیسک ایسے فوٹوگرافر اور فلم میکر چنتا ہے جو قدرتی لمحے اور اصل جذبات پکڑتے ہیں۔" },
      council: { label: "فیملی کے کئی لوگ مل کر", line: "کئی میزبان، کوئی الجھن نہیں۔ اگر مہندی لڑکی والے کریں اور ولیمہ لڑکے والے، تو بل اور ٹیم دونوں الگ الگ رکھے جاتے ہیں۔" },
      discussing: { label: "ابھی فیملی میں بات چل رہی ہے", line: "آرام سے فیصلہ کریں، کوئی جلدی نہیں۔ ڈیسک ابتدائی دستیابی اور اندازاً ریٹ بتا دیتا ہے تاکہ فیملی سکون سے مشورہ کر سکے۔" },
    },
    panels: {
      vendor_trauma_callback: {
        eyebrow: "آپ کی حفاظت",
        title: "فوٹوگرافر غائب ہو جائے، دیر کرے یا فائلیں گم ہوں؟ ایسا نہیں ہوگا",
        body:
          "اگر پہلے کسی فوٹوگرافر نے آپ کی فیملی کو دھوکا دیا ہے تو یہاں وہ خطرہ نہیں۔ آپ کی تاریخ لیڈ فوٹوگرافر کے کیلنڈر پر پکی ہوتی ہے، ایڈوانس Secured Milestone Protocol کے تحت نیٹ ورک کے پاس رہتا ہے، اور شوٹ کے 24 سے 48 گھنٹے میں را فائلیں ہمارے پاس محفوظ ہو جاتی ہیں۔ پیسے تب آگے جاتے ہیں جب فائنل ویڈیو اور البم آپ کے ہاتھ میں ہوں۔",
      },
      women_only_reassurance: {
        eyebrow: "پرائیویسی",
        title: "خواتین فوٹوگرافر، اور سوشل میڈیا پر کچھ نہیں",
        body:
          "جب آپ کسی تقریب کو صرف خواتین کے لیے رکھتے ہیں تو منظور شدہ خواتین کیمرہ آپریٹر ہی کام کرتی ہیں، تاکہ دلہن، کزنز اور مہمان آرام سے انجوائے کر سکیں۔ لائٹس مہمانوں کے آنے سے پہلے لگ جاتی ہیں، اور رسموں کے لیے کسی مرد کے سٹیج پر آنے سے پہلے ٹیم بتا دیتی ہے۔ آپ کی لکھی ہوئی اجازت کے بغیر کوئی ویڈیو انسٹاگرام، ٹک ٹاک یا سٹوڈیو کی سکرین پر نہیں لگتی۔",
      },
      decision_maker_tone: {
        eyebrow: "فیصلہ کون کرے گا",
        title: "آخری فیصلہ کس کا ہے؟",
        body: "بتائیں کہ فیصلہ کون کر رہا ہے، ڈیسک انہی کی پسند کے حساب سے بات کرے گا۔ اختیاری ہے۔",
      },
      imminent_date_urgency: {
        eyebrow: "جلدی کی تاریخ",
        title: "تاریخ قریب ہے؟ ہماری ٹیم تیار ہے",
        body:
          "شادیوں کا سیزن ہو یا وقت کم ہو، مسئلہ نہیں۔ اگر کسی سٹوڈیو کے مالک کی تاریخ بک ہو، تب بھی نیٹ ورک کی ٹیم اور مشترکہ سامان سے لیڈ فوٹوگرافر، دوسرا کیمرہ اور ویڈیو سیٹ اپ فوراً اکٹھا ہو جاتا ہے۔ آپ کی تفصیل پہلے دیکھی جائے گی اور پہلا جواب دفتری اوقات میں دو گھنٹے کے اندر ملے گا۔",
      },
    },
    errors: {
      "Please choose what the occasion is": "تقریب چنیں",
      "Please name this timeline segment (e.g., Stage Arrivals or Mehndi Dances).": "اس حصے کا نام لکھیں (مثلاً سٹیج پر آمد یا مہندی کا ڈانس)۔",
      "Please enter a valid event date (approximate dates are accepted).": "تاریخ لکھیں (اندازاً تاریخ بھی ٹھیک ہے)۔",
      "Please select the primary city for your event.": "تقریب کا مین شہر چنیں۔",
      "Please add at least one celebration date to continue.": "آگے بڑھنے کے لیے کم از کم ایک تاریخ شامل کریں۔",
      "Please provide a brief description of your bespoke gathering.": "اپنی تقریب کے بارے میں مختصر بتائیں۔",
    } as Record<string, string>,
  },
});

/** Validation messages come from the shared schema in English; show Urdu where written. */
export const errText = (m?: string) => (m ? MT.errors[m] ?? m : m);
