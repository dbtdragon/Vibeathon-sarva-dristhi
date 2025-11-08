import { useState } from 'react';
import AuthModal from '../AuthModal';
import { Button } from '@/components/ui/button';

export default function AuthModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <div className="flex gap-4">
      <Button onClick={() => { setMode('login'); setIsOpen(true); }}>
        Open Login Modal
      </Button>
      <Button onClick={() => { setMode('register'); setIsOpen(true); }}>
        Open Register Modal
      </Button>
      <AuthModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        mode={mode}
        onSubmit={(data) => console.log('Auth submitted:', data)}
      />
    </div>
  );
}
