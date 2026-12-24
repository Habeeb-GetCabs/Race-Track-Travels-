/**
 * Central site configuration and editable content for RACE TRACK TRAVELS.
 * Update contact numbers, descriptions, fleet entries, and destinations here.
 */

export const SITE_CONFIG = {
  brandName: 'RACE TRACK TRAVELS',
  city: 'Coimbatore',
  region: 'Tamil Nadu',
  locationLabel: 'Coimbatore, Tamil Nadu',
  phoneDisplay: '+91 90801 28297',
  phoneDigits: '919080128297',
  telHref: 'tel:+919080128297',
  whatsappBaseUrl: 'https://wa.me/919080128297',
  heroImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1800&q=85',
  destinationsBannerImage: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Services', href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Book', href: '#booking' },
] as const;

export type VehicleOption = 'Sedan' | 'SUV' | 'Innova' | 'Innova Crysta';

export type TripTypeOption =
  | 'Local Taxi'
  | 'Outstation Taxi'
  | 'One-Way Drop'
  | 'Round-Trip Journey'
  | 'Airport Transfer'
  | 'Hill-Station Trip'
  | 'Holiday & Sightseeing Tour';

export interface FleetVehicle {
  id: string;
  name: VehicleOption;
  category: string;
  passengers: string;
  luggage: string;
  summary: string;
  idealFor: string;
  image: string;
  imageAlt: string;
}

export const FLEET_VEHICLES: FleetVehicle[] = [
  {
    id: 'sedan',
    name: 'Sedan',
    category: 'Executive Comfort',
    passengers: 'Up to 4 passengers',
    luggage: '2–3 standard bags',
    summary:
      'Refined city and highway saloon engineered for smooth rides, quiet cabin insulation, and effortless maneuverability.',
    idealFor: 'Airport transfers, corporate travel, solo & couple trips',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Pearl white executive sedan from the Race Track Travels fleet in Coimbatore',
  },
  {
    id: 'suv',
    name: 'SUV',
    category: 'All-Road Touring',
    passengers: 'Up to 6 passengers',
    luggage: '3–4 bags',
    summary:
      'Commanding road stance, generous ground clearance, and composed suspension built for long highways and ghat climbs.',
    idealFor: 'Family outstation journeys, hill-station ascents, weekend getaways',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Metallic dark grey touring SUV from the Race Track Travels fleet',
  },
  {
    id: 'innova',
    name: 'Innova',
    category: 'Spacious Group Cruiser',
    passengers: 'Up to 7 passengers',
    luggage: '4–5 bags',
    summary:
      'Trusted long-distance touring MPV offering balanced legroom, dependable rear air-conditioning, and relaxed highway cruising.',
    idealFor: 'Family holidays, group pilgrimages, multi-day South India tours',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Champagne silver Innova multi-purpose touring vehicle parked in a dark slate courtyard',
  },
  {
    id: 'innova-crysta',
    name: 'Innova Crysta',
    category: 'Flagship Chauffeur MPV',
    passengers: 'Up to 7 passengers',
    luggage: '4–5 bags',
    summary:
      'Our premier touring cabin with elevated interior finish, cushioned seating, and hushed ride comfort for discerning travellers.',
    idealFor: 'Executive delegations, luxury hill retreats, VIP airport pickups',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Obsidian black flagship Innova Crysta MPV parked under a warm gold-lit hotel portico',
  },
];

export interface TravelService {
  number: string;
  title: string;
  tripType: TripTypeOption;
  description: string;
  detail: string;
  featured?: boolean;
}

