import { DealershipSettings, FaqItem, GalleryItem, VehicleModel } from '../types';

const publicAsset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const HERO_SHOWROOM_IMAGE = publicAsset(
  '/src/assets/images/hero_arena_showroom_1798188754417.jpg'
);
export const SERVICE_WORKSHOP_IMAGE = publicAsset(
  '/src/assets/images/service_workshop_bay_1798188753535.jpg'
);
export const ARENA_LOGO_IMAGE = publicAsset('/assets/aistudio/Logo_474c86d1.jfif');

export const DEFAULT_SETTINGS: DealershipSettings = {
  dealershipName: 'Reddy & Reddy Motors',
  legalName: 'REDDY & REDDY MOTORS',
  tradeName: 'REDDY & REDDY MOTORS',
  constitution: 'Partnership',
  brandSubtitle: 'Authorized Maruti Suzuki ARENA Dealership',
  showroomAddressLine1: '5-126, VATLURU, Pedapadu Mandal, Old NH-5 Road',
  showroomAddressLine2: 'Eluru, West Godavari',
  showroomCityStatePin: 'Andhra Pradesh – 534007',
  showroomLandmark: "Beside Sir C.R. Reddy Women's College, Vatluru",
  registeredAddressLine1: '11/43/4TO, 1-TOWN, YEDURI VARI STREET',
  registeredAddressLine2: 'VIJAYAWADA, Krishna',
  registeredCityStatePin: 'Andhra Pradesh – 520008',
  salesPhone: '9848655545',
  servicePhone: '9848655545',
  whatsappNumber: '9133377574',
  email: 'rrmotors.elr@gmail.com',
  googleMapsUrl: 'https://share.google/5SKtZ8yMUZg2R6nLp',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Reddy+%26+Reddy+Motors+Vatluru+Old+NH-5+Road+Eluru+Andhra+Pradesh+534007&output=embed',
  showroomHours: 'Mon – Sun: 9:00 AM – 7:30 PM (Confirm holiday hours)',
  serviceHours: 'Mon – Sat: 9:00 AM – 6:30 PM (Confirm Sunday availability)',
  contactVerificationNote:
    'Sales, service, WhatsApp, and email details are editable from Dealer Admin. Please confirm showroom timings prior to visiting.',
  defaultWhatsappMessage:
    'Hello Reddy & Reddy Motors, I am interested in purchasing a Maruti Suzuki car. Please share the available models and on-road prices.',
};

