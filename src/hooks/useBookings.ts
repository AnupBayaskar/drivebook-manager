import { useState, useEffect } from 'react';

export type BookingStatus = 'available' | 'full-day' | 'half-day';

export interface Booking {
  id: string;
  date: string;
  location: string;
  passengerName: string;
  passengerNumber: string;
  rate: number;
  bookedBy: string;
  advance: number;
  returnDate: string;
  fromDate: string;
  toDate: string;
  status: BookingStatus;
}

const STORAGE_KEY = 'vehicle-bookings';

export const useBookings = (vehicle: string) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const allBookings = JSON.parse(stored);
      setBookings(allBookings[vehicle] || []);
    }
  }, [vehicle]);

  const saveBookings = (newBookings: Booking[]) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const allBookings = stored ? JSON.parse(stored) : {};
    allBookings[vehicle] = newBookings;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allBookings));
    setBookings(newBookings);
  };

  const addBooking = (booking: Omit<Booking, 'id'>) => {
    const newBooking = { ...booking, id: Date.now().toString() };
    saveBookings([...bookings, newBooking]);
  };

  const getBookingForDate = (date: string): Booking | undefined => {
    return bookings.find(b => {
      const bookingDate = new Date(b.date);
      const checkDate = new Date(date);
      return bookingDate.toDateString() === checkDate.toDateString();
    });
  };

  const getDateStatus = (date: string): BookingStatus => {
    const booking = getBookingForDate(date);
    return booking?.status || 'available';
  };

  return {
    bookings,
    addBooking,
    getBookingForDate,
    getDateStatus,
  };
};
