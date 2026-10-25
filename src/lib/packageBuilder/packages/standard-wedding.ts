// Package: standard-wedding. The studio's standard wedding coverage as an
// open estimate: every function listed, no dates, no venues, no private
// itinerary. Resource-agnostic: the family picks crew, light and glass as
// counts and days, and declares each day segregated or mixed. The bare
// builder opens this package; desk links name a client package (?p=...)
// once the desk has an itinerary to send.

import type { PackageDef } from "./types";

const h = (hh: number, mm = 0) => hh * 60 + mm;

const days: PackageDef["days"] = [
  {
    key: "mayun",
    title: "Mayun and ubtan",
    date: null,
    optional: true,
    start: h(16),
    end: h(19, 30),
    driveMin: 0,
    image: {
      prompt:
        "hands with fresh floral jewellery resting over a yellow dupatta, Pakistani mayun, scattered marigold petals, soft afternoon window light, no face, editorial photography",
      alt: "Floral jewellery over a yellow dupatta",
      tone: "#d6c584",
    },
    mode: "segregated",
    rituals: [
      { key: "mayun_r1", label: "Fresh floral jewellery and yellow attire details" },
      { key: "mayun_r2", label: "Entry under the yellow dupatta canopy" },
      { key: "mayun_r3", label: "Ubtan, sweet feeding and maternal du'as" },
      { key: "mayun_r4", label: "Dholak circle, tappay and family candids" },
    ],
  },
  {
    key: "dholki",
    title: "Dholki evening",
    date: null,
    optional: true,
    start: h(19),
    end: h(22, 30),
    driveMin: 0,
    image: {
      prompt:
        "Pakistani home courtyard strung with warm fairy lights, a decorated dholki drum resting on a charpai, evening gathering setup, no people, editorial photography",
      alt: "Courtyard with fairy lights and a dholki",
      tone: "#b99e6f",
    },
    mode: "mixed",
    rituals: [
      { key: "dholki_r1", label: "Courtyard fairy lights and floral staging" },
      { key: "dholki_r2", label: "Cousins and friends, festive portraits" },
      { key: "dholki_r3", label: "Dance performances and the dholki beat" },
      { key: "dholki_r4", label: "Extended family formals and midnight tea" },
    ],
  },
  {
    key: "mehndi",
    title: "Mehndi",
    date: null,
    optional: true,
    start: h(18, 30),
    end: h(21, 30),
    driveMin: 0,
    image: {
      prompt:
        "close-up of hennaed hands resting on a yellow silk dupatta with marigold petals, Pakistani mehndi, warm evening light, no face, editorial photography",
      alt: "Hennaed hands resting on a yellow dupatta with marigold petals",
      tone: "#c3a95f",
    },
    mode: "segregated",
    rituals: [
      { key: "mehndi_r1", label: "Henna and jewellery details" },
      { key: "mehndi_r2", label: "Entrance with dhol and garlands" },
      { key: "mehndi_r3", label: "Rasm-e-mehndi and oil ceremonies" },
      { key: "mehndi_r4", label: "Dholki, tappay and family songs" },
      { key: "mehndi_r5", label: "Ladies' family groups and candids" },
      { key: "mehndi_r6", label: "Courtyard and stage décor" },
      { key: "mehndi_r7", label: "Gents' courtyard greeting and tea" },
    ],
  },
  {
    key: "nikah",
    title: "Nikah and rukhsati",
    date: null,
    optional: true,
    start: h(13),
    end: h(17, 30),
    driveMin: 0,
    image: {
      prompt:
        "detail of a maroon dupatta edge with gold gota embroidery and red glass bangles on a covered wrist, Pakistani baraat, soft daylight, no face, editorial photography",
      alt: "Maroon dupatta edge with gold gota work and red bangles",
      tone: "#a05550",
    },
    mode: "mixed",
    rituals: [
      { key: "nikah_r1", label: "Dress, jewellery and finishing details" },
      { key: "nikah_r2", label: "Signature couple session", lights: true },
      { key: "nikah_r3", label: "Baraat arrival and procession" },
      { key: "nikah_r4", label: "Nikah majlis, khutbah and acceptance" },
      { key: "nikah_r5", label: "Vakil consultation, qubool hai and the nikahnama" },
      { key: "nikah_r6", label: "Stage family portraits" },
      { key: "nikah_r7", label: "Doodh pilai and joota chupai" },
      { key: "nikah_r8", label: "Rukhsati" },
    ],
  },
  {
    key: "walima",
    title: "Walima",
    date: null,
    optional: true,
    start: h(13),
    end: h(16, 30),
    driveMin: 0,
    image: {
      prompt:
        "empty pastel walima reception table with white roses, gold cutlery and soft drapery in a banquet hall, Pakistani wedding decor, daylight, no people, editorial photography",
      alt: "Pastel reception table with white roses and gold cutlery",
      tone: "#d8d2c4",
    },
    mode: "mixed",
    rituals: [
      { key: "walima_r1", label: "Signature couple session", lights: true },
      { key: "walima_r2", label: "Hall architecture and table décor" },
      { key: "walima_r3", label: "Couple's entry into the hall" },
      { key: "walima_r4", label: "Ladies' stage formals and guest candids" },
      { key: "walima_r5", label: "Gents' dining and stage formals" },
      { key: "walima_r6", label: "Final family wrap and departure" },
    ],
  },
  {
    key: "maklava",
    title: "Maklava homecoming",
    date: null,
    optional: true,
    start: h(13, 30),
    end: h(17),
    driveMin: 0,
    image: {
      prompt:
        "hands exchanging a bowl of milk at a homecoming threshold, henna patterns visible on one hand, Pakistani maklava, no faces, editorial photography",
      alt: "Hands exchanging a bowl of milk",
      tone: "#c9bfa8",
    },
    mode: "mixed",
    rituals: [
      { key: "maklava_r1", label: "Welcome at the maternal threshold, doodh and sweets" },
      { key: "maklava_r2", label: "Daytime couple portraits in the courtyard", lights: true },
      { key: "maklava_r3", label: "Trousseau unwrapping and elders' du'as" },
      { key: "maklava_r4", label: "Family dastarkhwan and lunch candids" },
    ],
  },
];

