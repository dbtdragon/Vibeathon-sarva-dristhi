import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      onLoginClick={() => console.log('Login clicked')}
      onRegisterClick={() => console.log('Register clicked')}
      onSellerClick={() => console.log('Become seller clicked')}
      onSearch={(query) => console.log('Search:', query)}
      cartItemCount={3}
    />
  );
}
