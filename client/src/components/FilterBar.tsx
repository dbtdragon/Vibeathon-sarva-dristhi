import { Button } from "@/components/ui/button";

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = [
  { id: 'all', label: 'All Laptops' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'business', label: 'Business' },
  { id: 'ultrabook', label: 'Ultrabooks' },
  { id: 'budget', label: 'Budget Friendly' },
];

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex gap-4 flex-wrap justify-center mb-8">
      {filters.map((filter) => (
        <Button
          key={filter.id}
          variant={activeFilter === filter.id ? "default" : "outline"}
          className="rounded-full px-6"
          onClick={() => onFilterChange(filter.id)}
          data-testid={`button-filter-${filter.id}`}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
}
