export type EnquiryCategory =
  | 'test_drive'
  | 'on_road_price'
  | 'finance'
  | 'service'
  | 'exchange'
  | 'general';

export type EnquiryStatus = 'new' | 'contacted' | 'scheduled' | 'closed';

export type BodyStyle = 'SUV' | 'Hatchback' | 'Sedan' | 'MPV' | 'Van';

export interface VehicleColorSwatch {
  name: string;
  hex: string;
  accentHex: string;
}

export interface VehicleModel {
  slug: string;
  name: string;
  shortName: string;
  bodyStyle: BodyStyle;
  tagline: string;
  description: string;
  fuelOptions: string[];
  transmissionOptions: string[];
  seatingCapacity: string;
  engineSummary: string;
  startingPriceDisplay: string;
  priceStatusNote: string;
  availabilityNote: string;
  keyFeatures: string[];
  imageUrl: string;
  colorSwatches: VehicleColorSwatch[];
  featured: boolean;
  updatedAt: string;
}

export interface DealershipSettings {
  dealershipName: string;
  legalName: string;
  tradeName: string;
  constitution: string;
  brandSubtitle: string;
  showroomAddressLine1: string;
  showroomAddressLine2: string;
  showroomCityStatePin: string;
  showroomLandmark: string;
  registeredAddressLine1: string;
  registeredAddressLine2: string;
  registeredCityStatePin: string;
  salesPhone: string;
  servicePhone: string;
  whatsappNumber: string;
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  showroomHours: string;
  serviceHours: string;
  contactVerificationNote: string;
  defaultWhatsappMessage: string;
}

export interface EnquiryRecord {
  id: string;
  referenceCode: string;
  category: EnquiryCategory;
  status: EnquiryStatus;
  fullName: string;
  mobile: string;
  email: string;
  vehicleModel: string;
  fuelType: string;
  transmission: string;
  preferredDate: string;
  preferredTime: string;
  location: string;
  message: string;
  serviceType: string;
  existingVehicle: string;
  sourcePage: string;
  adminNotes: string;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Showroom' | 'Service' | 'Vehicle Showcase' | 'Deliveries';
  caption: string;
  imageUrl?: string;
  vehicleSlug?: string;
  isAuthenticNote?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RouteState {
  path: string;
  preselectedModel?: string;
}
