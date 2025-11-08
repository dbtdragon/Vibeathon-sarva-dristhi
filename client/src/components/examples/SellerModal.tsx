import { useState } from 'react';
import SellerModal from '../SellerModal';
import { Button } from '@/components/ui/button';

export default function SellerModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>
        Open Seller Application
      </Button>
      <SellerModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={(data) => console.log('Seller application:', data)}
      />
    </div>
  );
}
