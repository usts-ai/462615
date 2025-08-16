export interface Accommodation {
  id: number;
  name: string;
  type: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  availability: {
    start: string;
    end: string;
  }[];
}

export interface Booking {
  id: number;
  accommodationId: number;
  accommodationName: string;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  amount: number;
  guests: number;
}

export interface ChartData {
  name: string;
  bookings: number;
  revenue: number;
}

export const accommodations: Accommodation[] = [
  {
    id: 1,
    name: 'Villa Méditerranée',
    type: 'Villa',
    location: 'Cannes, France',
    price: 250,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availability: [
      { start: '2025-09-01', end: '2025-09-10' },
      { start: '2025-09-15', end: '2025-09-30' }
    ]
  },
  {
    id: 2,
    name: 'Appartement Vue Mer',
    type: 'Appartement',
    location: 'Nice, France',
    price: 150,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availability: [
      { start: '2025-09-05', end: '2025-09-12' },
      { start: '2025-09-20', end: '2025-09-25' }
    ]
  },
  {
    id: 3,
    name: 'Chalet Alpin',
    type: 'Chalet',
    location: 'Chamonix, France',
    price: 320,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availability: [
      { start: '2025-09-01', end: '2025-09-08' },
      { start: '2025-09-15', end: '2025-09-22' }
    ]
  },
  {
    id: 4,
    name: 'Maison de Campagne',
    type: 'Maison',
    location: 'Provence, France',
    price: 180,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    availability: [
      { start: '2025-09-03', end: '2025-09-10' },
      { start: '2025-09-18', end: '2025-09-25' }
    ]
  }
];

export const bookings: Booking[] = [
  {
    id: 1,
    accommodationId: 1,
    accommodationName: 'Villa Méditerranée',
    guestName: 'Sophie Dupont',
    checkIn: '2025-09-01',
    checkOut: '2025-09-10',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 2250,
    guests: 4
  },
  {
    id: 2,
    accommodationId: 2,
    accommodationName: 'Appartement Vue Mer',
    guestName: 'Jean Martin',
    checkIn: '2025-09-05',
    checkOut: '2025-09-12',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 1050,
    guests: 2
  },
  {
    id: 3,
    accommodationId: 3,
    accommodationName: 'Chalet Alpin',
    guestName: 'Marc Leblanc',
    checkIn: '2025-09-01',
    checkOut: '2025-09-08',
    status: 'pending',
    paymentStatus: 'pending',
    amount: 2240,
    guests: 6
  },
  {
    id: 4,
    accommodationId: 4,
    accommodationName: 'Maison de Campagne',
    guestName: 'Lucie Bernard',
    checkIn: '2025-09-03',
    checkOut: '2025-09-10',
    status: 'confirmed',
    paymentStatus: 'paid',
    amount: 1260,
    guests: 5
  },
  {
    id: 5,
    accommodationId: 1,
    accommodationName: 'Villa Méditerranée',
    guestName: 'Pierre Dubois',
    checkIn: '2025-09-15',
    checkOut: '2025-09-22',
    status: 'confirmed',
    paymentStatus: 'pending',
    amount: 1750,
    guests: 3
  }
];

export const monthlyData: ChartData[] = [
  { name: 'Jan', bookings: 12, revenue: 15000 },
  { name: 'Fév', bookings: 15, revenue: 18000 },
  { name: 'Mar', bookings: 18, revenue: 22000 },
  { name: 'Avr', bookings: 20, revenue: 24000 },
  { name: 'Mai', bookings: 25, revenue: 30000 },
  { name: 'Juin', bookings: 30, revenue: 36000 },
  { name: 'Juil', bookings: 35, revenue: 42000 },
  { name: 'Août', bookings: 40, revenue: 48000 },
  { name: 'Sept', bookings: 30, revenue: 36000 },
  { name: 'Oct', bookings: 25, revenue: 30000 },
  { name: 'Nov', bookings: 20, revenue: 24000 },
  { name: 'Déc', bookings: 28, revenue: 34000 }
];

export const statistics = {
  totalBookings: 298,
  totalRevenue: 359000,
  occupancyRate: 78,
  averageRating: 4.7
};
