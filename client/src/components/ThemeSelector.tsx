import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

const colorThemes = [
  {
    id: 'blue',
    name: 'Electric Blue',
    primary: '217 91% 60%',
    accent: '25 95% 53%',
    description: 'Bold blue with orange accent',
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    primary: '271 91% 65%',
    accent: '142 76% 36%',
    description: 'Rich purple with green accent',
  },
  {
    id: 'emerald',
    name: 'Emerald Green',
    primary: '160 84% 39%',
    accent: '346 77% 50%',
    description: 'Fresh green with pink accent',
  },
  {
    id: 'rose',
    name: 'Rose Pink',
    primary: '330 81% 60%',
    accent: '262 83% 58%',
    description: 'Vibrant pink with purple accent',
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    primary: '24 95% 53%',
    accent: '199 89% 48%',
    description: 'Warm orange with cyan accent',
  },
  {
    id: 'ocean',
    name: 'Ocean Teal',
    primary: '173 80% 40%',
    accent: '43 96% 56%',
    description: 'Cool teal with yellow accent',
  },
];

export default function ThemeSelector() {
  const [currentTheme, setCurrentTheme] = useState('blue');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('color-theme');
    if (savedTheme) {
      setCurrentTheme(savedTheme);
      applyTheme(savedTheme);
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

  const currentThemeData = colorThemes.find(t => t.id === currentTheme);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-xl"
          data-testid="button-theme-selector"
          aria-label="Change color theme"
        >
          <Palette className="w-5 h-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4 rounded-2xl" align="end">
        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-lg">Choose Your Color</h3>
            <p className="text-sm text-muted-foreground">
              Pick a vibrant theme to personalize your experience
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {colorThemes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => handleThemeChange(theme.id)}
                className={`
                  relative p-4 rounded-xl border-2 transition-all
                  hover:scale-105 hover:shadow-lg
                  ${currentTheme === theme.id 
                    ? 'border-primary bg-primary/10 shadow-md' 
                    : 'border-border hover:border-primary/50'
                  }
                `}
                data-testid={`theme-option-${theme.id}`}
                aria-label={`Select ${theme.name} theme`}
              >
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <div
                      className="w-8 h-8 rounded-lg shadow-sm"
                      style={{ backgroundColor: `hsl(${theme.primary})` }}
                      aria-hidden="true"
                    />
                    <div
                      className="w-8 h-8 rounded-lg shadow-sm"
                      style={{ backgroundColor: `hsl(${theme.accent})` }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-left space-y-1">
                    <p className="font-semibold text-sm">{theme.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {theme.description}
                    </p>
                  </div>
                </div>
                {currentTheme === theme.id && (
                  <div 
                    className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center"
                    aria-label="Currently selected"
                  >
                    <svg className="w-3 h-3 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t">
            <p className="text-xs text-muted-foreground text-center">
              Current theme: <span className="font-semibold text-foreground">{currentThemeData?.name}</span>
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
