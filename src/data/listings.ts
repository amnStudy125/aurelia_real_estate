import { Listing, Agent, Testimonial } from '../types';

export const AGENTS: Agent[] = [
  {
    id: "alexander-vance",
    name: "Alexander Vance",
    title: "Principal & Founder",
    phone: "+61 491 570 156",
    email: "alexander@aureliaestates.com",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    bio: "With over two decades of experience in global prestige markets from London to Sydney, Alexander brings an unparalleled level of discretion, strategic negotiation, and refinement to Aurelia Estates. His clientele consists of high-net-worth individuals, institutional leaders, and creative pioneers.",
    experience: "Founder / 22 Years Experience"
  },
  {
    id: "evelyn-sterling",
    name: "Evelyn Sterling",
    title: "Director of Prestige Sales",
    phone: "+61 491 570 289",
    email: "evelyn@aureliaestates.com",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    bio: "Evelyn is esteemed for her impeccable design eye, deep knowledge of architectural heritage, and matchless network. Specializing in bespoke promotional campaigns, she consistently positions elite properties to achieve record-shattering outcomes.",
    experience: "Partner / 15 Years Experience"
  },
  {
    id: "julian-mercer",
    name: "Julian Mercer",
    title: "Associate Partner",
    phone: "+61 491 570 334",
    email: "julian@aureliaestates.com",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    bio: "Julian bridges traditional high-touch brokerage with hyper-modern digital acquisitions. Highly analytical and communicative, his client-first focus guarantees seamless transitions for buyers acquiring generational wealth portfolios.",
    experience: "Associate / 8 Years Experience"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "Aurelia Estates redefined the selling experience. From their exquisite brass-embossed print books to the cinematic video campaign, Alexander treated our Bellevue Hill estate like a work of fine art.",
    author: "Genevieve & Charles Moreau",
    role: "Former Owners of 'The Pavilion'",
    property: "Bellevue Hill Estate",
    rating: 5
  },
  {
    id: "2",
    quote: "Evelyn’s advisory transformed our positioning. Her deep respect for mid-century modern architectures attracted collectors globally, securing an extraordinary result before the public campaign even commenced.",
    author: "Richard & Dr. Clara Wright",
    role: "Architectural Archivists",
    property: "The Glass House, Woodside",
    rating: 5
  },
  {
    id: "3",
    quote: "The acquisition of our apartment was handled with flawless confidentiality and ease. Julian Mercer provided absolute discretion and real-time guidance that was irreplaceable.",
    author: "Sir Marcus Sterling OBE",
    role: "Chairman, Sterling Holdings",
    property: "The Sky Garden Penthouse",
    rating: 5
  }
];

