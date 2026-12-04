// Centralized Sri Lankan tourism dataset used across Ceylora pages and components.
// All image assets resolve from the local /public directory for reliable, fast loading.

export const HERO_SLIDES = [
  {
    id: 'sigiriya',
    location: 'Cultural Triangle, Sri Lanka',
    titleLine1: 'Explore the Beauty of',
    highlight: 'Sri Lanka',
    subtitle:
      'From ancient sky-high citadels and misty emerald tea hills to golden palm-fringed shores, experience an island journey crafted with soul.',
    image: '/hero-sigiriya.jpg',
    accentCard1: { title: 'Nine Arch Bridge', subtitle: 'Ella Highlands', image: '/1.jpg' },
    accentCard2: { title: 'Mirissa Coast', subtitle: 'Southern Shore', image: '/9.jpg' },
  },
  {
    id: 'ella',
    location: 'Central Highlands, Sri Lanka',
    titleLine1: 'Journey Through Misty',
    highlight: 'Emerald Hills',
    subtitle:
      'Glide aboard iconic blue highland trains, wander centuries-old Ceylon tea estates, and breathe in the crisp mountain air of Ella and Nuwara Eliya.',
    image: '/7.jpg',
    accentCard1: { title: 'Sigiriya Fortress', subtitle: 'UNESCO Wonder', image: '/2.jpg' },
    accentCard2: { title: 'Galle Fort', subtitle: 'Dutch Heritage', image: '/3.jpg' },
  },
  {
    id: 'coast',
    location: 'Southern Riviera, Sri Lanka',
    titleLine1: 'Unwind Along Golden',
    highlight: 'Tropical Shores',
    subtitle:
      'Sail alongside blue whales in Mirissa, dive vibrant coral gardens, and watch timeless sunsets illuminate the historic ramparts of Galle Fort.',
    image: '/bentota-beach.jpg',
    accentCard1: { title: 'Kandy Sanctuary', subtitle: 'Sacred Heritage', image: '/4.jpg' },
    accentCard2: { title: 'Reef Diving', subtitle: 'Indian Ocean', image: '/12.jpg' },
  },
];

