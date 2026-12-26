export type BusClass = "Luxury AC" | "Semi-Luxury" | "Night Express" | "Executive";

export interface BusService {
  id: string;
  operator: string;
  busNumber: string;
  coachModel: string;
  busClass: BusClass;
  from: string;
  fromCode: string;
  fromTerminal: string;
  to: string;
  toCode: string;
  toTerminal: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  rating: number;
  reviewsCount: number;
  totalSeats: number;
  bookedSeatIds: string[];
  amenities: string[];
  boardingPoints: string[];
  droppingPoints: string[];
  featured?: boolean;
}

export interface BookingRecord {
  id: string;
  bookingRef: string;
  busId: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  seats: string[];
  totalPrice: number;
  status: "confirmed" | "completed" | "cancelled";
  busNumber: string;
  operator: string;
  busClass: string;
  passengerName: string;
  passengerPhone: string;
  boardingPoint: string;
  droppingPoint: string;
  paymentMethod: string;
}

export interface PromoOffer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discountPercent: number;
  badge: string;
  image: any;
}

export interface PopularCorridor {
  id: string;
  routeTitle: string;
  from: string;
  to: string;
  line: string;
  duration: string;
  startingPrice: number;
  nextDeparture: string;
  image: any;
}

export const DESTINATIONS = [
  "Colombo",
  "Kandy",
  "Galle",
  "Jaffna",
  "Matara",
  "Nuwara Eliya",
  "Trincomalee",
  "Negombo",
  "Kurunegala",
  "Anuradhapura",
  "Batticaloa",
  "Badulla",
  "Kilinochchi",
  "Kalutara",
  "Gampaha",
];