const rates: PackageDef["rates"] = {
  crewFemale: 25_000, // per covered day
  crewMale: 20_000, // per covered day
  lighting: 15_000, // per lit day, kit and assistant
  popupFrom: 10_000,
  drone: 10_000, // per day flown
  overtimeHour: 5_000, // per hour per person
  shiftMin: 300, // 5 hour standard shift
  highlight: 10_000, // per film
  archival: 25_000,
  interview: 15_000,
  multimic: 12_000,
  priority: 15_000,
  custodian: 25_000,
};

const lenses: PackageDef["lenses"] = [
  { key: "prime", label: "Portrait prime", detail: "A fast 50mm or 85mm for portraits and low light.", price: 8_000 },
  { key: "autoZoom", label: "Second zoom", detail: "A second autofocus zoom beyond the default 20-85mm, wide or long.", price: 8_000 },
  { key: "macro", label: "Macro lens", detail: "For jewellery, henna and detail work at close range.", price: 10_000 },
  { key: "teleZoom", label: "Telescopic zoom", detail: "A 70-200mm class lens for stage work and distance.", price: 12_000 },
];

const albums: PackageDef["albums"] = [
  {
    key: "rexine",
    label: "Padded layflat album, 12x24 in",
    detail: "20 rigid sheets, silk-matte lamination, magnetic box.",
    price: 15_000,
    image: {
      prompt:
        "padded silk wedding album lying open showing a layflat spread of a Pakistani mehndi, henna and marigold imagery, magnetic box beside it, wooden table, editorial still life",
      alt: "Open layflat album on a table",
      tone: "#e3dbc9",
    },
  },
  {
    key: "acrylic",
    label: "Acrylic cover album, 12x30 in",
    detail: "25 rigid sheets, high-gloss acrylic face plate, matching box.",
    price: 18_000,
    image: {
      prompt:
        "wedding album with a glossy acrylic cover standing upright on a wooden console, gold floral embossing, matching presentation box, soft studio light, editorial still life",
      alt: "Acrylic cover album",
      tone: "#dcd5c6",
    },
  },
  {
    key: "velvet",
    label: "Velvet album with family monogram, 12x36 in",
    detail: "25 rigid sheets, gold-foil monogram, velvet-lined wooden chest.",
    price: 22_000,
    image: {
      prompt:
        "deep green velvet wedding album with a gold foil monogram resting in a velvet-lined wooden chest, soft directional light, luxury editorial still life",
      alt: "Velvet album in a wooden chest",
      tone: "#cfc9ba",
    },
  },
  {
    key: "parent",
    label: "Parents' keepsake book, 8x24 in",
    detail: "20 layflat sheets in a slipcase.",
    price: 8_000,
    image: {
      prompt:
        "small layflat keepsake photo book in a slipcase beside a cup of kahwa on a side table, Pakistani home interior, warm afternoon light, editorial still life",
      alt: "Keepsake book in a slipcase",
      tone: "#e8e1d2",
    },
  },
];

