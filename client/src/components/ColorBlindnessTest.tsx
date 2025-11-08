import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Circle } from 'lucide-react';
import colorBlindTestImage1 from '@assets/colorblind-test-image1_1762642177751.jpg';
import colorBlindTestImage5 from '@assets/colorblind-test-image5_1762642306527.jpg';

interface Question {
  id: number;
  question: string;
  description: string;
  options: {
    text: string;
    colorBlindnessTypes: string[];
  }[];
  correctForNormal: number;
}

const colorBlindnessQuestions: Question[] = [
  {
    id: 1,
    question: "What number do you see in this circle?",
    description: "Look carefully at the colored dots pattern below",
    options: [
      { text: "7", colorBlindnessTypes: [] },
      { text: "12", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "3", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 2,
    question: "Can you clearly distinguish between red and green traffic lights?",
    description: "Think about your daily experience",
    options: [
      { text: "Yes, easily", colorBlindnessTypes: [] },
      { text: "Sometimes difficult", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "Very difficult", colorBlindnessTypes: ["protanopia", "deuteranopia", "strong"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 3,
    question: "Which color pair is easiest for you to tell apart?",
    description: "Choose the most distinct pair",
    options: [
      { text: "Red and Green", colorBlindnessTypes: [] },
      { text: "Blue and Yellow", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "All colors look similar", colorBlindnessTypes: ["monochromacy"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 4,
    question: "Do purple and blue look very similar to you?",
    description: "Consider various shades",
    options: [
      { text: "No, they're different", colorBlindnessTypes: [] },
      { text: "Yes, quite similar", colorBlindnessTypes: ["tritanopia"] },
      { text: "I see mostly grays", colorBlindnessTypes: ["monochromacy"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 5,
    question: "What number do you see in this circle?",
    description: "Look carefully at the colored dots pattern below",
    options: [
      { text: "15", colorBlindnessTypes: [] },
      { text: "12", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "3", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 6,
    question: "How do you distinguish ripe vs unripe bananas?",
    description: "Think about your method",
    options: [
      { text: "By yellow vs green color", colorBlindnessTypes: [] },
      { text: "By brightness, not color", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "By shape/spots only", colorBlindnessTypes: ["strong"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 7,
    question: "Which statement best describes your color vision?",
    description: "Your general experience",
    options: [
      { text: "I see all colors vividly", colorBlindnessTypes: [] },
      { text: "Some colors blend together", colorBlindnessTypes: ["protanopia", "deuteranopia", "tritanopia"] },
      { text: "I rely on brightness, not color", colorBlindnessTypes: ["monochromacy", "strong"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 8,
    question: "Can you easily tell pink from gray?",
    description: "This tests red perception",
    options: [
      { text: "Yes, very different", colorBlindnessTypes: [] },
      { text: "They look very similar", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
      { text: "Both look gray to me", colorBlindnessTypes: ["monochromacy"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 9,
    question: "Do you have difficulty with blue-green colors?",
    description: "Like teal or turquoise",
    options: [
      { text: "No difficulty", colorBlindnessTypes: [] },
      { text: "Yes, they confuse me", colorBlindnessTypes: ["tritanopia"] },
      { text: "All similar colors confuse me", colorBlindnessTypes: ["protanopia", "deuteranopia", "strong"] },
    ],
    correctForNormal: 0,
  },
  {
    id: 10,
    question: "Have you ever been told you have color blindness?",
    description: "Previous diagnosis or family history",
    options: [
      { text: "No", colorBlindnessTypes: [] },
      { text: "Yes, or it runs in my family", colorBlindnessTypes: ["protanopia", "deuteranopia", "tritanopia", "confirmed"] },
      { text: "I suspect I might have it", colorBlindnessTypes: ["protanopia", "deuteranopia"] },
    ],
    correctForNormal: 0,
  },
];

interface ColorBlindnessTestProps {
  onComplete: (recommendedTheme: string) => void;
  onSkip: () => void;
}

export default function ColorBlindnessTest({ onComplete, onSkip }: ColorBlindnessTestProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [testComplete, setTestComplete] = useState(false);
  const [result, setResult] = useState<string>("");

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < colorBlindnessQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Test complete - analyze results
      analyzeResults(newAnswers);
    }
  };

  const analyzeResults = (userAnswers: number[]) => {
    const colorBlindnessScores: Record<string, number> = {
      normal: 0,
      protanopia: 0,
      deuteranopia: 0,
      tritanopia: 0,
      monochromacy: 0,
    };

    userAnswers.forEach((answerIndex, questionIndex) => {
      const question = colorBlindnessQuestions[questionIndex];
      const selectedOption = question.options[answerIndex];

      if (selectedOption.colorBlindnessTypes.length === 0) {
        colorBlindnessScores.normal += 1;
      } else {
        selectedOption.colorBlindnessTypes.forEach(type => {
          if (type in colorBlindnessScores) {
            colorBlindnessScores[type] += 1;
          }
        });
      }
    });

    // Determine the most likely color vision type
    let detectedType = "normal";
    let maxScore = colorBlindnessScores.normal;

    Object.entries(colorBlindnessScores).forEach(([type, score]) => {
      if (type !== "normal" && score > maxScore) {
        maxScore = score;
        detectedType = type;
      }
    });

    // Select appropriate theme
    let recommendedTheme = "blue"; // default
    let resultMessage = "";

    if (detectedType === "normal" || maxScore < 3) {
      resultMessage = "Normal Color Vision";
      recommendedTheme = "blue";
    } else if (detectedType === "protanopia" || detectedType === "deuteranopia") {
      resultMessage = "Red-Green Color Blindness Detected";
      recommendedTheme = "purple"; // Purple & yellow - high contrast
    } else if (detectedType === "tritanopia") {
      resultMessage = "Blue-Yellow Color Blindness Detected";
      recommendedTheme = "teal"; // Teal & coral
    } else if (detectedType === "monochromacy") {
      resultMessage = "Monochromacy Detected";
      recommendedTheme = "navy"; // Navy & gold - maximum contrast
    }

    setResult(resultMessage);
    setTestComplete(true);
    
    // Auto-apply theme after 2 seconds
    setTimeout(() => {
      onComplete(recommendedTheme);
    }, 2000);
  };

  const progress = ((currentQuestion + 1) / colorBlindnessQuestions.length) * 100;

  if (testComplete) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 py-12">
        <CheckCircle2 className="w-16 h-16 text-green-500" />
        <h2 className="text-3xl font-bold text-center">Test Complete!</h2>
        <p className="text-xl text-muted-foreground text-center">{result}</p>
        <p className="text-base text-muted-foreground text-center max-w-md">
          We've selected the best color theme for your vision. The theme will be applied automatically.
        </p>
        <div className="flex gap-3">
          <Button onClick={() => onComplete("")} size="lg" data-testid="button-apply-theme">
            Apply Theme Now
          </Button>
        </div>
      </div>
    );
  }

  const question = colorBlindnessQuestions[currentQuestion];

  return (
    <div className="space-y-6 py-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Question {currentQuestion + 1} of {colorBlindnessQuestions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-secondary rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <Card className="p-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">{question.question}</h3>
            <p className="text-muted-foreground">{question.description}</p>
          </div>

          {/* Show actual Ishihara test images for questions 1 and 5 */}
          {currentQuestion === 0 && (
            <div className="flex justify-center py-6">
              <img 
                src={colorBlindTestImage1} 
                alt="Ishihara color blindness test plate"
                className="w-64 h-64 rounded-lg shadow-md"
                data-testid="colorblind-test-image-1"
              />
            </div>
          )}
          {currentQuestion === 4 && (
            <div className="flex justify-center py-6">
              <img 
                src={colorBlindTestImage5} 
                alt="Ishihara color blindness test plate"
                className="w-64 h-64 rounded-lg shadow-md"
                data-testid="colorblind-test-image-5"
              />
            </div>
          )}

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className="w-full p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-left flex items-center gap-3"
                data-testid={`answer-option-${index}`}
              >
                <Circle className="w-5 h-5 text-muted-foreground" />
                <span className="text-base font-medium">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Skip Button */}
      <div className="flex justify-center">
        <Button 
          variant="ghost" 
          onClick={onSkip}
          data-testid="button-skip-test"
        >
          Skip Test & Choose Manually
        </Button>
      </div>
    </div>
  );
}
