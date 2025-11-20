import { Moon, Sun, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface HeaderProps {
  vehicle: string;
  onVehicleChange: (vehicle: string) => void;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export const Header = ({ vehicle, onVehicleChange, theme, onThemeToggle }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Car className="h-6 w-6 text-available" />
          <h1 className="text-xl font-bold">महालक्ष्मी Tours Booking</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={vehicle} onValueChange={onVehicleChange}>
            <SelectTrigger className="w-[140px] border-border">
              <SelectValue placeholder="Select vehicle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tempo">Tempo</SelectItem>
              <SelectItem value="ertiga">Ertiga</SelectItem>
              <SelectItem value="dzire">Dzire</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            size="icon"
            onClick={onThemeToggle}
            className="border-border"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};