export const DESTINATIONS = [
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    subtitle: 'Ancient Lion Rock Fortress',
    region: 'Cultural Triangle',
    bestTime: 'Jan – Apr & Jul – Sep',
    duration: '1–2 Days',
    rating: 4.9,
    image: '/2.jpg',
    shortDesc:
      'A 5th-century royal rock citadel rising 200 meters above lush jungle, famed for sky gardens and ancient frescoes.',
    highlights: ['Lion Gate Terrace', 'Royal Water Gardens', 'Mirror Wall & Frescoes', 'Pidurangala Sunrise'],
  },
  {
    id: 'ella',
    name: 'Ella & Nine Arch Bridge',
    subtitle: 'Misty Mountain Rail Haven',
    region: 'Hill Country',
    bestTime: 'Jan – May',
    duration: '2–3 Days',
    rating: 4.9,
    image: '/1.jpg',
    shortDesc:
      'Cloud-wrapped peaks, roaring waterfalls, and the iconic colonial-era stone viaduct framed by emerald tea gardens.',
    highlights: ['Nine Arch Bridge Train', "Little Adam's Peak", 'Ella Rock Hike', 'Ravana Falls'],
  },
  {
    id: 'kandy',
    name: 'Kandy',
    subtitle: 'Sacred Cultural Capital',
    region: 'Cultural Triangle',
    bestTime: 'Dec – Apr',
    duration: '2 Days',
    rating: 4.8,
    image: '/4.jpg',
    shortDesc:
      'Home to the revered Temple of the Sacred Tooth Relic, serene lakeside walks, and vibrant Kandyan dance traditions.',
    highlights: ['Temple of the Tooth Relic', 'Peradeniya Royal Gardens', 'Kandy Lake Promenade', 'Cultural Dance Show'],
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    subtitle: 'Whale Watching & Palm Coves',
    region: 'Southern Coast',
    bestTime: 'Nov – Apr',
    duration: '2–3 Days',
    rating: 4.9,
    image: '/9.jpg',
    shortDesc:
      'Golden crescent beaches, iconic Coconut Tree Hill, and one of the best places on Earth to spot blue whales.',
    highlights: ['Coconut Tree Hill', 'Blue Whale Expedition', 'Parrot Rock Viewpoint', 'Secret Beach Cove'],
  },
  {
    id: 'galle',
    name: 'Galle Fort',
    subtitle: 'UNESCO Coastal Citadel',
    region: 'Southern Coast',
    bestTime: 'Dec – Apr',
    duration: '1–2 Days',
    rating: 4.9,
    image: '/3.jpg',
    shortDesc:
      'Cobblestone alleys, Dutch-colonial mansions, artisan boutiques, and sunset strolls beside the white lighthouse.',
    highlights: ['Galle Lighthouse Sunset', 'Dutch Rampart Walk', 'Historic Clock Tower', 'Boutique Cafés & Galleries'],
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    subtitle: 'Ceylon Tea Country Estates',
    region: 'Hill Country',
    bestTime: 'Feb – May',
    duration: '2 Days',
    rating: 4.8,
    image: '/6.jpg',
    shortDesc:
      'Cool highland valleys carpeted in manicured tea bushes, colonial bungalows, and scenic misty hiking trails.',
    highlights: ['Single-Estate Tea Tasting', 'Horton Plains & World’s End', 'Gregory Lake', 'Victoria Park'],
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    subtitle: 'Leopard & Elephant Wilderness',
    region: 'Wildlife & Wilds',
    bestTime: 'Feb – Jul',
    duration: '2 Days',
    rating: 4.9,
    image: '/yala-safari.jpg',
    shortDesc:
      'Sri Lanka’s premier wildlife sanctuary boasting the highest density of wild leopards alongside elephants and sloth bears.',
    highlights: ['Dawn 4x4 Leopard Safari', 'Wild Elephant Herds', 'Coastal Lagoon Birding', 'Luxury Tented Camps'],
  },
  {
    id: 'bentota',
    name: 'Bentota',
    subtitle: 'Lagoon & Luxury Beachfront',
    region: 'Southern Coast',
    bestTime: 'Nov – Apr',
    duration: '2–4 Days',
    rating: 4.8,
    image: '/bentota-beach.jpg',
    shortDesc:
      'Tranquil golden sands where the Bentota River meets the Indian Ocean, ideal for luxury retreats and river safaris.',
    highlights: ['Madu River Mangrove Safari', 'Lunuganga Bawa Estate', 'Sunset Beachfront Dining', 'Water Sports Lagoon'],
  },
  {
    id: 'colombo',
    name: 'Colombo',
    subtitle: 'Vibrant Cosmopolitan Gateway',
    region: 'Capital & Heritage',
    bestTime: 'Year-Round',
    duration: '1–2 Days',
    rating: 4.7,
    image: '/8.jpg',
    shortDesc:
      'A lively blend of modern skyline landmarks like Lotus Tower, historic colonial squares, and acclaimed Sri Lankan cuisine.',
    highlights: ['Colombo Lotus Tower', 'Galle Face Sunset', 'Gangaramaya Temple', 'Pettah Spice Markets'],
  },
];

