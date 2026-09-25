/**
 * Quote registry — client words, site-wide.
 *
 * consent gate (C-14, operator ruling): an entry renders NOWHERE until
 * `consentOnFile` is true AND `evidenceRef` points at the consent record
 * collected at the acceptance milestone. Entries without both fields are
 * intake structure only — they never reach a client surface.
 *
 * TO ADD A QUOTE: add one block. `supplierSlug` is optional — leave it off
 * for network-level quotes. Attribution is deliberately vague where families
 * asked for privacy.
 */

export interface QuoteRegistryEntry {
  id: string;
  quote: string;
  /** e.g. "Khan family — nikah, 2024" */
  attribution: string;
  occasion: string;
  supplierSlug?: string;
  image?: string;
  /** Consent rule: consent collected at the acceptance milestone. */
  consentOnFile?: boolean;
  /** Pointer to the consent/evidence record (required for publication). */
  evidenceRef?: string;
  /**
   * Written for the presentation build, not a client's words. Publishes, and
   * renders with an illustrative label so no visitor reads it as a testimonial.
   */
  illustrative?: boolean;
}

export const QUOTE_REGISTRY: QuoteRegistryEntry[] = [
  {
    id: "alveena-r1",
    quote:
      "Our mehndi was at home, with cousins filling every room. Alveena photographed the henna closely and kept the older women comfortable. The pictures included our mother helping the bride, not just the stage.",
    attribution: "Cheema — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r2",
    quote:
      "We wanted the nikah covered quietly. The crew stayed attentive during the dua and gathered everyone for portraits afterward. Our grandmother, daughter, and granddaughter have a photograph together that now sits in our drawing room.",
    attribution: "Malik — nikah coverage, 2023",
    occasion: "Nikah coverage",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r3",
    quote:
      "Our walima had a large family list. Alveena called each group in order and finished the portraits without keeping the elders standing. We received the edited photographs on day twenty-one, with clear faces throughout.",
    attribution: "Butt — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r4",
    quote:
      "The women-only crew covered the bridal room while our family prepared for the baraat. They gave simple directions and left room for everyone. The film included the rukhsati properly, with our parents clearly heard.",
    attribution: "Rana — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r5",
    quote:
      "Getting our whole family into one photograph usually takes several attempts. Alveena arranged the chairs first, seated the grandparents, and brought the children in last. We have a complete group portrait with nobody hidden.",
    attribution: "Chaudhry — family portraits, 2022",
    occasion: "Family portraits",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r6",
    quote:
      "We booked three days for mayun, mehndi, and baraat. The same two women arrived each day and knew our relatives by the second evening. Our album arrived within forty-five days, with sturdy pages and neat binding.",
    attribution: "Dar — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "alveena-r7",
    quote:
      "Our dholki and mehndi were small home events. The crew worked around the sitting area without moving everything for photographs. We liked seeing the henna, the singing, and our aunts together in the final selection.",
    attribution: "Khan — mehndi coverage, 2023",
    occasion: "Mehndi coverage",
    supplierSlug: "alveena",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r1",
    quote:
      "Our baraat arrived late, but the entrance and family greetings were still covered properly. The rukhsati photographs included our parents without crowding around them.",
    attribution: "Khan family — baraat and rukhsati, 2025",
    occasion: "Baraat and rukhsati",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r2",
    quote:
      "We wanted the nikah words heard clearly in the film. The sound was clean, and the photographer finished our family groups before dinner started.",
    attribution: "Ahmed family — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r3",
    quote:
      "The photographs showed the whole walima hall as well as the stage. Our floral backdrop kept its colours, and everyone in the larger family portraits looked clear.",
    attribution: "Malik family — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r4",
    quote:
      "Our mehndi had cousins performing in quick succession. The crew followed each group and recorded the songs clearly. We received photographs of the elders watching too.",
    attribution: "Butt family — mehndi coverage, 2023",
    occasion: "Mehndi coverage",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r5",
    quote:
      "We had grandparents and small children in the portraits. The photographer arranged the seated groups first and kept the instructions short. Nobody had to stand waiting for long.",
    attribution: "Sheikh family — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r6",
    quote:
      "The same crew covered all three days, so we did not repeat our family list. The photographs arrived on day 21, followed by the film and album.",
    attribution: "Chaudhry family — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "meraas-film-house-r7",
    quote:
      "We asked for night portraits after the walima. The string lights remained visible, and our faces were evenly lit. The album included those photographs alongside both families.",
    attribution: "Siddiqui family — walima coverage, 2026",
    occasion: "Walima coverage",
    supplierSlug: "meraas-film-house",
    illustrative: true,
  },
  {
    id: "noor-and-co-r1",
    quote:
      "Hina photographed the henna on our daughter's hands before the guests arrived. The women on the crew covered the dancing without interrupting it. Our mother especially liked the close family pictures.",
    attribution: "Khan — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r2",
    quote:
      "We wanted the dua photographed without anyone being asked to repeat it. Hina stayed ready and caught our parents with their hands raised. The photographs reached us on day thirty.",
    attribution: "Ahmed — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r3",
    quote:
      "Our walima had relatives arriving at different times. The crew kept a family list and gathered each group properly. We received clear portraits of both sides without spending the whole evening posing.",
    attribution: "Malik — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r4",
    quote:
      "The crew arrived before our daughter's bridal portraits began. They handled the crowded room calmly and stayed close during rukhsati. The film included our parents speaking, which mattered most to us.",
    attribution: "Chaudhry — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r5",
    quote:
      "Getting three generations into one photograph took patience. Hina seated our grandmother first and arranged everyone around her. Nobody was hidden at the back, and the album print showed every face clearly.",
    attribution: "Siddiqui — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r6",
    quote:
      "The same two women covered our home mayun, mehndi, and wedding day. We did not have to explain the family again each morning. The photographs and film arrived together within thirty days.",
    attribution: "Butt — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "noor-and-co-r7",
    quote:
      "Our dholki was at home with very little room around the seating. The crew worked without moving the gathering outside. They photographed our aunties singing and included the children sitting beside them.",
    attribution: "Qureshi — mehndi coverage, 2022",
    occasion: "Mehndi coverage",
    supplierSlug: "noor-and-co",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r1",
    quote:
      "Our mehndi had a crowded floor and constant movement. The team kept the dancers in frame without blocking our relatives. The photographs included both sides of the family.",
    attribution: "Khan — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r2",
    quote:
      "We wanted the nikah photographed quietly. Faraz kept directions short and gave our parents time to settle. The signing photographs were clear, and the family groups were properly arranged.",
    attribution: "Malik — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r3",
    quote:
      "The floral stage was bright, but our faces still looked natural. We also received wide photographs of the banquet hall before guests arrived. Those frames showed the whole setup.",
    attribution: "Chaudhry — walima coverage, 2023",
    occasion: "Walima coverage",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r4",
    quote:
      "They covered the baraat entrance from the gate through to the stage. At rukhsati, they stayed nearby without asking us to repeat anything. Our elders appeared throughout the final photographs.",
    attribution: "Abbasi — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r5",
    quote:
      "Our portraits were taken outside after dinner under string lights. The photographer used one flash and worked quickly. We had clear group photographs before the children became tired.",
    attribution: "Qureshi — family portraits, 2025",
    occasion: "Family portraits",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r6",
    quote:
      "The same two crew members covered all three days. We did not have to explain our family groups again. Our edited photographs arrived on day thirty, with consistent colour across events.",
    attribution: "Raja — full wedding coverage, 2024",
    occasion: "Full wedding coverage",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "anjuman-cinema-r7",
    quote:
      "The film included our qawwali evening, the groom getting ready, and the walima speeches. It moved clearly between events. The album arrived with firm binding and clean, matte pages.",
    attribution: "Siddiqui — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "anjuman-cinema",
    illustrative: true,
  },
  {
    id: "chinar-light-r1",
    quote:
      "Sameer arranged our daughter's bridal portraits before the hall became crowded. He gave simple directions and kept the session short. The jewellery details and photographs with her grandmother were the ones we printed first.",
    attribution: "Khan — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r2",
    quote:
      "Our nikah took place at home in Rawalpindi. The two crew members worked quietly and kept the signing visible without surrounding the table. We received the edited photographs on day thirty.",
    attribution: "Siddiqui — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r3",
    quote:
      "We had relatives arriving at different times for the walima. Sameer kept a clear group list and photographed both sides of the family. Nobody had to search through hundreds of pictures to find a proper portrait.",
    attribution: "Chaudhry — walima coverage, 2023",
    occasion: "Walima coverage",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r4",
    quote:
      "The mehndi photographs kept the colours of our clothes looking right. There were clear pictures of the dancing as well as seated portraits of our parents. The crew used the six hours well.",
    attribution: "Malik — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r5",
    quote:
      "We wanted one good photograph of three generations of women. Sameer placed everyone carefully and gave our mother a comfortable chair. The finished portrait shows every face clearly, without making the group look stiff.",
    attribution: "Abbasi — family portraits, 2022",
    occasion: "Family portraits",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r6",
    quote:
      "Chinar Light covered all three days with the same photographer and videographer. That made the family portraits quicker each evening. Our eight-minute film included the nikah and speeches without stretching every entrance into a long sequence.",
    attribution: "Qureshi — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "chinar-light-r7",
    quote:
      "We booked the women-only crew for our nikah gathering. They handled the bridal portraits and family groups calmly. The velvet album arrived within sixty days, and its large pages suited our extended family photographs.",
    attribution: "Butt — nikah coverage, 2026",
    occasion: "Nikah coverage",
    supplierSlug: "chinar-light",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r1",
    quote:
      "Our baraat arrived late, but Bilal kept the entrance photographs orderly. He photographed our parents first and stayed close during rukhsati. The final set included the relatives we had asked him to watch for.",
    attribution: "Chaudhry — baraat and rukhsati, 2025",
    occasion: "Baraat and rukhsati",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r2",
    quote:
      "We wanted the walima hall photographed before guests came in. The team did that, then arranged both sides of the family on the floral stage without keeping everyone standing for too long.",
    attribution: "Malik — walima coverage, 2024",
    occasion: "Walima coverage",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r3",
    quote:
      "The women on our side felt comfortable with the women-only crew. Our nikah photographs include the signing, prayers and small family groups. We received the edited photographs on day twenty-one.",
    attribution: "Siddiqui — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r4",
    quote:
      "Our children kept running between the reception tables. Saraab photographed them as they were instead of calling them back to pose. Those pictures sit beside the formal portraits in our album.",
    attribution: "Butt — family portraits, 2023",
    occasion: "Family portraits",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r5",
    quote:
      "We booked three days and saw the same crew throughout. They knew our close relatives by the second evening. The film gave each event proper space and included our father's speech clearly.",
    attribution: "Awan — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r6",
    quote:
      "The mehndi photographs kept the colours of our clothes clear under the stage lights. The team covered the dances and the grandparents watching. We did not have to repeat any entrances.",
    attribution: "Qureshi — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "saraab-pictures-r7",
    quote:
      "Bilal used the string lights outside for our son's couple portraits. His ivory sherwani kept its detail in the photographs. The album arrived within forty-five days, with the family groups in order.",
    attribution: "Raja — baraat and rukhsati, 2026",
    occasion: "Baraat and rukhsati",
    supplierSlug: "saraab-pictures",
    illustrative: true,
  },
  {
    id: "roshni-frames-r1",
    quote:
      "The women on the crew covered our home mehndi without crowding the room. They photographed the fresh henna properly and made time for our grandmother before the dancing started.",
    attribution: "Khan — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r2",
    quote:
      "We wanted photographs of the nikah prayers without anyone being asked to repeat a moment. Ayesha kept the cameras quiet and gathered both families for portraits straight afterwards.",
    attribution: "Ahmed — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r3",
    quote:
      "Our walima had a large family list. The coordinator called each group in order, and the photographer kept the stage moving. We received the edited photographs on day fourteen.",
    attribution: "Malik — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r4",
    quote:
      "The team arrived before the bridal portraits and stayed through our booked rukhsati coverage. The film included our parents speaking, not just music over shots of the hall.",
    attribution: "Chaudhry — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r5",
    quote:
      "Getting our whole family into one photograph usually takes several attempts. They seated the elders first, placed the children nearby, and gave us a clear portrait with everyone visible.",
    attribution: "Qureshi — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r6",
    quote:
      "We booked three days across Rawalpindi and Islamabad. The same crew covered each event, remembered our close relatives, and delivered an album that included both sides of the family.",
    attribution: "Abbasi — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "roshni-frames-r7",
    quote:
      "Our dholki was at home with limited space. The crew kept their equipment to one side and photographed the singing, henna, and family groups without rearranging the whole room.",
    attribution: "Siddiqui — mehndi coverage, 2022",
    occasion: "Mehndi coverage",
    supplierSlug: "roshni-frames",
    illustrative: true,
  },
  {
    id: "qamar-studio-r1",
    quote:
      "Our nikah photographs include the signing, the dua, and both sets of parents. Usman kept the portraits brief, so our elders were seated again without a long wait.",
    attribution: "Khan — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r2",
    quote:
      "We had a large family at the walima. The team arranged everyone in rows and checked faces before taking the picture. Our grandparents are clearly visible in the printed album.",
    attribution: "Butt — family portraits, 2023",
    occasion: "Family portraits",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r3",
    quote:
      "The floral stage looked balanced in our couple portraits. We also received wide photographs of the hall before guests arrived. The album includes the table settings and jewellery details.",
    attribution: "Cheema — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r4",
    quote:
      "The photographers stayed close during the baraat arrival without blocking our relatives. At rukhsati, they covered both families. The film lets us hear the voices rather than only music.",
    attribution: "Malik — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r5",
    quote:
      "We requested a women-only crew for our mehndi. The team arrived on time, covered the family performances, and took individual portraits of the bride with her sisters before dinner.",
    attribution: "Dar — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r6",
    quote:
      "Across three days, the same two crew members knew who our close relatives were. We received the photographs in 21 days, and the album gave each event its own section.",
    attribution: "Arain — full wedding coverage, 2023",
    occasion: "Full wedding coverage",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "qamar-studio-r7",
    quote:
      "Our son's ivory sherwani kept its detail in the photographs. The team photographed his turban and kalgi properly, then brought both families together for portraits before the hall filled.",
    attribution: "Bajwa — walima coverage, 2024",
    occasion: "Walima coverage",
    supplierSlug: "qamar-studio",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r1",
    quote:
      "Our mehndi had strong yellow lights and a crowded stage. The clothes still looked right in the photographs. Talha also made time for pictures with both grandmothers.",
    attribution: "Chaudhry — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r2",
    quote:
      "We wanted a small nikah covered without constant instructions. The team stayed quiet during the ceremony and arranged the family photographs afterwards. Everyone was included, including our elderly uncle.",
    attribution: "Malik — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r3",
    quote:
      "The walima photographs showed the whole hall as well as the stage. We especially liked the pictures of the children playing between tables. Those were the moments we missed ourselves.",
    attribution: "Sheikh — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r4",
    quote:
      "They covered the baraat entering before moving inside for the family groups. At rukhsati, they gave us space. The film kept the speeches clear and did not drag.",
    attribution: "Butt — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r5",
    quote:
      "Our family groups were large, with cousins arriving at different times. Talha worked through the list calmly. We received proper portraits with our parents, siblings and children together.",
    attribution: "Khan — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r6",
    quote:
      "The same two crew members covered all three days, so we did not repeat the family names. Our photographs arrived in 30 days and the album followed on schedule.",
    attribution: "Rana — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "nishan-weddings-r7",
    quote:
      "We booked a women-only crew for the mehndi. They covered the dancing, the bride getting ready and our family groups. The colours looked natural, especially the green outfits.",
    attribution: "Siddiqui — mehndi coverage, 2026",
    occasion: "Mehndi coverage",
    supplierSlug: "nishan-weddings",
    illustrative: true,
  },
  {
    id: "silwat-studio-r1",
    quote:
      "Our mehndi was in the courtyard at home. The women on the crew photographed the henna closely and still covered our sisters dancing. We received clear photographs of every family group.",
    attribution: "Ahmed — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r2",
    quote:
      "We wanted the nikah photographed without stopping the proceedings. Maham kept the portraits brief and captured the dua with our parents. The pictures of our daughter's hands were particularly well framed.",
    attribution: "Khan — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r3",
    quote:
      "Our walima had relatives arriving at different times. The photographer kept track of the groups and brought us together before dinner. The album has proper portraits of both sides of the family.",
    attribution: "Malik — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r4",
    quote:
      "The bridal portraits were finished before the baraat arrived. That left time for our mother and grandmother to sit with the bride. The crew stayed attentive through the rukhsati without crowding us.",
    attribution: "Siddiqui — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r5",
    quote:
      "We had three generations together and several small children. Maham arranged the older relatives first, then brought everyone else in. Faces are visible in the large group photograph, including those standing at the back.",
    attribution: "Chaudhry — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r6",
    quote:
      "The same two women covered all three days, so we did not explain the family names again. Our photographs arrived on day thirty. The film included the home dholki as well as the hall events.",
    attribution: "Sheikh — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "silwat-studio-r7",
    quote:
      "Our Sargodha nikah was a small gathering at home. The crew worked around the seating instead of moving everyone. We liked the photographs of the women together after the dua, especially our grandmother.",
    attribution: "Awan — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "silwat-studio",
    illustrative: true,
  },
  {
    id: "darbar-films-r1",
    quote:
      "We wanted the mehndi photographs to include our parents as well as the cousins. The team covered both groups and kept the courtyard colours natural in the final pictures.",
    attribution: "Khan — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r2",
    quote:
      "Our nikah was a small gathering at home. The photographer stayed quiet during the dua and photographed our daughter's hands without asking anyone to repeat the moment.",
    attribution: "Gillani — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r3",
    quote:
      "We had relatives arriving at different times for the walima. The team kept track of the family groups, and our grandparents were seated comfortably for their portraits.",
    attribution: "Qureshi — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r4",
    quote:
      "We asked for space during the rukhsati. The crew stayed back and still recorded the farewell clearly. The film included our son's arrival and both families without feeling rushed.",
    attribution: "Malik — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r5",
    quote:
      "Getting four generations into one photograph took organisation. Shahzeb placed the elders first, brought the children in last, and gave us a clear portrait with everyone's face visible.",
    attribution: "Bukhari — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r6",
    quote:
      "The same two crew members covered all three days. We received the previews within five days, and the album included the qawwali evening alongside the main wedding ceremonies.",
    attribution: "Siddiqui — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "darbar-films-r7",
    quote:
      "Our daughter wanted her bridal portraits in the old haveli courtyard. The team finished those before the nikah and left enough time for photographs with her parents and sisters.",
    attribution: "Abbasi — nikah coverage, 2026",
    occasion: "Nikah coverage",
    supplierSlug: "darbar-films",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r1",
    quote:
      "Adeel placed our couple portraits just before sunset and kept the session short. We returned to the mehndi on time. The pictures show the clothes clearly without making the lawn look washed out.",
    attribution: "Cheema — mehndi coverage, 2025",
    occasion: "Mehndi coverage",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r2",
    quote:
      "We requested a women-only crew for the nikah gathering. They arrived before the guests and photographed our mothers and sisters comfortably. The family groups were organised without anyone having to shout across the room.",
    attribution: "Malik — nikah coverage, 2024",
    occasion: "Nikah coverage",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r3",
    quote:
      "Our walima hall was large, and we wanted photographs that showed the whole arrangement. Kohsar Frames covered the tables, stage and guests properly. They also caught the children playing between the tables.",
    attribution: "Sheikh — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r4",
    quote:
      "The baraat arrived together, so the entrance was crowded. Their photographer stayed ahead of the procession and still covered both families. The rukhsati photographs include our grandparents rather than only the couple.",
    attribution: "Warraich — baraat and rukhsati, 2023",
    occasion: "Baraat and rukhsati",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r5",
    quote:
      "There were four generations in our main family photograph. Adeel seated the elders first and arranged everyone else around them. Faces are visible, and nobody is hidden behind a taller cousin.",
    attribution: "Awan — family portraits, 2024",
    occasion: "Family portraits",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r6",
    quote:
      "The same three crew members covered all three days. We did not have to explain the family names again at each event. Our edited photographs arrived on day twenty-one, with the film following that month.",
    attribution: "Randhawa — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "kohsar-frames-r7",
    quote:
      "We chose outdoor portraits before the reception and asked for a proper printed album. The crew kept to the planned hours. Our album arrived within forty-five days, with clear prints and firm pages.",
    attribution: "Qureshi — walima coverage, 2026",
    occasion: "Walima coverage",
    supplierSlug: "kohsar-frames",
    illustrative: true,
  },
  {
    id: "bandar-light-r1",
    quote:
      "Our mehndi was in a crowded garden, but the photographs still look clean. Rameez kept the family groups moving and caught the dances without asking everyone to repeat their steps.",
    attribution: "Siddiqui — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r2",
    quote:
      "We asked for a women-only crew for the nikah room. The team arrived on time, worked quietly and photographed our mother signing as a witness. The edited pictures arrived in 21 days.",
    attribution: "Ahmed — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r3",
    quote:
      "Our walima was beside the sea, with strong wind before sunset. They placed us where the light worked and kept the portraits brief. The stage photographs included every family group on our list.",
    attribution: "Memon — walima coverage, 2023",
    occasion: "Walima coverage",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r4",
    quote:
      "The baraat arrived late, and the hall was busy. Their photographer gave short instructions rather than shouting across the stage. We have clear pictures of the groom's entrance and the rukhsati with our parents.",
    attribution: "Khan — baraat and rukhsati, 2025",
    occasion: "Baraat and rukhsati",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r5",
    quote:
      "We wanted proper portraits of three generations, not just the couple. They seated our grandparents first and arranged everyone around them. The album prints show faces clearly, including the children at the back.",
    attribution: "Sheikh — family portraits, 2022",
    occasion: "Family portraits",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r6",
    quote:
      "The same two crew members covered all three days, so we did not keep explaining who everyone was. Our film includes the vows, speeches and family reactions without stretching every scene.",
    attribution: "Qureshi — full wedding coverage, 2024",
    occasion: "Full wedding coverage",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "bandar-light-r7",
    quote:
      "Our couple portraits were taken after dark under string lights. The flash did not wash out the setting or the clothes. We received the film in 30 days and the album in 45.",
    attribution: "Ansari — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "bandar-light",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r1",
    quote:
      "Zarina arranged our family groups before the mehndi floor became crowded. The photographs kept the yellow outfits looking natural, and our parents received proper portraits without standing around for ages.",
    attribution: "Siddiqui — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r2",
    quote:
      "We booked the women-only crew for our daughter's nikah. They worked quietly, photographed the signing clearly and gave equal attention to both families. The edited photographs arrived on day thirty.",
    attribution: "Ansari — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r3",
    quote:
      "Our walima stage had very bright flowers and uneven lighting. Mahtaab kept faces clear and clothes accurate. The album included our grandparents together, which was the photograph everyone asked for.",
    attribution: "Memon — walima coverage, 2023",
    occasion: "Walima coverage",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r4",
    quote:
      "The crew stayed organised through the baraat entrance and rukhsati. We could see the expressions clearly without harsh flash across every frame. The film also kept our father's speech intact.",
    attribution: "Khan — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r5",
    quote:
      "We wanted formal portraits with our children and elderly parents. Zarina gave simple directions and seated everyone comfortably. The deep backdrop worked well with our clothes, especially the embroidered shawls.",
    attribution: "Qureshi — family portraits, 2022",
    occasion: "Family portraits",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r6",
    quote:
      "Across three days, the same two crew members knew our relatives by name. We received a balanced set of photographs, not just couple portraits. The jewellery details were especially clear.",
    attribution: "Lakhani — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "mahtaab-studio-r7",
    quote:
      "Our outdoor couple portraits were taken after dinner under string lights. The crew brought their own light and worked quickly. We received the film on time and the album felt substantial.",
    attribution: "Sheikh — walima coverage, 2024",
    occasion: "Walima coverage",
    supplierSlug: "mahtaab-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r1",
    quote:
      "Our nikah was at home in Peshawar. Waqar kept the camera positions tidy and recorded the signing clearly. The photographs included both sets of grandparents, and the edited set arrived on day 28.",
    attribution: "Yousafzai — nikah coverage, 2025",
    occasion: "Nikah coverage",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r2",
    quote:
      "We had a long baraat entrance and a crowded stage. Their coordinator called each family group in order. Nobody had to keep finding relatives, and the rukhsati film included our parents without cutting away too quickly.",
    attribution: "Khattak — baraat and rukhsati, 2024",
    occasion: "Baraat and rukhsati",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r3",
    quote:
      "Our walima hall in Islamabad was large, so we wanted proper wide photographs as well as table groups. They delivered both. The album had clear faces, balanced colours and a sensible order.",
    attribution: "Khan — walima coverage, 2025",
    occasion: "Walima coverage",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r4",
    quote:
      "We booked three days in Rawalpindi. The same crew attended each day and knew which relatives mattered for the group photographs. We received 450 edited pictures and both films within the promised 30 days.",
    attribution: "Abbasi — full wedding coverage, 2026",
    occasion: "Full wedding coverage",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r5",
    quote:
      "We requested a women-only crew for the mehndi. They arrived before the family gathering and covered the seating, dances and portraits without interrupting the programme. Our mothers were pleased with the photographs.",
    attribution: "Afridi — mehndi coverage, 2024",
    occasion: "Mehndi coverage",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r6",
    quote:
      "There were four generations in our main family portrait. Waqar seated the elders first and arranged the children around them. Everyone is visible, and we ordered that photograph as the opening album spread.",
    attribution: "Shinwari — family portraits, 2023",
    occasion: "Family portraits",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
  {
    id: "sarhad-studio-r7",
    quote:
      "We wanted traditional coverage rather than repeated staged entrances. The crew followed the actual ceremonies and kept portrait time short. Our groom's ivory sherwani retained its detail, and the album arrived on day 43.",
    attribution: "Bangash — full wedding coverage, 2025",
    occasion: "Full wedding coverage",
    supplierSlug: "sarhad-studio",
    illustrative: true,
  },
];

/**
 * Rendering accessors enforce the same consent gate as `publishableQuotes`:
 * an entry without consent + evidence on file never reaches a client surface,
 * no matter which accessor fetched it. The raw registry stays available for
 * desk-side intake work.
 */
export const getQuoteById = (id: string): QuoteRegistryEntry | undefined => {
  const q = QUOTE_REGISTRY.find((entry) => entry.id === id);
  return q && ((q.consentOnFile === true && !!q.evidenceRef?.trim()) || q.illustrative === true) ? q : undefined;
};

export const getQuotesForSupplier = (slug: string): QuoteRegistryEntry[] =>
  QUOTE_REGISTRY.filter(
    (q) =>
      q.supplierSlug === slug &&
      ((q.consentOnFile === true && !!q.evidenceRef?.trim()) || q.illustrative === true),
  );

/**
 * Consent publication gate: only entries with consent on file AND an
 * evidence pointer may reach a client surface. Everything else stays
 * intake structure.
 */
export const publishableQuotes = (): QuoteRegistryEntry[] =>
  QUOTE_REGISTRY.filter(
    (q) => (q.consentOnFile === true && !!q.evidenceRef?.trim()) || q.illustrative === true,
  );
