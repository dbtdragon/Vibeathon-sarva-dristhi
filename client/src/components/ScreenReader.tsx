import { createContext, useContext, useEffect, useState, useCallback } from 'react';

interface ScreenReaderContextType {
  isEnabled: boolean;
  isSpeaking: boolean;
  isSupported: boolean;
  speak: (text: string, force?: boolean) => void;
  stop: () => void;
  toggle: () => void;
}

const ScreenReaderContext = createContext<ScreenReaderContextType | null>(null);

interface ScreenReaderProps {
  children: React.ReactNode;
}

export function ScreenReader({ children }: ScreenReaderProps) {
  const [isEnabled, setIsEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const isSupported = 'speechSynthesis' in window;

  useEffect(() => {
    // Load saved preference
    const saved = localStorage.getItem('screen-reader-enabled');
    if (saved === 'false') {
      setIsEnabled(false);
    } else if (saved === null && isSupported) {
      // Default to enabled on first visit
      setIsEnabled(true);
    } else if (saved === 'true' && isSupported) {
      setIsEnabled(true);
    }
  }, [isSupported]);

  useEffect(() => {
    // Save preference
    localStorage.setItem('screen-reader-enabled', isEnabled.toString());
  }, [isEnabled]);

  const speak = useCallback((text: string, force = false) => {
    // Allow forced speech (e.g., for AI explanations) even when screen reader is disabled
    if ((!isEnabled && !force) || !text.trim() || !isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Create new utterance
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isEnabled, isSupported]);

  const stop = useCallback(() => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [isSupported]);

  const toggle = useCallback(() => {
    setIsEnabled(prev => {
      const newValue = !prev;
      if (!newValue && isSupported) {
        // Stop speaking when disabling
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      }
      return newValue;
    });
  }, [isSupported]);

  // Keyboard key announcements
  useEffect(() => {
    if (!isEnabled || !isSupported) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Get a friendly name for the key
      let keyName = '';
      
      if (e.key.length === 1) {
        // Single character keys (letters, numbers, symbols)
        keyName = e.key.toUpperCase();
      } else {
        // Special keys - make them more friendly
        const keyMap: Record<string, string> = {
          'Enter': 'Enter',
          'Backspace': 'Backspace',
          'Delete': 'Delete',
          'Tab': 'Tab',
          'Escape': 'Escape',
          'ArrowUp': 'Up Arrow',
          'ArrowDown': 'Down Arrow',
          'ArrowLeft': 'Left Arrow',
          'ArrowRight': 'Right Arrow',
          'Shift': 'Shift',
          'Control': 'Control',
          'Alt': 'Alt',
          'Meta': 'Command',
          'CapsLock': 'Caps Lock',
          'Home': 'Home',
          'End': 'End',
          'PageUp': 'Page Up',
          'PageDown': 'Page Down',
          ' ': 'Space',
        };
        
        keyName = keyMap[e.key] || e.key;
      }
      
      if (keyName) {
        // Speak the key name
        speak(keyName);
      }
    };

    // Add keyboard listener
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEnabled, isSupported, speak]);

  useEffect(() => {
    if (!isEnabled || !isSupported) return;

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Get text content from various element types
      let textToRead = '';
      
      // For buttons, links, and interactive elements
      if (target.tagName === 'BUTTON' || target.tagName === 'A') {
        textToRead = target.getAttribute('aria-label') || 
                     target.textContent || 
                     target.getAttribute('title') || '';
      }
      // For inputs
      else if (target.tagName === 'INPUT') {
        const input = target as HTMLInputElement;
        const label = document.querySelector(`label[for="${input.id}"]`);
        textToRead = input.getAttribute('aria-label') || 
                     label?.textContent || 
                     input.placeholder || 
                     input.value || '';
      }
      // For images
      else if (target.tagName === 'IMG') {
        textToRead = 'Image';
      }
      // For headings and text elements
      else if (['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'SPAN', 'DIV', 'LABEL', 'LI'].includes(target.tagName)) {
        // Only read if it has direct text content (not just child elements)
        const directText = Array.from(target.childNodes)
          .filter(node => node.nodeType === Node.TEXT_NODE)
          .map(node => node.textContent?.trim())
          .filter(Boolean)
          .join(' ');
        
        if (directText) {
          textToRead = directText;
        } else if (target.textContent && target.children.length === 0) {
          // If no children, read all text
          textToRead = target.textContent;
        }
      }

      if (textToRead.trim()) {
        speak(textToRead.trim());
      }
    };

    const handleMouseLeave = () => {
      stop();
    };

    // Add listeners to the document
    document.addEventListener('mouseenter', handleMouseEnter, true);
    document.addEventListener('mouseleave', handleMouseLeave, true);

    return () => {
      document.removeEventListener('mouseenter', handleMouseEnter, true);
      document.removeEventListener('mouseleave', handleMouseLeave, true);
      stop();
    };
  }, [isEnabled, isSupported, speak, stop]);

  const value = {
    isEnabled,
    isSpeaking,
    isSupported,
    speak,
    stop,
    toggle,
  };

  return (
    <ScreenReaderContext.Provider value={value}>
      {children}
    </ScreenReaderContext.Provider>
  );
}

export function useScreenReaderContext() {
  const context = useContext(ScreenReaderContext);
  if (!context) {
    throw new Error('useScreenReaderContext must be used within ScreenReader provider');
  }
  return context;
}
