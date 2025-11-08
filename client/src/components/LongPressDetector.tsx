import { useEffect, useRef } from 'react';
import { playBeep } from '@/lib/beep';

interface LongPressDetectorProps {
  children: React.ReactNode;
  onLongPress?: (element: HTMLElement) => void;
}

const LONG_PRESS_DURATION = 2000; // 2 seconds

export function LongPressDetector({ children, onLongPress }: LongPressDetectorProps) {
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

      if (!isTextElement || !target.textContent?.trim()) {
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
      pressTimerRef.current = window.setTimeout(() => {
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

        // Clear after beep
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
  }, [onLongPress]);

  return <>{children}</>;
}