export const BUS_SERVICES: BusService[] = [
  {
    id: "bus-1",
    operator: "Komban Signature",
    busNumber: "KB 12-1214",
    coachModel: "Volvo 9700 Luxury",
    busClass: "Luxury AC",
    from: "Colombo",
    fromCode: "CMB",
    fromTerminal: "Bastian Mawatha Terminal",
    to: "Kandy",
    toCode: "KDY",
    toTerminal: "Goods Shed Bus Stand",
    departure: "06:00 AM",
    arrival: "09:30 AM",
    duration: "3h 30m",
    price: 2500,
    rating: 4.9,
    reviewsCount: 342,
    totalSeats: 37,
    bookedSeatIds: ["A2", "B1", "B2", "C4", "D3", "E1", "F2", "G4"],
    amenities: ["AC", "Wi-Fi", "USB-C", "Recliner", "Live GPS"],
    boardingPoints: ["Bastian Mawatha (06:00 AM)", "Kadawatha (06:30 AM)"],
    droppingPoints: ["Peradeniya (09:10 AM)", "Kandy Goods Shed (09:30 AM)"],
    featured: true,
  },
  {
    id: "bus-2",
    operator: "Komban Express",
    busNumber: "KB 14-2515",
    coachModel: "Scania Touring HD",
    busClass: "Executive",
    from: "Colombo",
    fromCode: "CMB",
    fromTerminal: "Makumbura Multimodal Hub",
    to: "Galle",
    toCode: "GLE",
    toTerminal: "Galle Central Stand",
    departure: "07:30 AM",
    arrival: "09:20 AM",
    duration: "1h 50m",
    price: 1850,
    rating: 4.7,
    reviewsCount: 218,
    totalSeats: 37,
    bookedSeatIds: ["A1", "A4", "C2", "C3", "E4", "F1"],
    amenities: ["AC", "Expressway", "USB-C", "Live GPS"],
    boardingPoints: ["Makumbura Hub (07:30 AM)", "Kottawa Interchange (07:45 AM)"],
    droppingPoints: ["Pinnaduwa Exit (09:05 AM)", "Galle Central (09:20 AM)"],
    featured: true,
  },
  {
    id: "bus-3",
    operator: "Komban Northern Star",
    busNumber: "KB 38-0854",
    coachModel: "Scania Interlink",
    busClass: "Luxury AC",
    from: "Colombo",
    fromCode: "CMB",
    fromTerminal: "Wellawatte Station",
    to: "Jaffna",
    toCode: "JAF",
    toTerminal: "Jaffna Central Bus Stand",
    departure: "08:00 AM",
    arrival: "03:30 PM",
    duration: "7h 30m",
    price: 3600,
    rating: 4.9,
    reviewsCount: 510,
    totalSeats: 37,
    bookedSeatIds: ["A3", "B3", "B4", "D1", "D2", "E2", "G1", "H3"],
    amenities: ["AC", "Wi-Fi", "USB-C", "Blanket", "CCTV", "Live GPS"],
    boardingPoints: ["Wellawatte (08:00 AM)", "Pettah (08:25 AM)", "Wattala (08:45 AM)"],
    droppingPoints: ["Vavuniya (01:15 PM)", "Kilinochchi (02:35 PM)", "Jaffna (03:30 PM)"],
    featured: true,
  },
  {
    id: "bus-4",
    operator: "Komban Highland",
    busNumber: "KB 22-1678",
    coachModel: "Ashok Leyland Viking",
    busClass: "Semi-Luxury",
    from: "Kandy",
    fromCode: "KDY",
    fromTerminal: "Kandy Central Stand",
    to: "Nuwara Eliya",
    toCode: "NWE",
    toTerminal: "Nuwara Eliya Main Stand",
    departure: "09:15 AM",
    arrival: "12:00 PM",
    duration: "2h 45m",
    price: 1500,
    rating: 4.5,
    reviewsCount: 129,
    totalSeats: 37,
    bookedSeatIds: ["B2", "C1", "D4", "F3"],
    amenities: ["Panoramic", "USB-C", "Live GPS"],
    boardingPoints: ["Kandy Central (09:15 AM)", "Peradeniya (09:30 AM)"],
    droppingPoints: ["Ramboda Falls (11:10 AM)", "Nuwara Eliya (12:00 PM)"],
  },
  {
    id: "bus-5",
    operator: "Komban Southern",
    busNumber: "KB 56-7843",
    coachModel: "Volvo B11R",
    busClass: "Luxury AC",
    from: "Colombo",
    fromCode: "CMB",
    fromTerminal: "Makumbura Multimodal Hub",
    to: "Matara",
    toCode: "MTR",
    toTerminal: "Matara Main Stand",
    departure: "02:00 PM",
    arrival: "04:15 PM",
    duration: "2h 15m",
    price: 2100,
    rating: 4.8,
    reviewsCount: 184,
    totalSeats: 37,
    bookedSeatIds: ["A1", "B4", "C2", "E3", "G2"],
    amenities: ["AC", "Expressway", "Wi-Fi", "Recliner"],
    boardingPoints: ["Makumbura Hub (02:00 PM)"],
    droppingPoints: ["Godagama Exit (04:00 PM)", "Matara Stand (04:15 PM)"],
  },
  {
    id: "bus-6",
    operator: "Komban East Coast",
    busNumber: "KB 45-3921",
    coachModel: "Volvo 9700 Sleeper",
    busClass: "Night Express",
    from: "Trincomalee",
    fromCode: "TRN",
    fromTerminal: "Trincomalee Bus Terminal",
    to: "Colombo",
    toCode: "CMB",
    toTerminal: "Pettah Central Terminal",
    departure: "09:30 PM",
    arrival: "04:15 AM",
    duration: "6h 45m",
    price: 3200,
    rating: 4.8,
    reviewsCount: 276,
    totalSeats: 37,
    bookedSeatIds: ["A2", "A3", "C1", "C4", "D2", "F4", "H1", "H5"],
    amenities: ["AC", "Recliner", "Blanket", "Reading Light", "Live GPS"],
    boardingPoints: ["Trincomalee Terminal (09:30 PM)", "Kanthale (10:15 PM)"],
    droppingPoints: ["Kurunegala (02:10 AM)", "Colombo Pettah (04:15 AM)"],
    featured: true,
  },
  {
    id: "bus-7",
    operator: "Komban Nightliner",
    busNumber: "KB 89-5678",
    coachModel: "Scania Touring Night",
    busClass: "Night Express",
    from: "Colombo",
    fromCode: "CMB",
    fromTerminal: "Wellawatte Station",
    to: "Kilinochchi",
    toCode: "KIL",
    toTerminal: "Kilinochchi Town Stand",
    departure: "08:30 PM",
    arrival: "03:30 AM",
    duration: "7h 00m",
    price: 3400,
    rating: 4.7,
    reviewsCount: 165,
    totalSeats: 37,
    bookedSeatIds: ["B1", "D3", "E2", "G4"],
    amenities: ["AC", "Blanket", "USB-C", "CCTV", "Live GPS"],
    boardingPoints: ["Wellawatte (08:30 PM)", "Pettah (09:00 PM)"],
    droppingPoints: ["Dambulla (12:15 AM)", "Kilinochchi (03:30 AM)"],
  },
];

