import React, { useEffect, useMemo } from 'react';
import { motion, useAnimation } from 'motion/react';
import { generateWordPath } from './LetterPaths';

interface HandwrittenTextProps {
  text: string;
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
  duration?: number;
  delay?: number;
  autoReverse?: boolean;
  onAnimationComplete?: () => void;
}

export const HandwrittenText: React.FC<HandwrittenTextProps> = ({
  text,
  className = '',
  strokeColor,
  strokeWidth = 2.5,
  duration = 2,
  delay = 0,
  autoReverse = false,
  onAnimationComplete,
}) => {
  const controls = useAnimation();
  
  // Calculate dimensions based on text
  const charWidth = 20;
  const width = useMemo(() => Math.max(text.length * charWidth, 100), [text]);
  const height = 52; // Height for 26 grid rows
  
  // Generate the SVG path using letter path definitions
  const path = useMemo(() => generateWordPath(text, width, height), [text, width, height]);
  
  useEffect(() => {
    const animate = async () => {
      await controls.start({
        pathLength: 1,
        transition: {
          duration,
          delay,
          ease: [0.2, 0.65, 0.3, 0.9], // Custom easing similar to Swift's easeInOut
        },
      });
      
      onAnimationComplete?.();
      
      if (autoReverse) {
        await controls.start({
          pathLength: 0,
          transition: {
            duration,
            ease: [0.2, 0.65, 0.3, 0.9],
          },
        });
        // Restart animation
        animate();
      }
    };
    
    controls.set({ pathLength: 0 });
    animate();
  }, [text, controls, duration, delay, autoReverse, onAnimationComplete]);
  
  // Determine stroke color from CSS variable or prop
  const resolvedStrokeColor = strokeColor || 'currentColor';
  
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`${className}`}
      style={{ overflow: 'visible' }}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Glow layer */}
      <motion.path
        d={path}
        fill="none"
        stroke={resolvedStrokeColor}
        strokeWidth={strokeWidth * 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={controls}
        style={{
          filter: 'blur(3px)',
          opacity: 0.3,
        }}
      />
      {/* Main stroke */}
      <motion.path
        d={path}
        fill="none"
        stroke={resolvedStrokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={controls}
      />
    </svg>
  );
};

// Animated word component that writes out each word
interface AnimatedWordProps {
  word: string;
  index: number;
  className?: string;
  onComplete?: () => void;
}

export const AnimatedWord: React.FC<AnimatedWordProps> = ({
  word,
  index,
  className = '',
  onComplete,
}) => {
  return (
    <motion.span
      className={`inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.1, delay: index * 0.05 }}
    >
      <HandwrittenText
        text={word}
        duration={Math.min(word.length * 0.15, 1.5)}
        delay={index * 0.3}
        strokeWidth={2}
        onAnimationComplete={onComplete}
      />
    </motion.span>
  );
};

export default HandwrittenText;