export const ACTIVITIES = [
  {
    id: 'reef-diving',
    title: 'Coral Reef Scuba & Sea Turtle Dive',
    category: 'Water Sports',
    location: 'Hikkaduwa & Pigeon Island',
    duration: '3 Hours',
    difficulty: 'Beginner Friendly',
    price: 75,
    image: '/12.jpg',
    description:
      'Glide over vibrant coral gardens alongside hawksbill sea turtles and reef fish with PADI-certified Sri Lankan dive masters.',
  },
  {
    id: 'leopard-safari',
    title: 'Golden Hour 4x4 Leopard Safari',
    category: 'Wildlife',
    location: 'Yala National Park',
    duration: 'Half Day (5 hrs)',
    difficulty: 'Easy',
    price: 110,
    image: '/yala-safari.jpg',
    description:
      'Track elusive Sri Lankan leopards, elephants, and peacocks through untouched scrub jungle in a private open-top safari jeep.',
  },
  {
    id: 'scenic-train',
    title: 'Kandy to Ella Scenic Highland Train',
    category: 'Adventure',
    location: 'Central Highlands',
    duration: '6 Hours',
    difficulty: 'Easy',
    price: 45,
    image: '/1.jpg',
    description:
      'Experience one of the world’s most picturesque rail journeys winding past waterfalls, cloud forests, and Nine Arch Bridge.',
  },
  {
    id: 'tea-trail',
    title: 'Ceylon Tea Estate Walk & Master Tasting',
    category: 'Tea & Wellness',
    location: 'Nuwara Eliya',
    duration: '3.5 Hours',
    difficulty: 'Easy',
    price: 55,
    image: '/6.jpg',
    description:
      'Walk misty emerald terraces with estate planters, learn artisanal leaf plucking, and savor rare Silver Tips white tea.',
  },
  {
    id: 'sigiriya-climb',
    title: 'Sunrise Ascent of Sigiriya Rock Fortress',
    category: 'Heritage & Culture',
    location: 'Sigiriya',
    duration: '3 Hours',
    difficulty: 'Moderate',
    price: 65,
    image: '/2.jpg',
    description:
      'Beat the midday heat on an expert-guided historian climb through royal boulder gardens to the summit palace ruins.',
  },
  {
    id: 'galle-walk',
    title: 'Galle Fort Heritage & Architecture Walk',
    category: 'Heritage & Culture',
    location: 'Galle',
    duration: '2.5 Hours',
    difficulty: 'Easy',
    price: 40,
    image: '/11.jpg',
    description:
      'Uncover 400 years of maritime tales across bastions, the historic clock tower, spice warehouses, and hidden courtyard cafes.',
  },
  {
    id: 'mirissa-cove',
    title: 'Mirissa Blue Whale & Snorkel Charter',
    category: 'Water Sports',
    location: 'Mirissa Harbor',
    duration: '4.5 Hours',
    difficulty: 'Easy',
    price: 95,
    image: '/10.jpg',
    description:
      'Set sail into deep southern waters with marine naturalists for responsible blue whale watching followed by a turquoise cove swim.',
  },
  {
    id: 'kandy-heritage',
    title: 'Sacred Kandy Evening Ceremony & Arts',
    category: 'Heritage & Culture',
    location: 'Kandy',
    duration: '3 Hours',
    difficulty: 'Easy',
    price: 50,
    image: '/5.jpg',
    description:
      'Witness the rhythmic drumming of the evening Thevava ritual at the Temple of the Tooth and traditional Kandyan craftsmanship.',
  },
];

