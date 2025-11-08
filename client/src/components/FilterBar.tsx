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
    <nav 
      className="flex gap-3 flex-wrap justify-center"
      role="navigation"
      aria-label="Product category filters"
    >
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
            aria-pressed={isActive}
            aria-label={`Filter by ${filter.label}${isActive ? ', currently selected' : ''}`}
          >
            <Icon className="w-4 h-4 mr-2" aria-hidden="true" />
            {filter.label}
          </Button>
        );
      })}
    </nav>
  );
}