export const LISTINGS: Listing[] = [
  {
    id: "the-luminary",
    title: "The Luminary Estate",
    tagline: "An architectural tour de force in raw concrete, hand-honed brass, and soaring glass.",
    price: 18500000,
    priceFormatted: "$18,500,000",
    address: "24 Wolseley Crescent",
    suburb: "Point Piper",
    type: "Estate",
    beds: 5,
    baths: 6,
    cars: 4,
    sqm: 1120,
    featured: true,
    description: "Suspended in majestic isolation overlooking the sparkling harbor, The Luminary is a generational statement property. Conceived by award-winning practitioners at Studio Linea, the dual-level residence is anchored in solid sandstone slabs and transitions gracefully into form-marked concrete columns, continuous expanses of structural glass, and bespoke hand-burnished brass panels.\n\nThe heart of the residence is the soaring triple-height Grand Salon, featuring a monumental fireplace of bookmatched Arabescato marble and floor-to-ceiling sliding panels that peel back to integrate the heated turquoise pool terrace. A state-of-the-art culinary kitchen is integrated seamlessly into the entertaining zone, fitted with premium Sub-Zero refrigeration, Wolf appliances, and a concealed secondary butler's scullery.\n\nThe master wing occupies the entire upper absolute harborfront wing, boasting a private parent's library, a vein-cut silver travertine ensuite with a bespoke freestanding tub, dual dressing quarters of custom white-oak joinery, and an expansive private terrace overlooking the sailing clubs.",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[0],
    inspections: [
      { date: "Saturday, June 20", time: "11:00 AM - 11:45 AM", timestamp: 1782042000000 },
      { date: "Wednesday, June 24", time: "1:00 PM - 1:45 PM", timestamp: 1782392400000 }
    ],
    highlights: [
      "Absolute deepwater frontage with prospective jetty privileges",
      "Custom 1,200-bottle subterranean temperature-controlled wine vault",
      "Wellness level featuring high-end Swedish sauna, steam space, and gymnasium",
      "Integrated Crestron smart home system with automated shade and lighting controls",
      "Curated gardens designed by master landscape architect Paul Bangay"
    ]
  },
  {
    id: "the-sky-garden",
    title: "The Sky Garden Penthouse",
    tagline: "Ultra-luxury high-density living wrapped in continuous garden terraces high above the harbor.",
    price: 12400000,
    priceFormatted: "$12,400,000",
    address: "Penthouse 48, 2-12 Young Street",
    suburb: "Circular Quay",
    type: "Penthouse",
    beds: 3,
    baths: 4,
    cars: 3,
    sqm: 485,
    featured: true,
    description: "Rising majestically above the geometric landscape of Circular Quay, The Sky Garden Penthouse delivers a masterclass in urban sophistication. Occupying the entire 48th level of 'The Pinnacle,' this masterpiece showcases 360-degree views encompassing the Opera House, Harbour Bridge, and botanical gardens through a continuous run of curved structural glass panels.\n\nCrafted by Danish interior designers, the residence celebrates natural materials: hand-scraped white-oak parquet flooring, raw industrial columns wrapped in hand-stitched tan leather, and custom brass borders marking transitions in floor finishes. Lush perimeter gardens designed by Wyer & Co flank the sweeping 150sqm terrace, incorporating multiple outdoor salons and a private marble plunge pool.\n\nEquipped with a secure lift vestibule, the layout splits into an extraordinary master suite with premium private dressing chambers and a brass-sheathed glass wall looking outward to the northern heads. This residence represents the absolute pinnacle of luxury pedestrian luxury, located moments from supreme fine dining.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[1],
    inspections: [
      { date: "Saturday, June 20", time: "12:30 PM - 1:15 PM", timestamp: 1782047400000 },
      { date: "Thursday, June 25", time: "5:30 PM - 6:15 PM", timestamp: 1782495000000 }
    ],
    highlights: [
      "Private 150sqm wrapped sky terrace with dynamic landscaping and plunge pool",
      "Private triple lock-up garages with adjacent private storeroom and chauffeur cell",
      "Polished vein-cut Calacatta Gold marble countertops and integrated premium bar",
      "Integrated voice-automated smart ecosystem controlling media, security, and climate"
    ]
  },
  {
    id: "the-provincial",
    title: "The Provincial Estate",
    tagline: "A masterful modern tribute to classic French provincial beauty and formal symmetric styling.",
    price: 15200000,
    priceFormatted: "$15,200,000",
    address: "18-22 Victoria Road",
    suburb: "Vaucluse",
    type: "Estate",
    beds: 6,
    baths: 7,
    cars: 6,
    sqm: 1450,
    featured: true,
    description: "Approached via a grand private driveway lined with century-old plane trees, The Provincial Estate is a timeless architectural heritage monument. Merging romantic European character with contemporary scale, the solid limestone residence stands as a bastion of architectural excellence over an immense absolute-level parcel.\n\nEnter through hand-forged dual iron doors into a breathtaking double-height reception hallway, detailed with a sweeping spiral staircase, custom chevron oak parquetry, and an exquisite vintage crystal chandelier. Elegant formal living and dinner salons showcase classical coffered ceilings, antique French marble fireplaces, and tall timber-frame French doors that frame views across the immaculate box-hedge parterre gardens.\n\nThe entertaining level includes a professional cinema room with tier-level seating, a billiard room with a custom wet bar, and a poolside summer pavilion equipped with an wood-fired pizza oven and complete outdoor culinary layout for 100+ guest receptions.",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[0],
    inspections: [
      { date: "Saturday, June 20", time: "2:00 PM - 2:45 PM", timestamp: 1782052800000 },
      { date: "Tuesday, June 23", time: "11:00 AM - 11:45 AM", timestamp: 1782306000000 }
    ],
    highlights: [
      "Magnificent symmetric master grounds featuring manicured parterre hedge gardens",
      "Gas-heated 18-meter swimming pool accompanied by an elegant cabana pavilion",
      "Private north-south championship-grade floodlit synthetic grass tennis court",
      "Independent 2-bedroom guest cottage with full kitchen and living quarters"
    ]
  },
  {
    id: "casa-del-sol",
    title: "Casa Del Sol",
    tagline: "A captivating Spanish-revival oasis featuring sun-faded arches, terracotta, and olive trees.",
    price: 8900000,
    priceFormatted: "$8,900,000",
    address: "7 Ocean Vista Path",
    suburb: "Palm Beach",
    type: "Villa",
    beds: 4,
    baths: 4,
    cars: 2,
    sqm: 620,
    featured: false,
    description: "Nestled upon the ridge of Palm Beach, Casa Del Sol couples authentic Mediterranean romance with relaxed coastal living. Built using traditional masonry, thick plaster walls, custom hand-carved wood lintels, and antique Moroccan roof tiles, the property offers a deeply private retreat enveloped by ancient olive trees and fragrant lavender rows.\n\nThe dual-level layout surrounds a central cobblestone dynamic courtyard anchored by a tiered stone fountain. Elegant arched steel doorways open out to connect the primary living spaces directly with the ocean-breeze views. Interiors feature elegant hand-waxed terracotta floor tiles, micro-cement bathrooms, exposed timber joists, and custom solid brass hardware.\n\nThe master suite is a masterclass in organic style, offering a custom masonry platform bed, an outdoor rain shower framed by terracotta tiles, and a sweeping private terrace overlooking the absolute surf break below.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[2],
    inspections: [
      { date: "Saturday, June 20", time: "10:00 AM - 10:45 AM", timestamp: 1782038400000 },
      { date: "Wednesday, June 24", time: "10:00 AM - 10:45 AM", timestamp: 1782381600000 }
    ],
    highlights: [
      "Sensational deep ocean-cliff panoramas with private direct trail to sandy beach",
      "Handmade Moroccan tilework and custom masonry arches throughout",
      "Central micro-climate courtyard with stone centerpiece fountain",
      "Heated plunge pool with panoramic ocean overlook"
    ]
  },
  {
    id: "bronte-breeze",
    title: "The Bronte Pavilions",
    tagline: "Ultra-modern coastal concrete volumes opening directly to sweeping pacific views.",
    price: 9800000,
    priceFormatted: "$9,800,000",
    address: "42 ocean Reef Terrace",
    suburb: "Bronte",
    type: "Residence",
    beds: 4,
    baths: 4,
    cars: 2,
    sqm: 450,
    featured: false,
    description: "Designed in sharp, brutalist lines contrasted with warm timber ceiling inlays, The Bronte Pavilions sets a benchmark in oceanfront prestige. A series of cantilevered concrete pavilions align towards the breaking shoreline, maximizing ocean sights while creating a deeply private vertical buffer.\n\nThe layout splits into a series of open split-levels. Polished terrazzo runs underfoot, connecting the state-of-the-art kitchen (seamless onyx quartz and high-end Gaggenau appliances) with deep, sun-drenched timber viewing decks. Custom pivot-system cedar screens filter breezes and natural light dynamically throughout the day.\n\nAn exquisite glass-bottom elevator connects all three levels including the basement level, which features a custom private sound recording studio and an absolute secure three-car garage bay.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[1],
    inspections: [
      { date: "Saturday, June 20", time: "1:45 PM - 2:30 PM", timestamp: 1782051900000 },
      { date: "Wednesday, June 24", time: "4:00 PM - 4:45 PM", timestamp: 1782403200000 }
    ],
    highlights: [
      "Panoramic absolute oceanfront with dynamic glass floor elevations",
      "Private interior glass lift connecting all levels seamlessly",
      "Custom acoustic-insulated sound studio or deluxe private media theater",
      "Automated custom exterior timber-baffeled solar tracking screens"
    ]
  },
  {
    id: "the-monolith",
    title: "The Monolith Residence",
    tagline: "An understated design statement in dark volcanic stone and hand-oxidized zinc.",
    price: 11200000,
    priceFormatted: "$11,200,000",
    address: "9 Belgrave Place",
    suburb: "Toorak",
    type: "Residence",
    beds: 4,
    baths: 5,
    cars: 4,
    sqm: 780,
    featured: false,
    description: "Rising in minimalist majesty in a premier Toorak cul-de-sac, The Monolith is a monument to materials. Built of dark vesicular basalt, oxidized steel panels, and dark-stained cedar fillets, the home presents a forbidding, private linear facade that breaks open inside to expose extremely luminous, warm, serene internal garden voids.\n\nThe ground floor revolves entirely about a massive internal atrium featuring water elements and a single mature Japanese maple. Living areas benefit from tall linear windows, dark solid oak flooring, and custom-designed blackened steel cabinetry with raw brass highlight pulls.\n\nThe deluxe master suite enjoys an immense dressing arena crafted from bespoke tobacco-toned timber veneer, a fireplace of custom-curved dark marble, and an expansive bathroom featuring twin monolith vanity blocks looking down onto a secluded, high-walled fern courtyard.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80"
    ],
    agent: AGENTS[2],
    inspections: [
      { date: "Saturday, June 20", time: "3:00 PM - 3:45 PM", timestamp: 1782056400000 },
      { date: "Friday, June 26", time: "1:00 PM - 1:45 PM", timestamp: 1782565200000 }
    ],
    highlights: [
      "Masterfully finished with premium hand-split volcanic stone slabs",
      "Japanese Zen courtyards featuring premium landscaping and water fountains",
      "Secure floor-mounted 4-car garage accessible via automated private entry lift",
      "Exclusive Toorak cul-de-sac location with absolute multi-tier security cameras"
    ]
  }
];

export const SUBURBS = [
  { name: "Point Piper", count: 1, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=500&q=80" },
  { name: "Circular Quay", count: 1, image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=500&q=80" },
  { name: "Vaucluse", count: 1, image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80" },
  { name: "Palm Beach", count: 1, image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=500&q=80" },
  { name: "Bronte", count: 1, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" },
  { name: "Toorak", count: 1, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=500&q=80" }
];
export const TYPES = ["Estate", "Apartment", "Penthouse", "Villa", "Residence"];
