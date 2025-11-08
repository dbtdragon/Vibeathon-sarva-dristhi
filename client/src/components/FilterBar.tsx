import { Button } from "@/components/ui/button";
import { Gamepad2, Briefcase, Laptop, DollarSign, Grid3x3 } from "lucide-react";

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = [
  { id: 'all', label: 'All Laptops', icon: Grid3x3 },
  { id: 'gaming', label: 'Gaming', icon: Gamepad2 },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'ultrabook', label: 'Ultrabooks', icon: Laptop },
  { id: 'budget', label: 'Budget', icon: DollarSign },
];

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex gap-3 flex-wrap justify-center">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const isActive = activeFilter === filter.id;
        
        return (
          <Button
            key={filter.id}
            variant={isActive ? "default" : "outline"}
            className="rounded-full px-6 h-11 border-2 transition-all"
            onClick={() => onFilterChange(filter.id)}
            data-testid={`button-filter-${filter.id}`}
          >
            <Icon className="w-4 h-4 mr-2" />
            {filter.label}
          </Button>
        );
      })}
    </div>
  );
}