export const TRAVEL_SERVICES: TravelService[] = [
  {
    number: '01',
    title: 'Local Taxi Service',
    tripType: 'Local Taxi',
    description:
      'Prompt point-to-point pickups across Coimbatore for business appointments, hospital visits, shopping runs, and personal errands.',
    detail: 'Citywide pickup · Flexible waiting · Direct quotation',
    featured: true,
  },
  {
    number: '02',
    title: 'Outstation Taxi',
    tripType: 'Outstation Taxi',
    description:
      'Reliable intercity travel connecting Coimbatore to major commercial hubs, heritage towns, and coastal destinations across South India.',
    detail: 'Tamil Nadu · Kerala · Karnataka',
  },
  {
    number: '03',
    title: 'One-Way Drops',
    tripType: 'One-Way Drop',
    description:
      'Convenient single-leg intercity drop transfers when you do not require a return vehicle—tailored directly to your route.',
    detail: 'Door-to-door · Route quote',
  },
  {
    number: '04',
    title: 'Round-Trip Journeys',
    tripType: 'Round-Trip Journey',
    description:
      'Dedicated vehicle and chauffeur retained for the full duration of your itinerary, ideal for family events and multi-stop business schedules.',
    detail: 'Single-day & multi-day plans',
  },
  {
    number: '05',
    title: 'Airport Transfers',
    tripType: 'Airport Transfer',
    description:
      'Punctual departures and arrivals for Coimbatore International Airport as well as connecting transfers to Kochi, Bengaluru, and Madurai airports.',
    detail: 'Timely pickups · Flight-schedule aligned',
    featured: true,
  },
  {
    number: '06',
    title: 'Hill-Station Trips',
    tripType: 'Hill-Station Trip',
    description:
      'Composed ghat-road driving to Ooty, Coonoor, Kodaikanal, Munnar, Valparai, and Yercaud with well-maintained vehicles suited for mountain climbs.',
    detail: 'Experienced hill drivers · Scenic halts',
  },
  {
    number: '07',
    title: 'Holiday & Sightseeing Tours',
    tripType: 'Holiday & Sightseeing Tour',
    description:
      'Custom private itineraries covering temples, wildlife corridors, tea estates, and heritage circuits planned around your family’s pace.',
    detail: 'Private itinerary · Custom schedule',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Professional Drivers',
    description:
      'Courteous, route-experienced chauffeurs who prioritize safe highway cruising, calm ghat handling, and respectful hospitality.',
  },
  {
    number: '02',
    title: 'Comfortable Vehicles',
    description:
      'Clean, well-maintained sedans, SUVs, and executive MPVs kept ready with working air-conditioning and uncluttered interiors for every journey.',
  },
  {
    number: '03',
    title: 'Reliable Service',
    description:
      'Punctual pickups coordinated directly over call or WhatsApp, ensuring clear communication before your chauffeur reaches your gate.',
  },
  {
    number: '04',
    title: 'Transparent Quotations',
    description:
      'Clear, upfront trip quotations shared before confirmation—covering route expectations, vehicle selection, and applicable extras plainly.',
  },
];

export interface Destination {
  name: string;
  region: string;
  approxDistance: string;
  category: string;
  suggestedTripType: TripTypeOption;
}

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    name: 'Ooty & Coonoor',
    region: 'Nilgiris, Tamil Nadu',
    approxDistance: '~85 km',
    category: 'Hill Station',
    suggestedTripType: 'Hill-Station Trip',
  },
  {
    name: 'Kodaikanal',
    region: 'Dindigul, Tamil Nadu',
    approxDistance: '~175 km',
    category: 'Hill Station',
    suggestedTripType: 'Hill-Station Trip',
  },
  {
    name: 'Munnar',
    region: 'Idukki, Kerala',
    approxDistance: '~160 km',
    category: 'Tea Estates',
    suggestedTripType: 'Holiday & Sightseeing Tour',
  },
  {
    name: 'Valparai',
    region: 'Anamalai Hills, Tamil Nadu',
    approxDistance: '~110 km',
    category: 'Hill Station',
    suggestedTripType: 'Hill-Station Trip',
  },
  {
    name: 'Isha Yoga Center (Adiyogi)',
    region: 'Velliangiri Foothills',
    approxDistance: '~30 km',
    category: 'Local Sightseeing',
    suggestedTripType: 'Local Taxi',
  },
  {
    name: 'Kochi & Cochin Airport',
    region: 'Ernakulam, Kerala',
    approxDistance: '~190 km',
    category: 'Airport & City',
    suggestedTripType: 'Airport Transfer',
  },
  {
    name: 'Madurai',
    region: 'Tamil Nadu',
    approxDistance: '~215 km',
    category: 'Heritage & Temple',
    suggestedTripType: 'Outstation Taxi',
  },
  {
    name: 'Mysuru',
    region: 'Karnataka',
    approxDistance: '~205 km',
    category: 'Royal Heritage',
    suggestedTripType: 'Holiday & Sightseeing Tour',
  },
  {
    name: 'Bengaluru',
    region: 'Karnataka',
    approxDistance: '~365 km',
    category: 'Intercity & Airport',
    suggestedTripType: 'One-Way Drop',
  },
  {
    name: 'Yercaud',
    region: 'Salem, Tamil Nadu',
    approxDistance: '~190 km',
    category: 'Hill Station',
    suggestedTripType: 'Hill-Station Trip',
  },
  {
    name: 'Palakkad',
    region: 'Kerala',
    approxDistance: '~55 km',
    category: 'Interstate Drop',
    suggestedTripType: 'One-Way Drop',
  },
  {
    name: 'Tiruppur & Erode',
    region: 'Kongu Region, Tamil Nadu',
    approxDistance: '~55–100 km',
    category: 'Business Corridor',
    suggestedTripType: 'Round-Trip Journey',
  },
];

export const TRIP_TYPE_OPTIONS: TripTypeOption[] = [
  'Local Taxi',
  'Outstation Taxi',
  'One-Way Drop',
  'Round-Trip Journey',
  'Airport Transfer',
  'Hill-Station Trip',
  'Holiday & Sightseeing Tour',
];

export const VEHICLE_OPTIONS: VehicleOption[] = [
  'Sedan',
  'SUV',
  'Innova',
  'Innova Crysta',
];
