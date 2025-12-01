import React, { useRef, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';

interface StrokeTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  strokeWidth?: number;
  fontSize?: number;
  onComplete?: () => void;
}

/**
 * StrokeText - Renders text as an SVG with animated stroke drawing effect
 * Inspired by Apple's Hello animation from SwiftUI
 * Uses GSAP for smooth, performant animations
 */
export const StrokeText: React.FC<StrokeTextProps> = ({
  text,
  className = '',
  duration = 2,
  delay = 0,
  strokeWidth = 2,
  fontSize = 48,
  onComplete,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    if (!textRef.current || !containerRef.current) return;

    // Get the text element's bounding box
    const bbox = textRef.current.getBBox();
    
    // Create path from text
    // We'll use stroke-dasharray/dashoffset animation on the text itself
    const textElement = textRef.current;
    const length = textElement.getComputedTextLength() * 1.5; // Approximate path length

    // Kill any existing animation
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Set initial state - stroke hidden
    gsap.set(textElement, {
      strokeDasharray: length,
      strokeDashoffset: length,
      fillOpacity: 0,
    });

    // Create GSAP timeline for the animation
    timelineRef.current = gsap.timeline({
      delay,
      onComplete,
    });

    // Animate the stroke drawing - easeInOut like SwiftUI
    timelineRef.current.to(textElement, {
      strokeDashoffset: 0,
      duration: duration,
      ease: 'power2.inOut', // Similar to SwiftUI's easeInOut
    });

    // Fade in the fill after stroke is drawn
    timelineRef.current.to(textElement, {
      fillOpacity: 1,
      duration: duration * 0.3,
      ease: 'power1.out',
    }, `-=${duration * 0.2}`);

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [text, duration, delay, onComplete]);

  // Calculate width based on text length
  const estimatedWidth = text.length * fontSize * 0.6;

  return (
    <div ref={containerRef} className={`inline-block ${className}`}>
      <svg
        width={estimatedWidth}
        height={fontSize * 1.4}
        viewBox={`0 0 ${estimatedWidth} ${fontSize * 1.4}`}
        className="overflow-visible"
      >
        <text
          ref={textRef}
          x="0"
          y={fontSize}
          fontSize={fontSize}
          fontFamily="'Caveat', cursive"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {text}
        </text>
      </svg>
    </div>
  );
};

/**
 * GSAPHelloAnimation - Exact recreation of Apple's Hello animation
 * Uses the same bezier curves from SwiftUI's HelloStartupAnimation.swift
 */
