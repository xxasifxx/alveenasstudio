/**
 * Illustrative social presences for the studio profiles.
 *
 * Studios in this market do not all live on the same platform. Some run an
 * Instagram-first shopfront, some work almost entirely through a Facebook page
 * their families already use, some grew on TikTok, a few publish long films on
 * YouTube, and a handful keep a catalogue on WhatsApp Business and nothing else.
 * The profile renders whichever shape a studio has, so a joining studio can see
 * how its own presence would appear.
 *
 * Every handle and figure here is illustrative, not a live account.
 */

export type SocialPlatform =
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'whatsapp';

export interface SocialAccount {
  platform: SocialPlatform;
  /** Handle or page name, without the @. */
  handle: string;
  url: string;
  /** Audience size as printed, e.g. "48.2k". */
  audience?: string;
  /** What they actually post there. */
  posts: string;
  /** Marked as the account they answer fastest on. */
  primary?: boolean;
}

export interface SocialPresence {
  /** One line describing how this studio uses social. */
  summary: string;
  accounts: SocialAccount[];
}

export const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  whatsapp: 'WhatsApp Business',
};

const ig = (h: string, audience: string, posts: string, primary = false): SocialAccount => ({
  platform: 'instagram',
  handle: h,
  url: `https://www.instagram.com/${h}/`,
  audience,
  posts,
  primary,
});

const fb = (h: string, audience: string, posts: string, primary = false): SocialAccount => ({
  platform: 'facebook',
  handle: h,
  url: `https://www.facebook.com/${h}`,
  audience,
  posts,
  primary,
});

const tt = (h: string, audience: string, posts: string, primary = false): SocialAccount => ({
  platform: 'tiktok',
  handle: h,
  url: `https://www.tiktok.com/@${h}`,
  audience,
  posts,
  primary,
});

const yt = (h: string, audience: string, posts: string, primary = false): SocialAccount => ({
  platform: 'youtube',
  handle: h,
  url: `https://www.youtube.com/@${h}`,
  audience,
  posts,
  primary,
});

const wa = (label: string, posts: string, primary = false): SocialAccount => ({
  platform: 'whatsapp',
  handle: label,
  url: 'https://wa.me/',
  posts,
  primary,
});

const PRESENCES: Record<string, SocialPresence> = {
  alveena: {
    summary: 'Instagram-first, with a Facebook page kept for family enquiries.',
    accounts: [
      ig('alveena.asif.studio', '62.4k', 'Bridal portraits and ladies-floor work, three posts a week', true),
      fb('AlveenaAsifStudio', '31.8k', 'Full ceremony sets families can share with relatives'),
      yt('alveenaasifstudio', '8.9k', 'Wedding films, one per month'),
    ],
  },
  'meraas-film-house': {
    summary: 'A film house: long cuts on YouTube, teasers everywhere else.',
    accounts: [
      yt('meraasfilmhouse', '148k', 'Full wedding films, 20 to 40 minutes', true),
      ig('meraasfilmhouse', '74.1k', 'Teasers and stills from the current season'),
      tt('meraasfilms', '112k', 'Baraat entries and first-look cuts'),
    ],
  },
  'noor-and-co': {
    summary: 'Instagram shopfront run like a magazine.',
    accounts: [
      ig('noorandco.studios', '91.3k', 'Editorial sets, one ceremony per carousel', true),
      fb('NoorAndCoStudios', '22.4k', 'Album previews for out-of-city families'),
    ],
  },
  'anjuman-cinema': {
    summary: 'Cinema-led, audience split between YouTube and Instagram.',
    accounts: [
      yt('anjumanweddingcinema', '63.7k', 'Highlight films and full ceremony edits', true),
      ig('anjuman.cinema', '38.9k', 'Frames from this week on the floor'),
      wa('Catalogue on WhatsApp Business', 'Packages and dates, answered by the studio manager'),
    ],
  },
  'chinar-light': {
    summary: 'Small, deliberate presence. One good post a week.',
    accounts: [
      ig('chinarlight', '14.6k', 'Available light portraits, weekly', true),
      wa('Catalogue on WhatsApp Business', 'Rate card and sample albums on request'),
    ],
  },
  'saraab-pictures': {
    summary: 'Grew on TikTok and still posts there first.',
    accounts: [
      tt('saraabpictures', '208k', 'Rukhsati and entry clips, daily in season', true),
      ig('saraab.pictures', '47.2k', 'Stills and behind-the-scenes'),
      fb('SaraabPictures', '19.1k', 'Event sets for guest families'),
    ],
  },
  'roshni-frames': {
    summary: 'Facebook-led, because that is where their families already are.',
    accounts: [
      fb('RoshniFramesRawalpindi', '54.3k', 'Complete event albums, tagged for guests', true),
      ig('roshniframes', '11.8k', 'Occasional highlights'),
    ],
  },
  'qamar-studio': {
    summary: 'A long-running studio with a large, older Facebook following.',
    accounts: [
      fb('QamarStudioGujranwala', '88.6k', 'Every wedding posted in full since 2014', true),
      wa('Catalogue on WhatsApp Business', 'Booking dates and package sheets'),
    ],
  },
  'nishan-weddings': {
    summary: 'Even split across Instagram and TikTok.',
    accounts: [
      ig('nishanweddings', '56.8k', 'Walima and reception sets', true),
      tt('nishanweddings', '64.2k', 'Short cuts, twice a week'),
      yt('nishanweddings', '5.2k', 'Occasional full films'),
    ],
  },
  'silwat-studio': {
    summary: 'Works almost entirely by referral; social is a light record.',
    accounts: [
      ig('silwatstudio', '7.4k', 'A handful of frames after each wedding', true),
      wa('Catalogue on WhatsApp Business', 'Albums and rates sent directly'),
    ],
  },
  'darbar-films': {
    summary: 'Film-first with a strong regional YouTube audience.',
    accounts: [
      yt('darbarfilms', '96.5k', 'Full films and same-day edits', true),
      fb('DarbarFilmsMultan', '41.7k', 'Event sets and film links'),
      ig('darbar.films', '23.9k', 'Stills between shoots'),
    ],
  },
  'kohsar-frames': {
    summary: 'One page, kept current, nothing else.',
    accounts: [
      fb('KohsarFramesSargodha', '27.2k', 'Ceremony albums within a week of the event', true),
    ],
  },
  'bandar-light': {
    summary: 'Instagram and TikTok, aimed at Karachi couples planning themselves.',
    accounts: [
      ig('bandarlight.co', '83.4k', 'Reels and portrait sets, near daily', true),
      tt('bandarlight', '141k', 'Getting-ready and entry clips'),
      fb('BandarLightCo', '16.3k', 'Album links for guest families'),
    ],
  },
  'mahtaab-studio': {
    summary: 'No public feed. Enquiries and samples go through the desk.',
    accounts: [
      wa('Catalogue on WhatsApp Business', 'Sample albums and dates, sent privately', true),
    ],
  },
  'sarhad-studio': {
    summary: 'Facebook for families, YouTube for films.',
    accounts: [
      fb('SarhadStudioPeshawar', '69.8k', 'Complete event sets', true),
      yt('sarhadstudio', '18.4k', 'Wedding films and valima edits'),
      wa('Catalogue on WhatsApp Business', 'Rate card on request'),
    ],
  },
};

export const socialPresenceFor = (slug: string): SocialPresence | undefined =>
  PRESENCES[slug];
