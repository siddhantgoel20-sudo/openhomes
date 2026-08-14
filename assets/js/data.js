/* ============================================================
   OPEN HOMES: CONTENT FILE
   ------------------------------------------------------------
   This is the ONLY file you need to edit to:
     • change contact details or social links
     • change package prices and specifications
     • add / edit / remove projects
     • add / edit / remove Design Library entries

   Rules:
     • Keep the quotes and commas exactly as they are.
     • To hide something without deleting it, set  active:false
     • Leave a field as ""  (empty) and it will not be displayed.
       Never write "TBD" or "Coming soon". Just leave it empty.
   ============================================================ */

/* ---------------------------------------------------------
   1. SITE CONFIG: contact details, socials, service area
   --------------------------------------------------------- */
const SITE = {
  brand: "Open Homes",
  tagline: "Beautiful Homes. Built Openly.",

  // ⚠️ REPLACE THESE WITH REAL DETAILS BEFORE LAUNCH
  phone:        "+91 00000 00000",
  phoneLink:    "+910000000000",          // digits only, with country code
  whatsapp:     "910000000000",           // digits only, no + sign
  email:        "hello@openhomes.co.in",

  serviceArea:  "Ghaziabad and selected parts of Delhi NCR",
  hours:        "Mon–Sat, 10:00–19:00 IST",

  // Leave any social as "" to hide it
  instagram: "",
  pinterest: "",
  linkedin:  "",

  // Paste your Google Apps Script Web App URL here (see docs/form-setup.md)
  formEndpoint: "",

  // Portrait images. Replace the file in /assets/img/ keeping the same name.
  images: {
    founderGaurav:   "/assets/img/founder-gaurav.jpg",
    founderSiddhant: "/assets/img/founder-siddhant.jpg"
  }
};

/* ---------------------------------------------------------
   1b. HOMEPAGE SHOWCASE: the fading images in the hero
   ---------------------------------------------------------
   Drop your photo into /assets/img/ using the SAME filename
   and it appears automatically. No code change needed.
   Recommended size: 1600 x 1066 px (landscape, 3:2).
   --------------------------------------------------------- */
const SHOWCASE = [
  {
    image:   "/assets/img/showcase-1.jpg",
    caption: "Double-height villa design and execution",
    alt:     "Double-height villa entrance with mezzanine gallery and chandelier"
  },
  {
    image:   "/assets/img/showcase-2.jpg",
    caption: "Rooftop party deck, executed at 50% of supplier-quoted cost",
    alt:     "Rooftop party deck with glass pergola and jacuzzi"
  },
  {
    image:   "/assets/img/showcase-3.jpg",
    caption: "Fully automated high-end bathroom fittings, imported from Dubai",
    alt:     "Marble bathroom with imported automated fittings and whirlpool bath"
  },
  {
    image:   "/assets/img/showcase-4.jpg",
    caption: "Elevator installed in a G+2 villa, opening onto the roof",
    alt:     "Glass capsule elevator rising through a slatted timber ceiling"
  }
];

/* ---------------------------------------------------------
   2. PACKAGES
   --------------------------------------------------------- */
