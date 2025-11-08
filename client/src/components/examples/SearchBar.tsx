import SearchBar from '../SearchBar';

export default function SearchBarExample() {
  const suggestions = [
    'Gaming Laptops',
    'ASUS ROG',
    'Dell XPS',
    'MacBook Pro',
    'ThinkPad',
    'RTX 4060',
    'Intel i7',
    'AMD Ryzen 7',
  ];

  return (
    <div className="max-w-2xl">
      <SearchBar
        onSearch={(query) => console.log('Search:', query)}
        suggestions={suggestions}
      />
    </div>
  );
}
