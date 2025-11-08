import { useState } from 'react';
import FilterBar from '../FilterBar';

export default function FilterBarExample() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <FilterBar
      activeFilter={activeFilter}
      onFilterChange={(filter) => {
        console.log('Filter changed to:', filter);
        setActiveFilter(filter);
      }}
    />
  );
}