export const EXPERIENCES = [
  {
    id: 'highland-tea-ritual',
    tag: 'Highland Immersion',
    title: 'Mist, Aroma & Artisanal Ceylon Tea',
    location: 'Nuwara Eliya & Hatton',
    duration: 'Full Day Experience',
    image: '/7.jpg',
    description:
      'Step inside a heritage planter’s bungalow perched above endless emerald slopes. Walk among morning clouds with tea masters, hand-pluck tender shoots, and enjoy a private high-tea overlooking the valley.',
    inclusions: ['Private Planter-Guided Walk', 'Factory Heritage Tour', '5-Flight Rare Tea Tasting', 'Colonial High-Tea Lunch'],
  },
  {
    id: 'sacred-kandy-twilight',
    tag: 'Living Heritage',
    title: 'Twilight Drums of the Royal Citadel',
    location: 'Kandy & Cultural Triangle',
    duration: 'Evening Cultural Journey',
    image: '/4.jpg',
    description:
      'As oil lamps flicker along whitewashed temple walls, immerse yourself in Sri Lanka’s living Buddhist heritage. Accompanied by a cultural historian, explore ancient rituals, sacred architecture, and traditional Kandyan drumming.',
    inclusions: ['Cultural Historian Guide', 'Lotus Offering Ritual', 'Front-Row Cultural Performance', 'Lakeside Spice Dinner'],
  },
  {
    id: 'southern-riviera-sail',
    tag: 'Ocean & Coast',
    title: 'Private Catamaran & Turquoise Coves',
    location: 'Mirissa & Galle Coast',
    duration: 'Half or Full Day',
    image: '/10.jpg',
    description:
      'Drop anchor near Parrot Rock and untouched southern reefs. Snorkel with green sea turtles, paddleboard over glassy aquamarine shallows, and toast the golden Indian Ocean sunset from the deck.',
    inclusions: ['Private Yacht & Crew', 'Snorkel & Paddleboard Gear', 'Fresh Tropical Seafood Grill', 'Sunset Coastal Cruise'],
  },
  {
    id: 'wild-yala-glamping',
    tag: 'Wilderness Luxury',
    title: 'Lantern-Lit Luxury in Leopard Country',
    location: 'Yala National Park Buffer Zone',
    duration: '2 Nights Immersion',
    image: '/yala-safari.jpg',
    description:
      'Wake to jungle birdsong inside a refined canvas pavilion just minutes from Yala’s wilderness gates. Venture out with veteran wildlife trackers at dawn and dine beneath a canopy of stars.',
    inclusions: ['Two Private 4x4 Game Drives', 'Naturalist Wildlife Tracker', 'Bush Sundowners', 'Starlit Campfire Dining'],
  },
];

