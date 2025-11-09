// Interface for property address
export interface PropertyAddress {
  state: string;
  city: string;
  country: string;
}

// Interface for property offers
export interface PropertyOffers {
  bed: string;
  shower: string;
  occupants: string;
}

// Main interface for property data
export interface PropertyProps {
  name: string;
  address: PropertyAddress;
  rating: number;
  category: string[];
  price: number;
  offers: PropertyOffers;
  image: string;
  discount: string;
}