export const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: "bk-1",
    bookingRef: "KB-2026-08421",
    busId: "bus-1",
    from: "Colombo",
    to: "Kandy",
    fromCode: "CMB",
    toCode: "KDY",
    date: "28 Dec 2026",
    departureTime: "06:00 AM",
    arrivalTime: "09:30 AM",
    seats: ["A3", "A4"],
    totalPrice: 5000,
    status: "confirmed",
    busNumber: "KB 12-1214",
    operator: "Komban Signature",
    busClass: "Luxury AC",
    passengerName: "Rishanthan",
    passengerPhone: "+94 76 346 8914",
    boardingPoint: "Bastian Mawatha (06:00 AM)",
    droppingPoint: "Kandy Goods Shed (09:30 AM)",
    paymentMethod: "Visa •••• 4821",
  },
  {
    id: "bk-2",
    bookingRef: "KB-2026-07910",
    busId: "bus-2",
    from: "Colombo",
    to: "Galle",
    fromCode: "CMB",
    toCode: "GLE",
    date: "14 Dec 2026",
    departureTime: "07:30 AM",
    arrivalTime: "09:20 AM",
    seats: ["C1"],
    totalPrice: 1850,
    status: "completed",
    busNumber: "KB 14-2515",
    operator: "Komban Express",
    busClass: "Executive",
    passengerName: "Rishanthan",
    passengerPhone: "+94 76 346 8914",
    boardingPoint: "Makumbura Hub (07:30 AM)",
    droppingPoint: "Galle Central (09:20 AM)",
    paymentMethod: "LankaQR",
  },
  {
    id: "bk-3",
    bookingRef: "KB-2026-07305",
    busId: "bus-5",
    from: "Colombo",
    to: "Matara",
    fromCode: "CMB",
    toCode: "MTR",
    date: "02 Dec 2026",
    departureTime: "02:00 PM",
    arrivalTime: "04:15 PM",
    seats: ["D2"],
    totalPrice: 2100,
    status: "cancelled",
    busNumber: "KB 56-7843",
    operator: "Komban Southern",
    busClass: "Luxury AC",
    passengerName: "Rishanthan",
    passengerPhone: "+94 76 346 8914",
    boardingPoint: "Makumbura Hub (02:00 PM)",
    droppingPoint: "Matara Stand (04:15 PM)",
    paymentMethod: "Komban Wallet",
  },
];

export const POPULAR_CORRIDORS: PopularCorridor[] = [
  {
    id: "cor-1",
    routeTitle: "Colombo → Kandy",
    from: "Colombo",
    to: "Kandy",
    line: "Hill Country Express",
    duration: "3h 30m",
    startingPrice: 2500,
    nextDeparture: "06:00 AM",
    image: require("../../assets/bus.jpg"),
  },
  {
    id: "cor-2",
    routeTitle: "Colombo → Jaffna",
    from: "Colombo",
    to: "Jaffna",
    line: "Northern Star AC",
    duration: "7h 30m",
    startingPrice: 3600,
    nextDeparture: "08:00 AM",
    image: require("../../assets/bus-slider/slider-1.jpg"),
  },
  {
    id: "cor-3",
    routeTitle: "Colombo → Galle",
    from: "Colombo",
    to: "Galle",
    line: "Southern Expressway",
    duration: "1h 50m",
    startingPrice: 1850,
    nextDeparture: "07:30 AM",
    image: require("../../assets/bus-slider/slider-2.jpg"),
  },
];

export const PROMO_OFFERS: PromoOffer[] = [
  {
    id: "promo-1",
    title: "10% Off First Luxury Ride",
    subtitle: "Apply code at checkout on any Volvo or Scania AC coach",
    code: "KOMBAN10",
    discountPercent: 10,
    badge: "NEW USER",
    image: require("../../assets/bus-slider/slider-1.jpg"),
  },
  {
    id: "promo-2",
    title: "Weekend Highway Saver",
    subtitle: "Save 15% on Southern Expressway & Kandy routes",
    code: "WEEKEND15",
    discountPercent: 15,
    badge: "LIMITED",
    image: require("../../assets/bus-slider/slider-2.jpg"),
  },
];