const PACKAGES = [
  {
    active: true,
    featured: false,
    name: "Standard",
    price: "₹1,500 – 2,000",
    basis: "per sq. ft. of carpet area",
    positioning: "A high-quality, end-to-end interior package for homeowners who want a distinctive home without unnecessary luxury expenditure.",
    specs: [
      "Layout review and space planning",
      "Vitrified tile flooring to living, dining and kitchen",
      "Laminate flooring to bedrooms",
      "Modular kitchen with laminate shutters and soft-close hardware",
      "Modular wardrobes to all bedrooms",
      "POP false ceiling with concealed cove lighting",
      "Acrylic emulsion paint throughout",
      "Bathroom tiling and standard-range CP fittings",
      "TV unit and entrance foyer detailing",
      "Electrical and plumbing coordination",
      "Indicative timeline: 8–10 weeks"
    ]
  },
  {
    active: true,
    featured: true,
    name: "Premium",
    price: "₹2,000 – 3,000",
    basis: "per sq. ft. of carpet area",
    positioning: "Upgraded materials, greater detailing and deeper customization for homeowners looking for a noticeably premium finish.",
    specs: [
      "Detailed layout study, including minor civil interventions",
      "Large-format vitrified or marble-effect tiling",
      "Engineered wood flooring to bedrooms",
      "Modular kitchen with premium shutters, imported hardware and tall units",
      "Fluted, panelled or profile-shutter wardrobes",
      "Gypsum false ceiling with designed profiles and layered lighting",
      "Luxury emulsion, plus feature wall treatment",
      "Bathrooms with rain shower, frameless glass, backlit mirror and vanity",
      "Custom TV and feature wall joinery",
      "Wall panelling to living and master bedroom",
      "Smart switches and dimming control",
      "3D visualisation and technical drawings included",
      "Indicative timeline: 10–14 weeks"
    ]
  },
  {
    active: true,
    featured: false,
    name: "Luxury",
    price: "₹4,000+",
    basis: "per sq. ft. of carpet area",
    positioning: "High-end materials, specialist design elements, imported options and extensive customization for statement homes.",
    specs: [
      "Full spatial redesign, including structural interventions where feasible",
      "Imported marble or natural stone to primary areas",
      "Solid wood or herringbone parquet to bedrooms",
      "Bespoke kitchen in lacquer or veneer, with integrated appliances",
      "Floor-to-ceiling bespoke joinery and walk-in wardrobes",
      "Coffered, cove and multi-level ceiling design",
      "Designer finishes: texture, veneer, stone cladding and wallpaper",
      "Bathrooms with imported sanitaryware and a freestanding tub or wellness fittings",
      "Imported and specialist decorative lighting",
      "Motorised curtains and home automation integration",
      "Lifestyle spaces: bar, home theatre, gym or study",
      "Dedicated project manager on site",
      "Indicative timeline: 14–20 weeks"
    ]
  },
  {
    active: true,
    featured: false,
    name: "Custom",
    price: "₹20,000",
    basis: "per week, design and consultancy",
    positioning: "A project-specific solution for villas, major renovations, imported installations and homes that do not fit within a predetermined scope.",
    specs: [
      "Intensive design and consultancy engagement, billed weekly",
      "Site study, spatial planning and Vaastu review",
      "3D visualisation, mood boards and technical drawing set",
      "Material and finish specification across investment levels",
      "Global sourcing across India, China, Dubai and Europe",
      "Supplier identification, quotation and customization management",
      "Bill of quantities and vendor comparison",
      "Craftsman and specialist fabricator coordination",
      "Structural and civil change planning",
      "Execution cost quoted separately, once scope is finalised",
      "Indicative timeline: dependent on scope"
    ]
  }
];

/* ---------------------------------------------------------
   3. OUR WORK
   ---------------------------------------------------------
   Each entry is ONE piece of executed work: a room, a wall,
   a deck, a kitchen. Not a whole project.

   Only add work you have actually completed.
   status: "Completed" | "In progress"

   To add a piece of work, copy one block from { to }, paste it
   below, and edit the values. Name the photo work-{slug}.jpg
   and drop it into /assets/img/.
   --------------------------------------------------------- */
