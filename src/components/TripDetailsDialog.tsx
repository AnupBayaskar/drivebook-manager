import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Booking } from '@/hooks/useBookings';
import { Button } from '@/components/ui/button';
import { Copy, MessageCircle, MapPin, User, Phone, IndianRupee, Calendar } from 'lucide-react';
import { toast } from 'sonner';

interface TripDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  booking: Booking | null;
}

export const TripDetailsDialog = ({ open, onOpenChange, booking }: TripDetailsDialogProps) => {
  if (!booking) return null;

  const formatTripDetails = () => {
    return `📍 *Trip Details*

🚗 Location: ${booking.location}
👤 Passenger: ${booking.passengerName}
📞 Phone: ${booking.passengerNumber}
💰 Rate: Rs ${booking.rate}/km
💵 Advance: Rs ${booking.advance}
📅 Date: ${new Date(booking.date).toLocaleDateString()}
🔄 Return: ${booking.returnDate ? new Date(booking.returnDate).toLocaleDateString() : 'N/A'}
📝 Booked By: ${booking.bookedBy}
⏰ Type: ${booking.status === 'half-day' ? 'Half Day (Till 11 AM)' : 'Full Day'}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatTripDetails());
      toast.success('Trip details copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(formatTripDetails());
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Trip Details</DialogTitle>
          <DialogDescription>
            Booking information for {new Date(booking.date).toLocaleDateString()}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-success mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-semibold">{booking.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <User className="h-5 w-5 text-success mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Passenger</p>
              <p className="font-semibold">{booking.passengerName}</p>
            </div>
          </div>

          {booking.passengerNumber && (
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-success mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-semibold">{booking.passengerNumber}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-3">
            <IndianRupee className="h-5 w-5 text-success mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Rate & Advance</p>
              <p className="font-semibold">Rs {booking.rate}/km • Advance: Rs {booking.advance}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="h-5 w-5 text-success mt-0.5" />
            <div>
              <p className="text-sm text-muted-foreground">Return Date</p>
              <p className="font-semibold">
                {booking.returnDate ? new Date(booking.returnDate).toLocaleDateString() : 'Not specified'}
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-muted p-3">
            <p className="text-sm text-muted-foreground">Booked By</p>
            <p className="font-semibold">{booking.bookedBy}</p>
          </div>

          <div className="rounded-lg bg-warning/10 border border-warning/20 p-3">
            <p className="text-sm font-semibold text-warning-foreground">
              {booking.status === 'half-day' ? '⏰ Half Day (Till 11 AM)' : '📅 Full Day Booking'}
            </p>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex-1" onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>
            <Button className="flex-1 bg-success hover:bg-success/90" onClick={handleWhatsApp}>
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
