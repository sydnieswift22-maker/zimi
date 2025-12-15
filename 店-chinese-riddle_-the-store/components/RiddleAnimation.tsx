import React from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { AnimationState } from '../types';

interface RiddleAnimationProps {
  step: AnimationState;
}

const RiddleAnimation: React.FC<RiddleAnimationProps> = ({ step }) => {
  const characterVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
    exit: { opacity: 0, transition: { duration: 0.5 } }
  };

  return (
    // Main container with padding-bottom to accommodate fixed controls
    <div className="w-full min-h-screen flex flex-col items-center justify-center relative font-kaiti pt-10 pb-32 overflow-x-hidden">
      
      {/* ---------------- STEP 0: INTRO ---------------- */}
      <AnimatePresence mode="wait">
        {step === AnimationState.INTRO && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
            className="text-center px-4 max-w-4xl absolute inset-0 m-auto h-fit"
          >
            <h1 className="text-5xl md:text-7xl mb-12 font-bold text-gray-800 tracking-wider leading-tight">
              谜面：占座而不坐
            </h1>
            <p className="text-2xl md:text-4xl text-gray-500 font-serif italic leading-relaxed">
              "Occupying a seat but not sitting down."
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---------------- MAIN ANIMATION + RESULT ---------------- */}
      {/* Rendered only after Intro to prevent overlap */}
      {step > AnimationState.INTRO && (
        <div className="flex flex-col items-center justify-center w-full space-y-4 md:space-y-8">
            
            {/* VISUAL STAGE */}
            {/* The wrapper scales down on small screens to ensure the composite character stays intact */}
            <div className="relative w-full flex justify-center items-center h-[280px] sm:h-[350px] shrink-0">
                <div className="relative flex justify-center items-center transform scale-[0.7] sm:scale-90 md:scale-100 origin-center transition-transform duration-500">
                    
                    {/* LEFT CONTAINER: Transforms from 座 to 店 */}
                    {/* Size reduced from 300px to 220px */}
                    <motion.div 
                        className="relative w-[220px] h-[220px]" 
                        initial="hidden"
                        animate="visible"
                        variants={characterVariants}
                    >
                        {/* 广 (Shelter Radical) - Static base - Reduced to 220px */}
                        <motion.div 
                            className="absolute top-0 left-0 text-[220px] leading-none text-gray-800 z-20 pointer-events-none select-none"
                            layoutId="radical-guang"
                        >
                            广
                        </motion.div>

                        {/* 坐 (Sit) - The part that leaves */}
                        <AnimatePresence>
                            {step < AnimationState.MERGE && (
                                <motion.div
                                    key="part-zuo"
                                    // Manually positioned to nest inside 广 (values tweaked for 220px parent)
                                    className="absolute top-[90px] left-[55px] text-[130px] leading-none text-gray-700 select-none"
                                    initial={{ opacity: 1, y: 0, color: '#374151' }}
                                    animate={
                                        step === AnimationState.DECONSTRUCT
                                            ? { 
                                                y: 300, 
                                                opacity: 0, 
                                                rotate: 25,
                                                color: '#ef4444' // Highlights removal
                                            }
                                            : { opacity: 1, y: 0 }
                                    }
                                    transition={{ duration: 1.2, ease: "backIn" }}
                                >
                                    坐
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* 占 (Occupy) - The part that enters */}
                        {step >= AnimationState.MERGE && (
                             <motion.div
                                layoutId="part-zhan-move"
                                className="absolute top-[90px] left-[55px] text-[130px] leading-none text-gray-800 select-none"
                                transition={{ duration: 1.5, type: "spring", bounce: 0.2 }}
                             >
                                占
                             </motion.div>
                        )}
                    </motion.div>

                    {/* RIGHT CONTAINER: The source of 占 */}
                    {step < AnimationState.MERGE && (
                         <motion.div 
                            className="relative w-[220px] h-[220px] ml-4 md:ml-24"
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, scale: 0.8, x: -50 }}
                            transition={{ duration: 0.5 }}
                            variants={characterVariants}
                         >
                            <motion.div
                                layoutId="part-zhan-move"
                                className="absolute inset-0 flex items-center justify-center text-[220px] leading-none text-gray-800 select-none"
                            >
                                占
                            </motion.div>
                         </motion.div>
                    )}
                </div>
            </div>

            {/* EXPLANATION TEXT */}
            <AnimatePresence>
                {step === AnimationState.REVEAL && (
                    <motion.div
                        key="explanation"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="w-full max-w-2xl px-6 text-center z-10"
                    >
                         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm space-y-4">
                            <h2 className="text-2xl md:text-3xl text-gray-900 font-kaiti mb-2">
                              谜底：<span className="text-red-600 font-bold text-4xl align-middle">店</span>
                            </h2>
                            
                            <div className="w-full h-px bg-gray-200 my-2"></div>
                            
                            <div className="space-y-3">
                                <p className="text-lg md:text-xl text-gray-800 font-kaiti leading-relaxed">
                                  <span className="font-bold">占座而不坐：</span>
                                  “座”去掉“坐”，剩下“广”，与“占”组合成“店”。
                                </p>
                                <p className="text-sm md:text-base text-gray-600 font-sans leading-relaxed text-justify md:text-center">
                                  <span className="font-bold text-gray-800">Explanation: </span>
                                  占座而不坐 (zhàn zuò ér bù zuò): The "座" (seat) loses its "坐" (sit) component, leaving "广" (shelter radical), combined with "占" (to occupy) to form 店.
                                </p>
                            </div>
                         </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default RiddleAnimation;