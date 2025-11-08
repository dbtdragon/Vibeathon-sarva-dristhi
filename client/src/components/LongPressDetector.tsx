import { useEffect, useRef } from 'react';
import { playBeep } from '@/lib/beep';
import { useScreenReaderContext } from './ScreenReader';
import { useToast } from '@/hooks/use-toast';

interface LongPressDetectorProps {
  children: React.ReactNode;
  onLongPress?: (element: HTMLElement) => void;
}

const LONG_PRESS_DURATION = 2000; // 2 seconds

function getElementContext(element: HTMLElement): string {
  // Try to get contextual information about the element
  const contexts: string[] = [];
  
  // Check if it's a product card or similar
  const card = element.closest('[data-testid*="card"]');
  if (card) {
    const heading = card.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading?.textContent) {
      contexts.push(`in product: ${heading.textContent.trim()}`);
    }
  }
  
  // Check if it's in a navigation
  const nav = element.closest('nav, header');
  if (nav) {
    contexts.push('navigation element');
  }
  
  // Check tag type for context
  if (element.tagName === 'BUTTON') {
    contexts.push('button');
  } else if (element.tagName === 'A') {
    contexts.push('link');
  } else if (['H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(element.tagName)) {
    contexts.push('heading');
  }
  
  return contexts.join(', ');
}

export function LongPressDetector({ children, onLongPress }: LongPressDetectorProps) {
  const { speak } = useScreenReaderContext();
  const { toast } = useToast();
  const pressTimerRef = useRef<number | null>(null);
  const pressedElementRef = useRef<HTMLElement | null>(null);
  const elementLeaveHandlerRef = useRef<((e: MouseEvent) => void) | null>(null);

  useEffect(() => {
    const clearPressTimer = () => {
      if (pressTimerRef.current) {
        clearTimeout(pressTimerRef.current);
        pressTimerRef.current = null;
      }
      
      // Remove element-specific leave listener
      if (pressedElementRef.current && elementLeaveHandlerRef.current) {
        pressedElementRef.current.removeEventListener('mouseleave', elementLeaveHandlerRef.current);
        elementLeaveHandlerRef.current = null;
      }
      
      pressedElementRef.current = null;
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if it's an image
      const isImage = target.tagName === 'IMG';
      
      // Check if it's a text element we want to track
      const isTextElement = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'P' ||
        target.tagName === 'SPAN' ||
        target.tagName === 'DIV' ||
        target.tagName === 'H1' ||
        target.tagName === 'H2' ||
        target.tagName === 'H3' ||
        target.tagName === 'H4' ||
        target.tagName === 'H5' ||
        target.tagName === 'H6' ||
        target.tagName === 'LABEL' ||
        target.tagName === 'LI';

      if (!isImage && (!isTextElement || !target.textContent?.trim())) {
        return;
      }

      // Store the pressed element
      pressedElementRef.current = target;

      // Add element-specific mouseleave listener
      const leaveHandler = () => {
        clearPressTimer();
      };
      elementLeaveHandlerRef.current = leaveHandler;
      target.addEventListener('mouseleave', leaveHandler);

      // Start timer for long press
      pressTimerRef.current = window.setTimeout(async () => {
        // Long press detected - play beep
        playBeep();
        
        // Call optional callback
        if (onLongPress && pressedElementRef.current) {
          onLongPress(pressedElementRef.current);
        }

        // Visual feedback - briefly highlight the element
        // Track which classes we're adding (only add if not already present)
        const hadBg = target.classList.contains('bg-primary/20');
        const hadTransition = target.classList.contains('transition-colors');
        const hadDuration = target.classList.contains('duration-200');
        
        // Add highlight classes
        if (!hadBg) target.classList.add('bg-primary/20');
        if (!hadTransition) target.classList.add('transition-colors');
        if (!hadDuration) target.classList.add('duration-200');
        
        setTimeout(() => {
          // Only remove classes we added
          if (!hadBg) target.classList.remove('bg-primary/20');
          if (!hadTransition) target.classList.remove('transition-colors');
          if (!hadDuration) target.classList.remove('duration-200');
        }, 300);

        // Handle images differently
        if (isImage) {
          try {
            const img = target as HTMLImageElement;
            
            // Resize and compress image to reduce payload size
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Calculate scaled dimensions (max 600px width to reduce size)
            const maxWidth = 600;
            const originalWidth = img.naturalWidth || img.width;
            const originalHeight = img.naturalHeight || img.height;
            const scale = Math.min(1, maxWidth / originalWidth);
            
            canvas.width = originalWidth * scale;
            canvas.height = originalHeight * scale;
            
            if (ctx) {
              try {
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                // Use lower quality (0.5) to significantly reduce size
                const base64Image = canvas.toDataURL('image/jpeg', 0.5);
                
                const response = await fetch('/api/explain-image', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ image: base64Image }),
                });
                
                if (response.ok) {
                  const data = await response.json();
                  speak(data.explanation, true);
                } else {
                  const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
                  console.error('AI image explanation failed:', errorData);
                  toast({
                    title: "AI Explanation Failed",
                    description: "Could not generate image description. Please try again.",
                    variant: "destructive",
                  });
                }
              } catch (canvasError) {
                // Handle CORS-tainted canvas error
                console.error('Canvas conversion failed (possibly CORS issue):', canvasError);
                toast({
                  title: "Image Analysis Unavailable",
                  description: "Cannot analyze images from external sources due to security restrictions.",
                  variant: "destructive",
                });
              }
            }
          } catch (error) {
            console.error('Failed to get AI image explanation:', error);
            toast({
              title: "Connection Error",
              description: "Could not reach the AI service.",
              variant: "destructive",
            });
          }
        } else {
          // Handle text elements
          const textContent = target.textContent?.trim() || '';
          const context = getElementContext(target);
          
          try {
            const response = await fetch('/api/explain', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: textContent, context }),
            });
            
            if (response.ok) {
              const data = await response.json();
              speak(data.explanation, true);
            } else {
              const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
              console.error('AI explanation failed:', errorData);
              toast({
                title: "AI Explanation Failed",
                description: "Could not generate explanation. Please try again.",
                variant: "destructive",
              });
            }
          } catch (error) {
            console.error('Failed to get AI explanation:', error);
            toast({
              title: "Connection Error",
              description: "Could not reach the AI service.",
              variant: "destructive",
            });
          }
        }

        // Clear after processing
        clearPressTimer();
      }, LONG_PRESS_DURATION);
    };

    const handleMouseUp = () => {
      clearPressTimer();
    };

    // Add global listeners
    document.addEventListener('mousedown', handleMouseDown, true);
    document.addEventListener('mouseup', handleMouseUp, true);

    return () => {
      document.removeEventListener('mousedown', handleMouseDown, true);
      document.removeEventListener('mouseup', handleMouseUp, true);
      
      // Clean up any pending timer
      clearPressTimer();
    };
  }, [onLongPress, speak, toast]);

  return <>{children}</>;
}