export const GSAPHelloAnimation: React.FC<{ 
  onComplete?: () => void;
  autoReverse?: boolean;
}> = ({ onComplete, autoReverse = true }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Grid configuration: 35 columns x 30 rows (same as Swift)
  const width = 320;
  const height = 120;
  const cols = 35;
  const rows = 30;

  // Grid helper function - maps grid coordinates to pixel coordinates
  const g = (col: number, row: number): [number, number] => {
    return [(col / cols) * width, (row / rows) * height];
  };

  // Exact path from Swift's Hello shape
  const generateHelloPath = (): string => {
    const startPoint = g(2, 18);
    const curves = [
      { p: g(8, 13), cp1: g(4, 18), cp2: g(7, 15) },
      { p: g(6, 13), cp1: g(9, 11), cp2: g(7, 10) },
      { p: g(5, 18), cp1: g(5, 17), cp2: g(5, 18) },
      { p: g(8, 15), cp1: g(5, 17), cp2: g(6, 15) },
      { p: g(10, 18), cp1: g(10, 15), cp2: g(7, 18) },
      { p: g(14, 16), cp1: g(11, 18), cp2: g(13, 17) },
      { p: g(12, 15), cp1: g(15, 15), cp2: g(13, 14) },
      { p: g(14, 18), cp1: g(11, 16), cp2: g(11, 18) },
      { p: g(19, 11), cp1: g(18, 18), cp2: g(21, 11) },
      { p: g(17, 17), cp1: g(19, 11), cp2: g(17, 11) },
      { p: g(24, 11), cp1: g(18, 21), cp2: g(26, 13) },
      { p: g(23, 18), cp1: g(22, 10), cp2: g(20, 18) },
      { p: g(26, 15), cp1: g(25, 18), cp2: g(25, 16) },
      { p: g(28, 14), cp1: g(26, 15), cp2: g(27, 14) },
      { p: g(30, 16), cp1: g(29, 14), cp2: g(30, 15) },
      { p: g(26, 16), cp1: g(30, 17), cp2: g(27, 20) },
      { p: g(28, 14), cp1: g(26, 15), cp2: g(27, 14) },
      { p: g(32, 14), cp1: g(28, 14), cp2: g(31, 15) },
    ];

    let path = `M ${startPoint[0]} ${startPoint[1]}`;
    for (const curve of curves) {
      path += ` C ${curve.cp1[0]} ${curve.cp1[1]}, ${curve.cp2[0]} ${curve.cp2[1]}, ${curve.p[0]} ${curve.p[1]}`;
    }
    return path;
  };

  const helloPath = generateHelloPath();

  useEffect(() => {
    if (!pathRef.current || !glowRef.current) return;

    const path = pathRef.current;
    const glow = glowRef.current;
    const pathLength = path.getTotalLength();

    // Kill existing timeline
    if (timelineRef.current) {
      timelineRef.current.kill();
    }

    // Set initial state
    gsap.set([path, glow], {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength,
    });

    // Create animation function
    const animate = () => {
      timelineRef.current = gsap.timeline({
        repeat: autoReverse ? -1 : 0,
        yoyo: autoReverse,
        delay: 1, // Initial delay like Swift's .delay(1)
        onComplete: !autoReverse ? onComplete : undefined,
      });

      // Animate stroke drawing - duration: 4 like Swift
      timelineRef.current.to([path, glow], {
        strokeDashoffset: 0,
        duration: 4,
        ease: 'power1.inOut', // easeInOut like Swift
      });
    };

    animate();

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [autoReverse, onComplete]);

  return (
    <div className="mb-6">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible max-w-full"
      >
        {/* Glow effect layer */}
        <path
          ref={glowRef}
          d={helloPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-zinc-200 dark:text-white/10"
          style={{ filter: 'blur(8px)' }}
        />
        {/* Main stroke - strokeWidth: 12 like Swift */}
        <path
          ref={pathRef}
          d={helloPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={12}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-zinc-900 dark:text-white"
        />
      </svg>
    </div>
  );
};

/**
 * GSAPStrokeWord - Animated word with stroke drawing effect using GSAP
 */
interface GSAPStrokeWordProps {
  word: string;
  index: number;
  isNew: boolean;
  fontSize?: number;
}

export const GSAPStrokeWord: React.FC<GSAPStrokeWordProps> = ({ 
  word, 
  index, 
  isNew,
  fontSize = 42,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const glowRef = useRef<SVGTextElement>(null);
  const hasAnimated = useRef(false);
  const [actualWidth, setActualWidth] = React.useState<number>(0);

  // Measure actual text width after render
  useLayoutEffect(() => {
    if (textRef.current) {
      const measured = textRef.current.getComputedTextLength();
      setActualWidth(measured + 4); // Add small padding
    }
  }, [word, fontSize]);

  useLayoutEffect(() => {
    if (!textRef.current || !containerRef.current) return;
    if (!isNew && hasAnimated.current) return;

    const text = textRef.current;
    const glow = glowRef.current;
    
    // Get text length for stroke animation
    const length = text.getComputedTextLength() * 2;

    if (isNew) {
      // Set initial state - hidden
      gsap.set(text, {
        strokeDasharray: length,
        strokeDashoffset: length,
        fillOpacity: 0,
        opacity: 1,
      });
      
      if (glow) {
        gsap.set(glow, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0.3,
        });
      }

      // Animate entrance
      gsap.to(containerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
        delay: index * 0.05,
      });

      // Animate stroke drawing
      const tl = gsap.timeline({ delay: index * 0.05 });
      
      // Draw glow first (slightly)
      if (glow) {
        tl.to(glow, {
          strokeDashoffset: 0,
          duration: Math.min(word.length * 0.1 + 0.3, 1.2),
          ease: 'power1.inOut',
        }, 0);
      }

      // Draw main stroke
      tl.to(text, {
        strokeDashoffset: 0,
        duration: Math.min(word.length * 0.1 + 0.3, 1.2),
        ease: 'power1.inOut',
      }, 0);

      // Fade in fill
      tl.to(text, {
        fillOpacity: 1,
        duration: 0.4,
        ease: 'power1.out',
      }, `-=0.3`);

      hasAnimated.current = true;
    } else {
      // Show immediately for non-new words
      gsap.set(text, {
        strokeDasharray: length,
        strokeDashoffset: 0,
        fillOpacity: 1,
        opacity: 1,
      });
      gsap.set(containerRef.current, {
        opacity: 1,
        y: 0,
      });
    }
  }, [word, index, isNew]);

  // Skip empty/whitespace
  if (!word.trim()) {
    return null;
  }

  // Use actual measured width or fallback estimate (tighter calculation)
  const svgWidth = actualWidth > 0 ? actualWidth : word.length * fontSize * 0.5;

  return (
    <span 
      ref={containerRef}
      className="inline-block text-primary"
      style={{ 
        opacity: isNew ? 0 : 1,
        transform: isNew ? 'translateY(8px)' : 'translateY(0)',
        marginRight: '12px', // Proper word spacing
      }}
    >
      <svg
        width={svgWidth}
        height={fontSize * 1.2}
        viewBox={`0 0 ${svgWidth} ${fontSize * 1.2}`}
        className="overflow-visible align-baseline"
        style={{ marginBottom: '-8px', display: 'block' }}
      >
        {/* Glow layer */}
        <text
          ref={glowRef}
          x="0"
          y={fontSize * 0.95}
          fontSize={fontSize}
          fontFamily="'Caveat', cursive"
          fill="none"
          stroke="currentColor"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: 'blur(4px)', opacity: 0.3 }}
        >
          {word}
        </text>
        {/* Main text */}
        <text
          ref={textRef}
          x="0"
          y={fontSize * 0.95}
          fontSize={fontSize}
          fontFamily="'Caveat', cursive"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {word}
        </text>
      </svg>
    </span>
  );
};

export default StrokeText;
