import { Booking } from '@/hooks/useBookings';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface TripsTableProps {
  bookings: Booking[];
}

export const TripsTable = ({ bookings }: TripsTableProps) => {
  if (bookings.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <p className="text-muted-foreground">No bookings yet. Click on a date to create one!</p>
      </div>
    );
  }

  const sortedBookings = [...bookings].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Passenger</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead className="text-right">Rate</TableHead>
              <TableHead className="text-right">Advance</TableHead>
              <TableHead>Booked By</TableHead>
              <TableHead>Type</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">
                  {new Date(booking.date).toLocaleDateString()}
                </TableCell>
                <TableCell>{booking.location}</TableCell>
                <TableCell>{booking.passengerName}</TableCell>
                <TableCell>{booking.passengerNumber || '-'}</TableCell>
                <TableCell className="text-right">₹{booking.rate}/km</TableCell>
                <TableCell className="text-right">₹{booking.advance}</TableCell>
                <TableCell>{booking.bookedBy}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-semibold ${
                    booking.status === 'half-day' 
                      ? 'bg-warning/20 text-warning-foreground'
                      : 'bg-success/20 text-success-foreground'
                  }`}>
                    {booking.status === 'half-day' ? 'Half Day' : 'Full Day'}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
