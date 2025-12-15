import React, { useState, useEffect, useRef } from 'react';
import Controls from './components/Controls';
import RiddleAnimation from './components/RiddleAnimation';
import { AnimationState } from './types';

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [step, setStep] = useState<AnimationState>(AnimationState.INTRO);
  
  // Timer reference to manage timeouts
  const timerRef = useRef<number | null>(null);

  // Define the timeline in milliseconds for each step
  // Step 0 -> 1 is immediate upon play
  const TIMINGS = {
    [AnimationState.SETUP]: 2500,       // View "座" and "占" for 2.5s
    [AnimationState.DECONSTRUCT]: 2000, // Remove "坐" animation time
    [AnimationState.MERGE]: 2000,       // Merge "占" animation time
    [AnimationState.REVEAL]: 0          // End state
  };

  const advanceStep = () => {
    setStep((prevStep) => {
      const nextStep = prevStep + 1;
      
      // If we reached the end, stop playing
      if (nextStep > AnimationState.REVEAL) {
        setIsPlaying(false);
        setIsPaused(false);
        return AnimationState.REVEAL;
      }
      return nextStep as AnimationState;
    });
  };

  useEffect(() => {
    // Logic to handle auto-advancement based on state
    if (isPlaying && !isPaused && step < AnimationState.REVEAL) {
      
      // If we are at Intro, we jump to Setup immediately when Play is clicked
      if (step === AnimationState.INTRO) {
        setStep(AnimationState.SETUP);
        return;
      }

      const duration = TIMINGS[step as keyof typeof TIMINGS];
      
      if (duration > 0) {
        timerRef.current = setTimeout(() => {
          advanceStep();
        }, duration);
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isPlaying, isPaused, step]);

  const handlePlay = () => {
    setIsPlaying(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
    // Don't set isPlaying to false, just pause the logic effect
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  const handleReplay = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsPlaying(false);
    setIsPaused(false);
    setStep(AnimationState.INTRO);
    
    // Optional: Auto-start after a small delay to allow reset animation
    setTimeout(() => {
        setIsPlaying(true);
    }, 500);
  };

  return (
    // Changed: Allow vertical scroll (overflow-y-auto) to prevent content cutoff on small screens
    <div className="min-h-screen w-full bg-white relative overflow-y-auto overflow-x-hidden flex flex-col">
      {/* Header / Metadata (Optional visual aid) */}
      <div className="absolute top-4 left-4 text-gray-300 text-xs font-sans z-50 pointer-events-none">
        Interactive Riddle v1.0
      </div>

      {/* Main Stage */}
      <main className="flex-grow w-full">
        <RiddleAnimation step={step} />
      </main>

      {/* Control Bar */}
      <Controls 
        isPlaying={isPlaying && !isPaused} 
        onPlay={handlePlay} 
        onPause={handlePause} 
        onReplay={handleReplay}
        disabled={step === AnimationState.REVEAL}
      />
    </div>
  );
};

export default App;