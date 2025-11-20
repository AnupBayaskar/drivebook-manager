import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BookingStatus } from '@/hooks/useBookings';
import { cn } from '@/lib/utils';

interface CalendarProps {
  getDateStatus: (date: string) => BookingStatus;
  onDateClick: (date: string) => void;
}

export const Calendar = ({ getDateStatus, onDateClick }: CalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const getDateString = (day: number) => {
    return new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toISOString();
  };

  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case 'available':
        return 'bg-success/20 hover:bg-success/30 text-success-foreground border-success/40';
      case 'full-day':
        return 'bg-warning/20 hover:bg-warning/30 text-warning-foreground border-warning/40';
      case 'half-day':
        return 'bg-gradient-to-br from-warning/20 to-success/20 hover:from-warning/30 hover:to-success/30 border-warning/40';
      default:
        return 'bg-muted hover:bg-muted/80';
    }
  };

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="w-full rounded-lg border border-border bg-card p-4 md:p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold">{monthName}</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={previousMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
            {day}
          </div>
        ))}

        {Array.from({ length: startingDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateString = getDateString(day);
          const status = getDateStatus(dateString);

          return (
            <button
              key={day}
              onClick={() => onDateClick(dateString)}
              className={cn(
                'aspect-square rounded-lg border-2 p-2 text-sm font-semibold transition-all',
                getStatusColor(status)
              )}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-success/40 bg-success/20" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-warning/40 bg-warning/20" />
          <span>Full Day</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-warning/40 bg-gradient-to-br from-warning/20 to-success/20" />
          <span>Half Day</span>
        </div>
      </div>
    </div>
  );
};