export const TOUR_PACKAGES = [
  {
    id: 'classic-ceylon',
    title: 'Classic Ceylon Grand Tour',
    category: 'Cultural',
    duration: '8 Days / 7 Nights',
    days: 8,
    price: 1290,
    rating: 4.9,
    reviews: 142,
    destinations: 'Sigiriya • Kandy • Ella • Galle',
    image: '/2.jpg',
    badge: 'Most Popular',
    summary:
      'The signature island circuit blending UNESCO ancient rock fortresses, sacred temples, misty train rides, and Dutch colonial charm.',
    itinerary: [
      'Day 1–2: Arrival & Sigiriya Lion Rock Fortress sunrise ascent',
      'Day 3–4: Kandy Temple of the Tooth & Royal Botanical Gardens',
      'Day 5–6: Scenic highland train to Ella & Nine Arch Bridge',
      'Day 7–8: Galle Fort sunset walk & coastal departure',
    ],
  },
  {
    id: 'emerald-honeymoon',
    title: 'Emerald Hills & Golden Shores Romance',
    category: 'Honeymoon',
    duration: '7 Days / 6 Nights',
    days: 7,
    price: 1650,
    rating: 5.0,
    reviews: 98,
    destinations: 'Nuwara Eliya • Ella • Mirissa • Bentota',
    image: '/bentota-beach.jpg',
    badge: 'Luxury Choice',
    summary:
      'Designed for couples seeking boutique tea-estate villas, private waterfall picnics, sunset sails, and barefoot beachfront serenity.',
    itinerary: [
      'Day 1–2: Boutique tea bungalow stay in misty Nuwara Eliya',
      'Day 3–4: Ella mountain views & private candlelit highland dinner',
      'Day 5–6: Mirissa sunset cruise & Bentota beachfront spa retreat',
      'Day 7: Leisurely oceanfront breakfast & private transfer',
    ],
  },
  {
    id: 'wild-island-safari',
    title: 'Wild Sri Lanka Safari & Coast',
    category: 'Wildlife',
    duration: '6 Days / 5 Nights',
    days: 6,
    price: 1180,
    rating: 4.9,
    reviews: 84,
    destinations: 'Yala • Udawalawe • Mirissa • Galle',
    image: '/yala-safari.jpg',
    badge: 'Eco Certified',
    summary:
      'An unforgettable expedition pairing Sri Lanka’s iconic Big Four—leopards, elephants, sloth bears, and blue whales.',
    itinerary: [
      'Day 1–2: Yala National Park dawn & dusk leopard safaris',
      'Day 3: Luxury bush camp & wilderness birding walk',
      'Day 4–5: Mirissa blue whale expedition & coral snorkeling',
      'Day 6: Historic Galle Fort exploration & transfer',
    ],
  },
  {
    id: 'highland-explorer',
    title: 'Misty Highlands & Tea Trails',
    category: 'Family',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 890,
    rating: 4.8,
    reviews: 76,
    destinations: 'Kandy • Nuwara Eliya • Ella',
    image: '/1.jpg',
    badge: 'Scenic Rail',
    summary:
      'Perfect for families and nature lovers wanting cool mountain air, gentle hikes, waterfalls, and Sri Lanka’s famous train ride.',
    itinerary: [
      'Day 1: Kandy lakeside arrival & cultural dance performance',
      'Day 2–3: Nuwara Eliya tea estate experience & strawberry farms',
      'Day 4: Iconic blue train to Ella & Nine Arch Bridge viewpoint',
      'Day 5: Little Adam’s Peak morning walk & return',
    ],
  },
  {
    id: 'southern-riviera-escape',
    title: 'Southern Riviera & Reef Escape',
    category: 'Luxury',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 1090,
    rating: 4.9,
    reviews: 63,
    destinations: 'Bentota • Galle Fort • Mirissa',
    image: '/3.jpg',
    badge: 'Beach & Reef',
    summary:
      'Sun-drenched coastal living with boutique heritage stays inside Galle Fort, coral reef diving, and serene golden lagoons.',
    itinerary: [
      'Day 1–2: Bentota lagoon retreat & Geoffrey Bawa architecture tour',
      'Day 3: Galle Fort boutique stay & sunset rampart walk',
      'Day 4: Mirissa Coconut Tree Hill & coral reef dive',
      'Day 5: Coastal spice brunch & airport transfer',
    ],
  },
  {
    id: 'island-odyssey',
    title: 'Complete Island Odyssey',
    category: 'Luxury',
    duration: '12 Days / 11 Nights',
    days: 12,
    price: 2390,
    rating: 5.0,
    reviews: 59,
    destinations: 'Colombo • Sigiriya • Kandy • Ella • Yala • Galle',
    image: '/10.jpg',
    badge: 'Signature',
    summary:
      'Our flagship private chauffeur-guided journey covering every iconic region of Sri Lanka in effortless five-star comfort.',
    itinerary: [
      'Day 1–3: Colombo skyline welcome & Sigiriya Cultural Triangle',
      'Day 4–6: Kandy heritage & Nuwara Eliya / Ella tea highlands',
      'Day 7–9: Yala luxury safari camp & wildlife tracking',
      'Day 10–12: Mirissa & Galle Fort coastal sanctuary finale',
    ],
  },
];