export const DEFAULT_VEHICLES: VehicleModel[] = [
  {
    slug: 'brezza',
    name: 'Maruti Suzuki Brezza',
    shortName: 'Brezza',
    bodyStyle: 'SUV',
    tagline: 'Confident compact SUV built for city commutes and highway drives.',
    description:
      'A bold, spacious 5-seater compact SUV offering upright road presence, practical cabin ergonomics, and versatile petrol and CNG powertrain choices for families across Eluru and West Godavari.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '6-Speed Automatic'],
    seatingCapacity: '5 Seater',
    engineSummary: '1,462 cc K-Series (Petrol / CNG)*',
    startingPriceDisplay: '₹7.55 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current variant stock & delivery schedule at showroom.',
    keyFeatures: [
      'Upright compact SUV stance with generous ground clearance',
      'Spacious 5-seat cabin suitable for daily and highway travel',
      'Petrol and factory-fitted S-CNG fuel options (variant dependent)',
      'Manual and automatic transmission choices',
    ],
    imageUrl: publicAsset('/assets/cars/brezza.jpg'),
    colorSwatches: [
      { name: 'Exuberant Blue', hex: '#1B3B96', accentHex: '#2B59C3' },
      { name: 'Pearl Arctic White', hex: '#E6EAF0', accentHex: '#FFFFFF' },
      { name: 'Splendid Silver', hex: '#9BA4B0', accentHex: '#CBD5E1' },
      { name: 'Sizzling Red', hex: '#A61C2E', accentHex: '#D12E42' },
    ],
    featured: true,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'swift',
    name: 'Maruti Suzuki Swift',
    shortName: 'Swift',
    bodyStyle: 'Hatchback',
    tagline: 'Energetic hatchback combining agile handling with modern efficiency.',
    description:
      'A popular 5-seater hatchback powered by the Z-Series 1.2L engine, engineered for responsive urban driving, easy parking, and dependable ownership support.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '5-Speed AMT'],
    seatingCapacity: '5 Seater',
    engineSummary: '1,197 cc Z-Series (Z12E)',
    startingPriceDisplay: '₹5.84 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current colour & variant availability at showroom.',
    keyFeatures: [
      'Agile city handling and sculpted hatchback silhouette',
      '1.2L Z-Series petrol and CNG options (variant dependent)',
      'Choice of 5-speed manual or 5-speed AMT gearbox',
      'Backed by authorized Maruti Suzuki service network',
    ],
    imageUrl: publicAsset('/assets/cars/swift.jpg'),
    colorSwatches: [
      { name: 'Sizzling Red', hex: '#B91C2E', accentHex: '#DC2626' },
      { name: 'Luster Blue', hex: '#1E40AF', accentHex: '#3B82F6' },
      { name: 'Pearl Arctic White', hex: '#E8ECF2', accentHex: '#FFFFFF' },
      { name: 'Magma Grey', hex: '#475569', accentHex: '#64748B' },
    ],
    featured: true,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'dzire',
    name: 'Maruti Suzuki Dzire',
    shortName: 'Dzire',
    bodyStyle: 'Sedan',
    tagline: 'Refined compact sedan crafted for family comfort and daily ease.',
    description:
      'A smart, comfortable 5-seater compact sedan featuring the 1.2L Z-Series engine, balanced ride comfort, and practical boot space for work commutes and weekend journeys.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '5-Speed AMT'],
    seatingCapacity: '5 Seater',
    engineSummary: '1,197 cc Z-Series (Z12E)',
    startingPriceDisplay: '₹6.34 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current variant stock & waiting period at showroom.',
    keyFeatures: [
      'Classic three-box compact sedan comfort with spacious boot',
      'Smooth 1.2L Z-Series petrol and CNG options (variant dependent)',
      'Available in 5-speed manual and convenient AMT transmissions',
      'Popular choice for family and executive commuters in Eluru',
    ],
    imageUrl: publicAsset('/assets/cars/dzire.jpg'),
    colorSwatches: [
      { name: 'Pearl Arctic White', hex: '#E9EDF3', accentHex: '#FFFFFF' },
      { name: 'Gallant Red', hex: '#881337', accentHex: '#BE123C' },
      { name: 'Alluring Blue', hex: '#1E3A8A', accentHex: '#2563EB' },
      { name: 'Splendid Silver', hex: '#94A3B8', accentHex: '#CBD5E1' },
    ],
    featured: true,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'ertiga',
    name: 'Maruti Suzuki Ertiga',
    shortName: 'Ertiga',
    bodyStyle: 'MPV',
    tagline: 'Versatile 7-seater family MPV designed for effortless group travel.',
    description:
      'A practical 7-seater multi-purpose vehicle built around generous three-row cabin space, smooth 1.5L performance, and flexible seating configurations for extended families.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '6-Speed Automatic'],
    seatingCapacity: '7 Seater',
    engineSummary: '1,462 cc K15C Smart Hybrid / CNG',
    startingPriceDisplay: '₹8.95 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current CNG & petrol variant waiting period at showroom.',
    keyFeatures: [
      'Flexible 7-seater layout suited for family and highway travel',
      '1.5L K15C Smart Hybrid petrol and CNG options',
      '5-speed manual and 6-speed automatic choices (variant dependent)',
      'Easy entry, airy cabin, and trusted resale demand',
    ],
    imageUrl: publicAsset('/assets/cars/ertiga.jpg'),
    colorSwatches: [
      { name: 'Splendid Silver', hex: '#94A3B8', accentHex: '#CBD5E1' },
      { name: 'Auburn Red', hex: '#6B2229', accentHex: '#92353E' },
      { name: 'Pearl Metallic Oxford Blue', hex: '#172554', accentHex: '#1E40AF' },
      { name: 'Pearl Arctic White', hex: '#E6EAF0', accentHex: '#FFFFFF' },
    ],
    featured: true,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'wagonr',
    name: 'Maruti Suzuki WagonR',
    shortName: 'WagonR',
    bodyStyle: 'Hatchback',
    tagline: 'Dependable tall-boy hatchback known for space and everyday practicality.',
    description:
      'An unmistakable tall-boy design delivering generous headroom, upright seating visibility, easy ingress/egress, and a choice between 1.0L and 1.2L engine options.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '5-Speed AMT'],
    seatingCapacity: '5 Seater',
    engineSummary: '998 cc K10C / 1,197 cc K12N',
    startingPriceDisplay: '₹4.99 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm engine & colour availability with our sales team.',
    keyFeatures: [
      'Iconic tall-boy cabin with generous headroom and visibility',
      'Available in 1.0L (Petrol/CNG) and 1.2L (Petrol) variants',
      'Convenient manual and AMT gearbox selections',
      'Practical daily hatchback with low running complexity',
    ],
    imageUrl: publicAsset('/assets/cars/wagonr.jpg'),
    colorSwatches: [
      { name: 'Poolside Blue', hex: '#1D56A0', accentHex: '#3B82F6' },
      { name: 'Silky Silver', hex: '#A0A9B4', accentHex: '#D1D5DB' },
      { name: 'Solid White', hex: '#EAEFF4', accentHex: '#FFFFFF' },
      { name: 'Magma Grey', hex: '#475569', accentHex: '#64748B' },
    ],
    featured: false,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'celerio',
    name: 'Maruti Suzuki Celerio',
    shortName: 'Celerio',
    bodyStyle: 'Hatchback',
    tagline: 'Compact city hatchback built for effortless daily commuting.',
    description:
      'A sleek, nimble 5-seater urban hatchback with compact exterior dimensions, smooth K10C powertrain, and easy manoeuvrability through busy city streets.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '5-Speed AMT'],
    seatingCapacity: '5 Seater',
    engineSummary: '998 cc K10C (Petrol / CNG)',
    startingPriceDisplay: '₹4.70 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current variant stock at showroom.',
    keyFeatures: [
      'Compact turning footprint ideal for city traffic and tight parking',
      '998 cc K10C engine with petrol and CNG fuel options',
      'Available with 5-speed manual and AMT transmissions',
      'Straightforward ownership backed by genuine parts',
    ],
    imageUrl: publicAsset('/assets/cars/celerio.jpg'),
    colorSwatches: [
      { name: 'Speedy Blue', hex: '#1D4ED8', accentHex: '#60A5FA' },
      { name: 'Caffeine Brown', hex: '#574337', accentHex: '#7A6252' },
      { name: 'Glistening Grey', hex: '#525B66', accentHex: '#788391' },
      { name: 'Arctic White', hex: '#E8EDF2', accentHex: '#FFFFFF' },
    ],
    featured: false,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'alto-k10',
    name: 'Maruti Suzuki Alto K10',
    shortName: 'Alto K10',
    bodyStyle: 'Hatchback',
    tagline: 'Accessible first-car favourite built for reliability and easy ownership.',
    description:
      'A smart, compact entry hatchback ideal for first-time buyers and city commuters, offering the lively 1.0L K10C engine with both manual and AMT options.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual', '5-Speed AMT'],
    seatingCapacity: '5 Seater',
    engineSummary: '998 cc K10C (Petrol / CNG)',
    startingPriceDisplay: '₹3.70 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm current variant availability at showroom.',
    keyFeatures: [
      'Approachable entry price point and simple ownership experience',
      'Peppy 998 cc K10C engine in petrol and CNG options',
      'Easy-to-drive compact proportions with AMT option',
      'Wide authorized service and spare parts support',
    ],
    imageUrl: publicAsset('/assets/cars/alto-k10.jpg'),
    colorSwatches: [
      { name: 'Sizzling Red', hex: '#B91C1C', accentHex: '#EF4444' },
      { name: 'Solid White', hex: '#E8ECF2', accentHex: '#FFFFFF' },
      { name: 'Earth Gold', hex: '#9A7D56', accentHex: '#C2A679' },
      { name: 'Speedy Blue', hex: '#1E40AF', accentHex: '#3B82F6' },
    ],
    featured: false,
    updatedAt: '2026-12-01',
  },
  {
    slug: 'eeco',
    name: 'Maruti Suzuki Eeco',
    shortName: 'Eeco',
    bodyStyle: 'Van',
    tagline: 'Spacious multi-purpose van engineered for business and family utility.',
    description:
      'A dependable utility van available in 5-seater and 7-seater configurations (variant dependent), built for practicality, load versatility, and low maintenance requirements.',
    fuelOptions: ['Petrol', 'CNG'],
    transmissionOptions: ['5-Speed Manual'],
    seatingCapacity: '5 Seater / 7 Seater (variant dependent)',
    engineSummary: '1,197 cc K-Series / G-Series',
    startingPriceDisplay: '₹5.31 Lakh* onwards',
    priceStatusNote: 'Indicative pan-India ex-showroom starting range — request Eluru on-road quote.',
    availabilityNote: 'Confirm seating layout & commercial variant stock at showroom.',
    keyFeatures: [
      'Practical wide-opening cabin in 5-seat and 7-seat layouts',
      'Suitable for passenger, family, and commercial transport needs',
      '1.2L petrol and CNG options with 5-speed manual transmission',
      'Straightforward maintenance with genuine Maruti Suzuki parts',
    ],
    imageUrl: publicAsset('/assets/cars/eeco.jpg'),
    colorSwatches: [
      { name: 'Solid White', hex: '#E8EDF2', accentHex: '#FFFFFF' },
      { name: 'Metallic Silky Silver', hex: '#94A3B8', accentHex: '#CBD5E1' },
      { name: 'Metallic Brisk Blue', hex: '#1E3A8A', accentHex: '#2563EB' },
      { name: 'Metallic Glistening Grey', hex: '#4B5563', accentHex: '#6B7280' },
    ],
    featured: false,
    updatedAt: '2026-12-01',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'showroom-exterior',
    title: 'Showroom Exterior & Atrium',
    category: 'Showroom',
    caption: 'Architectural preview of our Maruti Suzuki ARENA showroom concept on Old NH-5 Road, Vatluru, Eluru. Replace with actual site photography in Dealer Admin.',
    imageUrl: HERO_SHOWROOM_IMAGE,
  },
  {
    id: 'service-bay',
    title: 'Authorized Service Workshop',
    category: 'Service',
    caption: 'Modern hydraulic service bays, diagnostic tablets, and trained technicians supporting periodic maintenance and genuine spare parts.',
    imageUrl: SERVICE_WORKSHOP_IMAGE,
  },
  {
    id: 'showcase-brezza',
    title: 'Maruti Suzuki Brezza',
    category: 'Vehicle Showcase',
    caption: 'Official Maruti Suzuki ARENA Brezza compact SUV available for test drives and on-road pricing enquiries in Eluru.',
    imageUrl: publicAsset('/assets/cars/brezza.jpg'),
    vehicleSlug: 'brezza',
  },
  {
    id: 'showcase-swift',
    title: 'Maruti Suzuki Swift',
    category: 'Vehicle Showcase',
    caption: 'Official Maruti Suzuki ARENA Swift hatchback available in petrol and CNG options.',
    imageUrl: publicAsset('/assets/cars/swift.jpg'),
    vehicleSlug: 'swift',
  },
  {
    id: 'showcase-dzire',
    title: 'Maruti Suzuki Dzire',
    category: 'Vehicle Showcase',
    caption: 'Official Maruti Suzuki ARENA Dzire compact sedan crafted for family and executive commutes in Eluru.',
    imageUrl: publicAsset('/assets/cars/dzire.jpg'),
    vehicleSlug: 'dzire',
  },
  {
    id: 'showcase-ertiga',
    title: 'Maruti Suzuki Ertiga',
    category: 'Vehicle Showcase',
    caption: 'Official Maruti Suzuki ARENA Ertiga 7-seater MPV tailored for highway and extended family journeys.',
    imageUrl: publicAsset('/assets/cars/ertiga.jpg'),
    vehicleSlug: 'ertiga',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is Reddy & Reddy Motors Maruti Suzuki ARENA showroom located?',
    answer:
      "Our showroom is located at 5-126, Vatluru, Pedapadu Mandal, Old NH-5 Road, Eluru, West Godavari, Andhra Pradesh – 534007, right beside Sir C.R. Reddy Women's College.",
  },
  {
    question: 'What is the difference between the showroom address and the registered office address?',
    answer:
      'All car sales, test drives, vehicle deliveries, and customer visits take place at our Vatluru, Eluru showroom on Old NH-5 Road. Our legal principal place of business in Vijayawada is maintained strictly for official business registration records.',
  },
  {
    question: 'How do I get an accurate on-road price for Eluru?',
    answer:
      'Ex-showroom price ranges shown on this site are indicative pan-India reference figures. Because road tax, registration, insurance, and optional accessories vary by variant and city, please submit the Get On-Road Price form for an itemized Eluru quote.',
  },
  {
    question: 'Can I book a home or showroom test drive?',
    answer:
      'Yes. Submit your preferred model, date, time slot, and location via the Book a Test Drive page. Our sales advisor will contact you to confirm vehicle availability and schedule the drive.',
  },
  {
    question: 'Do you help with car loans, insurance, and exchanging my old car?',
    answer:
      'Yes. Our team guides you through loan applications, EMI comparisons, new policy issuance and renewals, and transparent pre-owned vehicle evaluations through Maruti Suzuki True Value. Loan approvals and rates depend on lender eligibility and prevailing policies.',
  },
  {
    question: 'Does Reddy & Reddy Motors provide authorized servicing and genuine parts?',
    answer:
      'Yes. We support periodic maintenance, inspections, repairs, and genuine Maruti Suzuki spare parts through trained technicians. You can request a service slot online or call our service contact number directly.',
  },
];

export const ENQUIRY_CATEGORY_LABELS: Record<string, string> = {
  test_drive: 'Test Drive Enquiry',
  on_road_price: 'On-Road Price Enquiry',
  finance: 'Finance & Insurance Enquiry',
  service: 'Service Appointment',
  exchange: 'Car Exchange Enquiry',
  general: 'General Enquiry',
};
