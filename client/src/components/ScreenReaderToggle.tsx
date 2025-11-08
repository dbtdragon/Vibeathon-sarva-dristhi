import { Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScreenReaderContext } from './ScreenReader';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function ScreenReaderToggle() {
  const { isEnabled, isSpeaking, isSupported, toggle } = useScreenReaderContext();

  if (!isSupported) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              disabled
              className="rounded-xl opacity-50"
              data-testid="button-screen-reader-toggle"
              aria-label="Screen reader not supported in this browser"
            >
              <AlertCircle className="w-5 h-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Screen Reader Not Supported</p>
            <p className="text-xs text-muted-foreground">
              Your browser doesn't support text-to-speech
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            onClick={toggle}
            className={`rounded-xl ${isEnabled ? 'bg-primary text-primary-foreground' : ''}`}
            data-testid="button-screen-reader-toggle"
            aria-label={isEnabled ? 'Disable screen reader' : 'Enable screen reader'}
          >
            {isEnabled ? (
              <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>{isEnabled ? 'Screen Reader: ON' : 'Screen Reader: OFF'}</p>
          <p className="text-xs text-muted-foreground">
            Hover over text to hear it
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
