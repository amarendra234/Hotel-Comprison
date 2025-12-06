// Mock hotel data for three cities and three providers
export const hotelDatabase = {
  "New York": [
    {
      id: 1,
      name: "Grand Plaza Hotel",
      rating: 4.8,
      reviews: 1250,
      amenities: ["WiFi", "Gym", "Pool", "Restaurant"],
      providers: {
        "Booking.com": { price: 180, discount: 0 },
        Expedia: { price: 195, discount: 5 },
        "Hotels.com": { price: 170, discount: 10 },
      },
    },
    {
      id: 2,
      name: "Luxury Downtown Suite",
      rating: 4.6,
      reviews: 890,
      amenities: ["WiFi", "Gym", "Spa", "Concierge"],
      providers: {
        "Booking.com": { price: 220, discount: 0 },
        Expedia: { price: 210, discount: 8 },
        "Hotels.com": { price: 215, discount: 3 },
      },
    },
    {
      id: 3,
      name: "Business Inn Manhattan",
      rating: 4.2,
      reviews: 650,
      amenities: ["WiFi", "Gym", "Bar"],
      providers: {
        "Booking.com": { price: 140, discount: 0 },
        Expedia: { price: 155, discount: 7 },
        "Hotels.com": { price: 138, discount: 12 },
      },
    },
    {
      id: 4,
      name: "Midtown Comfort Hotel",
      rating: 4.4,
      reviews: 920,
      amenities: ["WiFi", "Gym", "Restaurant", "Lounge"],
      providers: {
        "Booking.com": { price: 165, discount: 0 },
        Expedia: { price: 175, discount: 6 },
        "Hotels.com": { price: 160, discount: 9 },
      },
    },
  ],
  Paris: [
    {
      id: 5,
      name: "Parisian Elegance",
      rating: 4.9,
      reviews: 1500,
      amenities: ["WiFi", "Gym", "Spa", "Bistro"],
      providers: {
        "Booking.com": { price: 200, discount: 0 },
        Expedia: { price: 215, discount: 5 },
        "Hotels.com": { price: 195, discount: 10 },
      },
    },
    {
      id: 6,
      name: "Left Bank Boutique",
      rating: 4.5,
      reviews: 750,
      amenities: ["WiFi", "Library", "Cafe"],
      providers: {
        "Booking.com": { price: 160, discount: 0 },
        Expedia: { price: 170, discount: 8 },
        "Hotels.com": { price: 155, discount: 12 },
      },
    },
  ],
  Tokyo: [
    {
      id: 7,
      name: "Shinjuku Modern",
      rating: 4.7,
      reviews: 1100,
      amenities: ["WiFi", "Gym", "Spa", "Restaurant"],
      providers: {
        "Booking.com": { price: 150, discount: 0 },
        Expedia: { price: 165, discount: 7 },
        "Hotels.com": { price: 145, discount: 11 },
      },
    },
    {
      id: 8,
      name: "Harajuku Capsule Luxury",
      rating: 4.3,
      reviews: 580,
      amenities: ["WiFi", "Capsule Pods", "Lounge"],
      providers: {
        "Booking.com": { price: 90, discount: 0 },
        Expedia: { price: 105, discount: 12 },
        "Hotels.com": { price: 85, discount: 15 },
      },
    },
  ],
};