export const GALLERY_ITEMS = [
  { id: 1, title: 'Nine Arch Bridge at Dawn', location: 'Ella', category: 'Landscapes', image: '/1.jpg' },
  { id: 2, title: 'Sigiriya Lion Rock Sunrise', location: 'Matale District', category: 'Heritage', image: '/2.jpg' },
  { id: 3, title: 'Golden Hour at Galle Lighthouse', location: 'Galle Fort', category: 'Coastline', image: '/3.jpg' },
  { id: 4, title: 'Temple of the Sacred Tooth Relic', location: 'Kandy', category: 'Heritage', image: '/4.jpg' },
  { id: 5, title: 'Majestic Tusker at Dalada Maligawa', location: 'Kandy', category: 'Wildlife & Culture', image: '/5.jpg' },
  { id: 6, title: 'Morning Mist Over Tea Slopes', location: 'Nuwara Eliya', category: 'Landscapes', image: '/6.jpg' },
  { id: 7, title: 'Emerald Tea Country Horizon', location: 'Central Highlands', category: 'Landscapes', image: '/7.jpg' },
  { id: 8, title: 'Colombo Lotus Tower Skyline', location: 'Colombo', category: 'Heritage', image: '/8.jpg' },
  { id: 9, title: 'Coconut Tree Hill', location: 'Mirissa', category: 'Coastline', image: '/9.jpg' },
  { id: 10, title: 'Turquoise Shallows of Parrot Rock', location: 'Mirissa', category: 'Coastline', image: '/10.jpg' },
  { id: 11, title: 'Historic Galle Fort Clock Tower', location: 'Galle', category: 'Heritage', image: '/11.jpg' },
  { id: 12, title: 'Reef Dive with Sea Turtles', location: 'Southern Coast', category: 'Wildlife & Culture', image: '/12.jpg' },
  { id: 13, title: 'Wilderness of Yala National Park', location: 'Yala', category: 'Wildlife & Culture', image: '/yala-safari.jpg' },
  { id: 14, title: 'Bentota Sunset Palms', location: 'Bentota', category: 'Coastline', image: '/bentota-beach.jpg' },
];

