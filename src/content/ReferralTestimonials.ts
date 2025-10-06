export interface ReferralTestimonial {
  familyName: string;
  relationship: string;
  quote: string;
  image: string;
  service: string;
}

export const referralTestimonials: ReferralTestimonial[] = [
  {
    familyName: "Khan Family",
    relationship: "Wedding Photography 2024",
    quote: "Alveena captured our daughter's nikah with such cultural respect and artistic beauty. Every moment was preserved with dignity.",
    image: "/lovable-uploads/nikah-ceremony-prayer.jpg",
    service: "wedding"
  },
  {
    familyName: "Ahmed Family",
    relationship: "Family Heritage Portraits 2023",
    quote: "Three generations together—Dadi's wisdom, our love, and our children's dreams. Alveena understood what this meant to us.",
    image: "/lovable-uploads/three-generations-women.jpg",
    service: "family"
  },
  {
    familyName: "Malik Family",
    relationship: "Cultural Celebration 2024",
    quote: "Our ladies-only mehndi event was honored with complete privacy and beautiful documentation. She understands our values.",
    image: "/lovable-uploads/mehndi-bride-hands.jpg",
    service: "cultural"
  },
  {
    familyName: "Syed Family",
    relationship: "Wedding Photography 2023",
    quote: "From baraat entrance to walima, every tradition was respected. The photos are our family's treasure now.",
    image: "/lovable-uploads/baraat-family-entrance.jpg",
    service: "wedding"
  },
  {
    familyName: "Qureshi Family",
    relationship: "Atelier Studio Session 2024",
    quote: "Our daughter's bridal portraits are museum-quality. Alveena's baroque studio created timeless elegance.",
    image: "/lovable-uploads/bride-traditional-jewelry.jpg",
    service: "atelier"
  }
];

export const findTestimonialByName = (name: string): ReferralTestimonial | undefined => {
  const searchName = name.toLowerCase().trim();
  return referralTestimonials.find(t => 
    t.familyName.toLowerCase().includes(searchName) ||
    searchName.includes(t.familyName.toLowerCase().split(' ')[0]) // Match first word (family surname)
  );
};

export const getRandomTestimonial = (): ReferralTestimonial => {
  return referralTestimonials[Math.floor(Math.random() * referralTestimonials.length)];
};
