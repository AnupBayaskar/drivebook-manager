import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Calendar } from '@/components/Calendar';
import { BookingFormDialog } from '@/components/BookingFormDialog';
import { TripDetailsDialog } from '@/components/TripDetailsDialog';
import { TripsTable } from '@/components/TripsTable';
import { useBookings, Booking } from '@/hooks/useBookings';

const Index = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [vehicle, setVehicle] = useState('tempo');
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const { bookings, addBooking, getBookingForDate, getDateStatus } = useBookings(vehicle);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleDateClick = (date: string) => {
    const booking = getBookingForDate(date);
    if (booking) {
      setSelectedBooking(booking);
      setDetailsDialogOpen(true);
    } else {
      setSelectedDate(date);
      setBookingDialogOpen(true);
    }
  };

  const handleBookingSubmit = (data: any) => {
    addBooking(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        vehicle={vehicle}
        onVehicleChange={setVehicle}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />

      <main className="container mx-auto px-4 py-6 md:py-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {vehicle.charAt(0).toUpperCase() + vehicle.slice(1)} Bookings
            </h2>
            <p className="text-muted-foreground">
              Manage your vehicle bookings and schedules
            </p>
          </div>
        </div>

        <Calendar getDateStatus={getDateStatus} onDateClick={handleDateClick} />

        <div>
          <h3 className="text-2xl font-bold mb-4">Recent Trips</h3>
          <TripsTable bookings={bookings} />
        </div>
      </main>

      <BookingFormDialog
        open={bookingDialogOpen}
        onOpenChange={setBookingDialogOpen}
        selectedDate={selectedDate}
        onSubmit={handleBookingSubmit}
      />

      <TripDetailsDialog
        open={detailsDialogOpen}
        onOpenChange={setDetailsDialogOpen}
        booking={selectedBooking}
      />
    </div>
  );
};

export default Index;
