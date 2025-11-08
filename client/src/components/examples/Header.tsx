import Header from '../Header';

export default function HeaderExample() {
  const suggestions = [
    'Gaming Laptops',
    'ASUS ROG',
    'Dell XPS',
    'MacBook Pro',
    'ThinkPad',
    'RTX 4060',
  ];

  return (
    <Header
      onLoginClick={() => console.log('Login clicked')}
      onRegisterClick={() => console.log('Register clicked')}
      onSellerClick={() => console.log('Become seller clicked')}
      onSearch={(query) => console.log('Search:', query)}
      cartItemCount={3}
      searchSuggestions={suggestions}
    />
  );
}
