import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import ColorBlindnessTest from './ColorBlindnessTest';

const colorThemes = [
  {
    id: 'blue',
    name: 'Ocean Blue',
    primary: '210 100% 45%',
    accent: '25 100% 55%',
    description: 'Blue & orange - universal accessibility',
  },
  {
    id: 'purple',
    name: 'Violet Dream',
    primary: '270 90% 55%',
    accent: '55 100% 50%',
    description: 'Purple & yellow - high contrast',
  },
  {
    id: 'teal',
    name: 'Teal Wave',
    primary: '180 85% 35%',
    accent: '10 100% 60%',
    description: 'Teal & coral - warm contrast',
  },
  {
    id: 'indigo',
    name: 'Indigo Night',
    primary: '240 80% 45%',
    accent: '40 100% 55%',
    description: 'Indigo & amber - classic pair',
  },
  {
    id: 'cyan',
    name: 'Cyan Splash',
    primary: '185 90% 40%',
    accent: '320 100% 60%',
    description: 'Cyan & magenta - vibrant duo',
  },
  {
    id: 'navy',
    name: 'Navy Gold',
    primary: '220 95% 30%',
    accent: '45 100% 55%',
    description: 'Navy & gold - professional elegance',
  },
];

export default function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('blue');
  const [isOpen, setIsOpen] = useState(false);
  const [showTest, setShowTest] = useState(true);
  const [hasCompletedTest, setHasCompletedTest] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('color-theme');
    const testCompleted = localStorage.getItem('color-blindness-test-completed');
    
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      applyTheme(savedTheme);
    }
    
    if (testCompleted === 'true') {
      setHasCompletedTest(true);
      setShowTest(false);
    }
  }, []);

  const applyTheme = (themeId: string) => {
    const theme = colorThemes.find(t => t.id === themeId);
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--accent', theme.accent);
  };

  const handleThemeChange = (themeId: string) => {
    setCurrentTheme(themeId);
    applyTheme(themeId);
    localStorage.setItem('color-theme', themeId);
    setIsOpen(false);
  };

  const handleTestComplete = (recommendedTheme: string) => {
    if (recommendedTheme) {
      handleThemeChange(recommendedTheme);
    }
    localStorage.setItem('color-blindness-test-completed', 'true');
    setHasCompletedTest(true);
    setShowTest(false);
    setIsOpen(false);
  };

  const handleSkipTest = () => {
    setShowTest(false);
    localStorage.setItem('color-blindness-test-completed', 'true');
    setHasCompletedTest(true);
  };

  const handleRetakeTest = () => {
    setShowTest(true);
    localStorage.removeItem('color-blindness-test-completed');
    setHasCompletedTest(false);
  };

  const currentThemeData = colorThemes.find(t => t.id === currentTheme);

  return (
    <>
      <Button
        variant="outline"
        className="rounded-xl px-4 py-2 text-sm"
        onClick={() => setIsOpen(true)}
        data-testid="button-theme-selector"
        aria-label="Change color theme"
      >
        <Palette className="w-4 h-4 mr-2" />
        Color Theme
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {showTest && !hasCompletedTest ? 'Color Blindness Test' : 'Choose Your Color Theme'}
            </DialogTitle>
          </DialogHeader>

          {showTest && !hasCompletedTest ? (
            <ColorBlindnessTest 
              onComplete={handleTestComplete}
              onSkip={handleSkipTest}
            />
          ) : (
            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  All themes designed for color-blind accessibility with high-contrast pairings
                </p>
                {hasCompletedTest && (
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={handleRetakeTest}
                    data-testid="button-retake-test"
                  >
                    Retake Color Blindness Test
                  </Button>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {colorThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme.id)}
                    className={`
                      relative p-6 rounded-xl border-2 transition-all
                      hover:scale-105 hover:shadow-lg
                      ${currentTheme === theme.id 
                        ? 'border-primary bg-primary/10 shadow-md' 
                        : 'border-border hover:border-primary/50'
                      }
                    `}
                    data-testid={`theme-option-${theme.id}`}
                    aria-label={`Select ${theme.name} theme`}
                  >
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <div
                          className="w-10 h-10 rounded-lg shadow-sm"
                          style={{ backgroundColor: `hsl(${theme.primary})` }}
                          aria-hidden="true"
                        />
                        <div
                          className="w-10 h-10 rounded-lg shadow-sm"
                          style={{ backgroundColor: `hsl(${theme.accent})` }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-left space-y-1">
                        <p className="font-semibold text-base">{theme.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {theme.description}
                        </p>
                      </div>
                    </div>
                    {currentTheme === theme.id && (
                      <div 
                        className="absolute top-3 right-3 w-6 h-6 bg-primary rounded-full flex items-center justify-center"
                        aria-label="Currently selected"
                      >
                        <svg className="w-4 h-4 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground text-center">
                  Current theme: <span className="font-semibold text-foreground">{currentThemeData?.name}</span>
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