const WORKS = [
  {
    active: true,
    featured: true,
    slug: "double-height-living",
    title: "Double-height living space",
    space: "Living room",
    homeType: "Villa",
    location: "Ghaziabad",
    status: "Completed",
    image: "/assets/img/work-double-height-living.jpg",
    imageAlt: "Double-height living room in ivory and gold, with full-height drapery and crystal chandelier",
    summary: "A double-height living volume designed in ivory and gold, built around the full height of the room rather than fighting it.",
    details: [
      "Double-height volume retained and emphasised",
      "Floor-to-ceiling drapery on a concealed track",
      "Layered cove ceiling with recessed and linear lighting",
      "Crystal drop chandelier scaled to the full height",
      "Marble-effect wall panelling with brass inlay",
      "Framed feature artwork at mezzanine level"
    ]
  },
  {
    active: true,
    featured: true,
    slug: "bar-lounge",
    title: "Bar and mezzanine lounge",
    space: "Bar",
    homeType: "Villa",
    location: "Ghaziabad",
    status: "Completed",
    image: "/assets/img/work-bar-lounge.jpg",
    imageAlt: "Backlit wooden bar unit with lounge seating on a wooden floor",
    summary: "A bar and lounge set on a wooden deck floor, overlooking the double-height living space below.",
    details: [
      "Full-height backlit bar unit in dark wood",
      "Engineered wood flooring laid as a raised deck",
      "Glass balustrade overlooking the living volume",
      "Live-edge resin table top",
      "Woven lounge seating around a low centre table",
      "Cove and linear ceiling lighting"
    ]
  },
  {
    active: true,
    featured: true,
    slug: "party-deck",
    title: "Open-air party deck",
    space: "Terrace",
    homeType: "Villa",
    location: "Ghaziabad",
    status: "Completed",
    image: "/assets/img/work-party-deck.jpg",
    imageAlt: "Rooftop deck with glass enclosure, jacuzzi and terrace garden",
    summary: "A rooftop deck with wooden flooring, a working jacuzzi and a planted terrace garden, enclosed in glass.",
    details: [
      "Wooden deck flooring to the enclosed area",
      "Working jacuzzi, plumbed and powered",
      "Glass enclosure with sliding access",
      "Steel pergola over the deck",
      "Terrace garden with planters and climbers",
      "Executed at 50% of supplier-quoted cost"
    ]
  },
  {
    active: true,
    featured: false,
    slug: "kitchen-3bhk",
    title: "Kitchen reworked to an open format",
    space: "Kitchen",
    homeType: "3BHK apartment",
    location: "Ghaziabad",
    status: "Completed",
    image: "/assets/img/work-kitchen-3bhk.jpg",
    imageAlt: "Compact kitchen with maroon and white high-gloss shutters and a granite counter",
    summary: "A compact kitchen in a 3BHK, replanned into an open format that freed up wall space for a full-height refrigerator.",
    details: [
      "Layout replanned to an open format",
      "Wall run reworked to take a full-height refrigerator",
      "Maroon and white high-gloss shutters",
      "Granite counter with an undermount sink",
      "Peninsula counter added for prep and serving",
      "False ceiling with recessed and linear lighting"
    ]
  },
  {
    active: true,
    featured: false,
    slug: "hall-3bhk",
    title: "Hall and dining for a 3BHK",
    space: "Living room",
    homeType: "3BHK apartment",
    location: "Ghaziabad",
    status: "Completed",
    image: "/assets/img/work-hall-3bhk.jpg",
    imageAlt: "Living and dining area with a layered false ceiling and wooden television panelling",
    summary: "A combined hall and dining area finished with wooden joinery, a designed false ceiling and coordinated lighting.",
    details: [
      "Layered POP false ceiling across hall and dining",
      "Wooden television panelling and storage",
      "Recessed spots with a central chandelier",
      "Textured wall finish",
      "Hall and dining zoned as one connected space"
    ]
  }
];

/* ---------------------------------------------------------
   4. DESIGN LIBRARY
   ---------------------------------------------------------
   status: "Reference" | "Concept" | "Executed"
   Only categories that contain an active entry are displayed.
   --------------------------------------------------------- */
const DESIGNS = [
  {
    active: true,
    featured: false,
    slug: "fluted-panel-living",
    title: "Fluted Panel Living Wall",
    space: "Living Rooms",
    style: "Contemporary",
    homeType: "2BHK, 3BHK",
    package: "Premium",
    materials: ["Fluted MDF with veneer", "Concealed LED", "Brushed metal trim"],
    sourcing: "India, custom fabrication",
    status: "Executed",
    image: "/assets/img/design-fluted-panel-living.jpg",
    imageAlt: "Fluted panel living wall",
    description: "A full-height fluted panel behind the television, with a recessed lighting channel that washes the texture at night.",
    adaptable: ["Panel width and depth", "Veneer or paint finish", "Integrated storage or open shelving"],
    relatedProject: "hall-3bhk"
  },
  {
    active: true,
    featured: false,
    slug: "open-kitchen-island",
    title: "Open Kitchen with Island",
    space: "Kitchens",
    style: "Modern",
    homeType: "3BHK, 4BHK, Villa",
    package: "Premium",
    materials: ["Quartz worktop", "Lacquer shutters", "Soft-close hardware"],
    sourcing: "India for fabrication, Europe for appliances",
    status: "Concept",
    image: "/assets/img/design-open-kitchen-island.jpg",
    imageAlt: "Open kitchen with island",
    description: "A kitchen opened into the dining area with an island that carries the hob, storage and informal seating.",
    adaptable: ["Island size and orientation", "Worktop material", "Appliance specification"],
    relatedProject: ""
  }
];