/** Sample-style plates for options that are not rows in the arrays above. */
const optionImages: PackageDef["optionImages"] = {
  lighting: {
    prompt:
      "off-camera strobe with a softbox on a light stand beside an empty Pakistani nikah stage, dramatic soft light on a floral backdrop, professional lighting equipment visible, editorial photography",
    alt: "Softbox strobe beside a nikah stage",
    tone: "#b6a984",
  },
  nda: {
    prompt:
      "hands signing a non-disclosure agreement beside a neat stack of hard drives and SD cards on a wooden desk, warm lamp light, close-up, editorial photography",
    alt: "Signing an NDA beside stored drives",
    tone: "#aeb4a6",
  },
  popup: {
    prompt:
      "pop-up portrait corner beside a Pakistani wedding stage, plain beige backdrop with a stool and one softbox, conservatively dressed woman seated for a portrait seen from behind, editorial photography",
    alt: "Pop-up portrait corner",
    tone: "#cdb98b",
  },
  prime: {
    prompt:
      "close-up of a professional full-frame mirrorless camera with a large portrait prime lens resting on a leather case, warm tungsten light, editorial product photography",
    alt: "Camera with a portrait prime lens",
    tone: "#a8a29a",
  },
  autoZoom: {
    prompt:
      "wide interior of a grand Pakistani banquet hall with pastel drapery, chandeliers and a distant stage, symmetrical composition, no people, architectural photography",
    alt: "Wide banquet hall view",
    tone: "#d6cec4",
  },
  macro: {
    prompt:
      "macro photograph of gold bridal polki jewellery and red glass bangles on maroon velvet, soft window light, editorial jewellery photography",
    alt: "Bridal jewellery close-up",
    tone: "#b39389",
  },
  teleZoom: {
    prompt:
      "long telephoto zoom lens on a monopod aimed across a Pakistani banquet hall toward a distant decorated stage, shallow depth of field, warm event light, editorial photography",
    alt: "Telephoto lens aimed at a distant stage",
    tone: "#c9bcb4",
  },
  drone: {
    prompt:
      "aerial drone view of Pakistani village wedding marquees and a decorated courtyard at dusk, warm strings of light, fields beyond, documentary photography",
    alt: "Aerial view of wedding marquees",
    tone: "#c9bcb4",
  },
  highlight: {
    prompt:
      "smartphone held in a woman's hennaed hand playing a short edited film of a Pakistani mehndi stage, cozy sofa setting, shallow depth of field, no faces, editorial photography",
    alt: "Highlight film on a phone",
    tone: "#d3c48e",
  },
  priority: {
    prompt:
      "wax-sealed kraft envelope with a USB drive and printed photo prints of a Pakistani wedding resting on a wooden desk, morning light, flat lay editorial photography",
    alt: "Delivered prints and USB",
    tone: "#e3dbc9",
  },
  archival: {
    prompt:
      "wide multi-camera record of a Pakistani nikah ceremony, two tripod cameras flanking the hall aisle, conservatively dressed guests seated at a distance, editorial documentary photography",
    alt: "Multi-camera ceremony record",
    tone: "#d6cec4",
  },
  interview: {
    prompt:
      "lavalier microphone clipped to a maroon sherwani lapel beside a gold boutonniere, close-up, soft light, editorial photography",
    alt: "Lavalier mic on a sherwani",
    tone: "#b39389",
  },
  multimic: {
    prompt:
      "small wireless microphone transmitter resting on a table beside a tray of Pakistani wedding sweets, close-up product photograph, soft light",
    alt: "Wireless mic by a sweets tray",
    tone: "#b6b1a8",
  },
  custodian: {
    prompt:
      "female video editor seen from behind at a dim editing suite, dual monitors showing a warm wedding film timeline, hard drives on the desk, conservative dupatta, moody colour grading suite photography",
    alt: "Female editor at a grading suite",
    tone: "#aeb4a6",
  },
};

export const STANDARD_WEDDING: PackageDef = {
  id: "standard-wedding",
  days,
  anchorDate: null,
  rates,
  lightingNote:
    "Switching a day on puts off-camera strobes with softboxes and stands on site, worked by a dedicated lighting assistant for that shift.",
  cameraPolicy:
    "Crew bring the professional bodies they shoot with daily; the operator picks the tool for each seat. Bodies are workhorse full-frame grade, and the default glass on every body is a 20-85mm zoom.",
  lenses,
  albums,
  albumMax: 7,
  optionImages,
};
