import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BookingStatus } from '@/hooks/useBookings';
import { toast } from 'sonner';

interface BookingFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedDate: string;
  onSubmit: (data: any) => void;
}

export const BookingFormDialog = ({
  open,
  onOpenChange,
  selectedDate,
  onSubmit,
}: BookingFormDialogProps) => {
  const [formData, setFormData] = useState({
    location: '',
    passengerName: '',
    passengerNumber: '',
    rate: '',
    bookedBy: '',
    advance: '',
    returnDate: '',
    fromDate: selectedDate,
    toDate: selectedDate,
    status: 'booked' as BookingStatus,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.location || !formData.passengerName || !formData.bookedBy) {
      toast.error('Please fill all required fields');
      return;
    }

    onSubmit({
      ...formData,
      rate: parseFloat(formData.rate) || 0,
      advance: parseFloat(formData.advance) || 0,
      date: selectedDate,
    });

    setFormData({
      location: '',
      passengerName: '',
      passengerNumber: '',
      rate: '',
      bookedBy: '',
      advance: '',
      returnDate: '',
      fromDate: selectedDate,
      toDate: selectedDate,
      status: 'booked',
    });
    
    toast.success('Booking created successfully!');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Booking</DialogTitle>
          <DialogDescription>
            Create a new booking for {new Date(selectedDate).toLocaleDateString()}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="location">Location (Village Name) *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Enter village name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="passengerName">Passenger Name *</Label>
            <Input
              id="passengerName"
              value={formData.passengerName}
              onChange={(e) => setFormData({ ...formData, passengerName: e.target.value })}
              placeholder="Enter passenger name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="passengerNumber">Passenger Number</Label>
            <Input
              id="passengerNumber"
              type="tel"
              value={formData.passengerNumber}
              onChange={(e) => setFormData({ ...formData, passengerNumber: e.target.value })}
              placeholder="Enter phone number"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rate">Rate (Rs per km)</Label>
            <Input
              id="rate"
              type="number"
              value={formData.rate}
              onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
              placeholder="Enter rate"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bookedBy">Booked By *</Label>
            <Select
              value={formData.bookedBy}
              onValueChange={(value) => setFormData({ ...formData, bookedBy: value })}
              required
            >
              <SelectTrigger id="bookedBy">
                <SelectValue placeholder="Select person" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Avi Bhau">Avi Bhau</SelectItem>
                <SelectItem value="Sumit Dada">Sumit Dada</SelectItem>
                <SelectItem value="Banty Bhau">Banty Bhau</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="advance">Advance Amount</Label>
            <Input
              id="advance"
              type="number"
              value={formData.advance}
              onChange={(e) => setFormData({ ...formData, advance: e.target.value })}
              placeholder="Enter advance amount"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="returnDate">Return Date</Label>
            <Input
              id="returnDate"
              type="date"
              value={formData.returnDate}
              onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fromDate">Trip Start Date</Label>
            <Input
              id="fromDate"
              type="date"
              value={formData.fromDate}
              onChange={(e) => setFormData({ ...formData, fromDate: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="toDate">Trip End Date</Label>
            <Input
              id="toDate"
              type="date"
              value={formData.toDate}
              onChange={(e) => setFormData({ ...formData, toDate: e.target.value })}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-available hover:bg-available/90">
              Create Booking
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
