import React, { createContext, useContext, useMemo, useState } from "react";
import {
  BUS_SERVICES,
  BookingRecord,
  BusService,
  INITIAL_BOOKINGS,
} from "../data/mockData";

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  totalDistanceKm: number;
  savedAmountLkr: number;
  savedRoutes: { from: string; to: string }[];
}

export interface SearchQuery {
  from: string;
  to: string;
  date: Date;
}

export interface PendingCheckout {
  busId: string;
  seats: string[];
  boardingPoint: string;
  droppingPoint: string;
  date: string;
}

interface BookingContextValue {
  user: UserProfile;
  updateUser: (patch: Partial<UserProfile>) => void;
  searchQuery: SearchQuery;
  setSearchQuery: React.Dispatch<React.SetStateAction<SearchQuery>>;
  buses: BusService[];
  getBusById: (id: string) => BusService | undefined;
  bookings: BookingRecord[];
  pendingCheckout: PendingCheckout | null;
  setPendingCheckout: (checkout: PendingCheckout | null) => void;
  appliedPromoCode: string | null;
  setAppliedPromoCode: (code: string | null) => void;
  confirmBooking: (params: {
    bus: BusService;
    seats: string[];
    boardingPoint: string;
    droppingPoint: string;
    date: string;
    passengerName: string;
    passengerPhone: string;
    paymentMethod: string;
    totalPrice: number;
    discountAmount: number;
  }) => BookingRecord;
  cancelBooking: (bookingId: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>({
    name: "Rishanthan",
    email: "rishanthan390@gmail.com",
    phone: "+94 76 346 8914",
    loyaltyPoints: 1250,
    totalDistanceKm: 1240,
    savedAmountLkr: 3500,
    savedRoutes: [
      { from: "Colombo", to: "Kandy" },
      { from: "Colombo", to: "Galle" },
      { from: "Trincomalee", to: "Colombo" },
    ],
  });

  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    from: "Colombo",
    to: "",
    date: new Date(),
  });

  const [buses, setBuses] = useState<BusService[]>(BUS_SERVICES);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [pendingCheckout, setPendingCheckout] =
    useState<PendingCheckout | null>(null);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);

  const updateUser = (patch: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  };

  const getBusById = (id: string) => buses.find((b) => b.id === id);

  const confirmBooking = ({
    bus,
    seats,
    boardingPoint,
    droppingPoint,
    date,
    passengerName,
    passengerPhone,
    paymentMethod,
    totalPrice,
    discountAmount,
  }: {
    bus: BusService;
    seats: string[];
    boardingPoint: string;
    droppingPoint: string;
    date: string;
    passengerName: string;
    passengerPhone: string;
    paymentMethod: string;
    totalPrice: number;
    discountAmount: number;
  }): BookingRecord => {
    const refNumber = `KB-2026-${Math.floor(10000 + Math.random() * 89999)}`;
    const newBooking: BookingRecord = {
      id: `bk-${Date.now()}`,
      bookingRef: refNumber,
      busId: bus.id,
      from: bus.from,
      to: bus.to,
      fromCode: bus.fromCode,
      toCode: bus.toCode,
      date,
      departureTime: bus.departure,
      arrivalTime: bus.arrival,
      seats,
      totalPrice,
      status: "confirmed",
      busNumber: bus.busNumber,
      operator: bus.operator,
      busClass: bus.busClass,
      passengerName,
      passengerPhone,
      boardingPoint,
      droppingPoint,
      paymentMethod,
    };

    setBookings((prev) => [newBooking, ...prev]);

    setBuses((prev) =>
      prev.map((b) =>
        b.id === bus.id
          ? {
              ...b,
              bookedSeatIds: Array.from(new Set([...b.bookedSeatIds, ...seats])),
            }
          : b,
      ),
    );

    setUser((prev) => ({
      ...prev,
      loyaltyPoints: prev.loyaltyPoints + seats.length * 120,
      savedAmountLkr: prev.savedAmountLkr + discountAmount,
    }));

    setPendingCheckout(null);
    return newBooking;
  };

  const cancelBooking = (bookingId: string) => {
    const target = bookings.find((b) => b.id === bookingId);
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, status: "cancelled" } : b,
      ),
    );
    if (target) {
      setBuses((prev) =>
        prev.map((bus) =>
          bus.id === target.busId
            ? {
                ...bus,
                bookedSeatIds: bus.bookedSeatIds.filter(
                  (s) => !target.seats.includes(s),
                ),
              }
            : bus,
        ),
      );
    }
  };

  const value = useMemo(
    () => ({
      user,
      updateUser,
      searchQuery,
      setSearchQuery,
      buses,
      getBusById,
      bookings,
      pendingCheckout,
      setPendingCheckout,
      appliedPromoCode,
      setAppliedPromoCode,
      confirmBooking,
      cancelBooking,
    }),
    [user, searchQuery, buses, bookings, pendingCheckout, appliedPromoCode],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