export const BLOG_POSTS = [
  {
    id: 'kandy-to-ella-train-guide',
    title: 'The Ultimate Guide to Sri Lanka’s Iconic Kandy to Ella Train',
    category: 'Travel Guides',
    date: 'October 14, 2026',
    readTime: '6 min read',
    author: 'Nadeesha Perera',
    image: '/1.jpg',
    excerpt:
      'Everything you need to know about booking observation seats, the most photogenic stretches past tea estates, and timing your arrival at Nine Arch Bridge.',
    content: [
      'Winding gently through cloud-draped mountains and terraced Ceylon tea gardens, the blue train from Kandy to Ella is widely celebrated as one of the most breathtaking rail journeys in the world.',
      'For the clearest highland vistas, board the morning departure from Kandy or Nanu Oya. The final two hours between Haputale and Ella reveal dramatic valleys, waterfalls, and stone viaducts carved into emerald hillsides.',
      'Ceylora arranges reserved first- and second-class seats ahead of time while your private chauffeur transports your luggage directly to your Ella boutique hotel—allowing you to travel completely light and carefree.',
    ],
  },
  {
    id: 'best-time-to-visit-sri-lanka',
    title: 'When to Visit Sri Lanka: A Region-by-Region Seasonal Calendar',
    category: 'Planning Tips',
    date: 'September 28, 2026',
    readTime: '5 min read',
    author: 'Kavinda Silva',
    image: '/9.jpg',
    excerpt:
      'Because Sri Lanka enjoys two distinct monsoon patterns, sunshine is always waiting somewhere on the island. Here is how to match your month to the ideal coast.',
    content: [
      'One of Sri Lanka’s greatest gifts to travelers is its year-round appeal. From December to April, the South and West coasts—including Galle, Bentota, and Mirissa—bask in calm turquoise seas and golden sunsets.',
      'From May through September, the Cultural Triangle and East Coast shine under clear blue skies, making it ideal for climbing Sigiriya and exploring untouched lagoons.',
      'Meanwhile, the Central Highlands remain refreshingly cool year-round, rewarding early-morning hikers with crisp mountain air and drifting valley mist.',
    ],
  },
  {
    id: 'galle-fort-hidden-gems',
    title: '48 Hours Inside Galle Fort: Heritage, Spice Cafés & Sunset Ramparts',
    category: 'Culture & Heritage',
    date: 'September 10, 2026',
    readTime: '4 min read',
    author: 'Ananya Fernando',
    image: '/3.jpg',
    excerpt:
      'Wander beyond the lighthouse to discover artisan jewelers, restored 17th-century courtyards, and the finest hopper breakfasts inside this living UNESCO citadel.',
    content: [
      'Built by the Portuguese and fortified by the Dutch in the 17th century, Galle Fort is far more than a museum—it is a vibrant coastal neighborhood full of boutique ateliers, fragrant spice kitchens, and ocean breezes.',
      'Begin your morning with freshly brewed Ceylon coffee on Pedlar Street before the day warms, then visit the historic Clock Tower and Dutch Reformed Church.',
      'As late afternoon arrives, join locals along Flag Rock and the Galle Lighthouse ramparts to watch the Indian Ocean glow in amber and rose.',
    ],
  },
  {
    id: 'sustainable-wildlife-yala',
    title: 'Responsible Safari Etiquette in Yala’s Leopard Country',
    category: 'Wildlife & Eco',
    date: 'August 22, 2026',
    readTime: '5 min read',
    author: 'Dinesh Jayawardena',
    image: '/yala-safari.jpg',
    excerpt:
      'How choosing certified eco-trackers and quieter park blocks creates deeper, more respectful encounters with Sri Lanka’s wild elephants and leopards.',
    content: [
      'Yala National Park shelters one of the highest densities of wild leopards anywhere on Earth, alongside herds of Asian elephants, painted storks, and elusive sloth bears.',
      'True wildlife luxury means patience, silence, and respect for animal habitats. Ceylora partners exclusively with conservation-trained naturalists who avoid crowded junctions and explore quieter scenic zones.',
      'By timing drives for first light and late golden hour, travelers enjoy unhurried sightings while supporting local wildlife preservation initiatives.',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Eleanor Vance',
    origin: 'London, United Kingdom',
    trip: 'Classic Ceylon Grand Tour',
    quote:
      'Ceylora transformed our dream of Sri Lanka into pure magic. Watching sunrise over Sigiriya and taking the blue train to Ella felt effortless from start to finish.',
  },
  {
    id: 2,
    name: 'Marcus & Sofia Lindqvist',
    origin: 'Stockholm, Sweden',
    trip: 'Emerald Hills Honeymoon',
    quote:
      'Every boutique tea bungalow, private beach dinner, and local story was curated with genuine warmth. Easily the finest travel company we have ever booked with.',
  },
  {
    id: 3,
    name: 'Dr. Kenji Takahashi',
    origin: 'Tokyo, Japan',
    trip: 'Wild Sri Lanka Safari & Coast',
    quote:
      'Our naturalist guide in Yala spotted two leopards away from any crowds, and our Mirissa reef dive was unforgettable. Impeccable organization and hospitality.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Rohan Wijesekera',
    role: 'Founder & Chief Journey Designer',
    experience: '16 Years in Luxury Travel',
    bio: 'Born in Kandy, Rohan founded Ceylora to share Sri Lanka’s authentic heritage, tea country, and hidden coastal sanctuaries with discerning global travelers.',
    image: '/4.jpg',
  },
  {
    name: 'Nadeesha Perera',
    role: 'Head of Cultural & Highland Experiences',
    experience: '11 Years Curating Routes',
    bio: 'An architectural historian and tea connoisseur who crafts bespoke routes linking ancient citadels, artisan studios, and colonial hill estates.',
    image: '/6.jpg',
  },
  {
    name: 'Dinesh Jayawardena',
    role: 'Lead Wildlife Naturalist & Eco Director',
    experience: '14 Years in Conservation',
    bio: 'Certified wildlife tracker dedicated to ethical leopard safaris, marine conservation in Mirissa, and carbon-conscious island travel.',
    image: '/yala-safari.jpg',
  },
];
