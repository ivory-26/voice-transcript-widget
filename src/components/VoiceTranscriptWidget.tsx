import React, { useRef, useEffect, useState } from 'react';
import { Mic, MicOff, Terminal, Radio, RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { GlowCard } from './ui/GlowCard';
import { AnimatedButton } from './ui/AnimatedButton';
import { useGeminiLive } from '../hooks/useGeminiLive';
import { useWordCoalescer } from '../hooks/useWordCoalescer';
import { GSAPStrokeWord } from './ui/StrokeText';

interface VoiceTranscriptWidgetProps {
  className?: string;
}

export const VoiceTranscriptWidget: React.FC<VoiceTranscriptWidgetProps> = ({ className = '' }) => {
  const { 
    isLive, 
    transcription, 
    error, 
    start, 
    stop, 
    reset: resetGemini, 
    analyserRef 
  } = useGeminiLive();
  
  // AI-powered word coalescer
  const { 
    words, 
    isProcessing, 
    addChunk, 
    flush, 
    reset: resetCoalescer 
  } = useWordCoalescer();
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerIconRef = useRef<HTMLDivElement>(null);
  const recBadgeRef = useRef<HTMLDivElement>(null);
  const recDotRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const prevWordCountRef = useRef<number>(0);
  const lastChunkIndexRef = useRef<number>(0);

  // Feed new transcription chunks to the coalescer
  useEffect(() => {
    if (transcription.length > lastChunkIndexRef.current) {
      // Get new chunks since last update
      const newChunks = transcription.slice(lastChunkIndexRef.current);
      newChunks.forEach(chunk => addChunk(chunk));
      lastChunkIndexRef.current = transcription.length;
    }
  }, [transcription, addChunk]);

  // Flush coalescer when recording stops
  useEffect(() => {
    if (!isLive && transcription.length > 0) {
      flush();
    }
  }, [isLive, transcription.length, flush]);

  // Header icon animation with GSAP
  useEffect(() => {
    if (!headerIconRef.current) return;
    
    if (isLive) {
      gsap.to(headerIconRef.current, {
        scale: 1.05,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    } else {
      gsap.killTweensOf(headerIconRef.current);
      gsap.to(headerIconRef.current, {
        scale: 1,
        duration: 0.3,
      });
    }
  }, [isLive]);

  // REC badge animation with GSAP
  useEffect(() => {
    if (!recBadgeRef.current || !recDotRef.current) return;
    
    if (isLive) {
      gsap.fromTo(recBadgeRef.current, 
        { opacity: 0, scale: 0.8, x: 20 },
        { opacity: 1, scale: 1, x: 0, duration: 0.3, ease: 'power2.out' }
      );
      
      gsap.to(recDotRef.current, {
        opacity: 0.4,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    } else {
      gsap.to(recBadgeRef.current, {
        opacity: 0,
        scale: 0.8,
        x: 20,
        duration: 0.3,
      });
    }
  }, [isLive]);

  // Cursor blink animation with GSAP
  useEffect(() => {
    if (!cursorRef.current) return;
    
    if (isLive) {
      gsap.fromTo(cursorRef.current,
        { opacity: 0, scaleY: 0 },
        { opacity: 1, scaleY: 1, duration: 0.2 }
      );
      
      gsap.to(cursorRef.current, {
        opacity: 0.4,
        duration: 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        delay: 0.2,
      });
    } else {
      gsap.to(cursorRef.current, {
        opacity: 0,
        scaleY: 0,
        duration: 0.2,
      });
    }
  }, [isLive]);

  // Auto-scroll and track word count for "isNew" detection
  useEffect(() => {
    if (scrollRef.current) {
      gsap.to(scrollRef.current, {
        scrollTop: scrollRef.current.scrollHeight,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
    // Update prev word count after a small delay to allow animation
    const timeout = setTimeout(() => {
      prevWordCountRef.current = words.length;
    }, 100);
    return () => clearTimeout(timeout);
  }, [words]);

  // Visualizer Logic
  useEffect(() => {
    if (!isLive || !analyserRef.current || !canvasRef.current) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      const ctx = canvasRef.current?.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current?.width || 0, canvasRef.current?.height || 0);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const analyser = analyserRef.current;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const isDark = document.documentElement.classList.contains('dark');
      const barWidth = (canvas.width / bufferLength) * 2.5;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = dataArray[i] / 1.5;

        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        if (isDark) {
          gradient.addColorStop(0, 'rgba(34, 211, 238, 0.2)');
          gradient.addColorStop(1, '#ffffff');
        } else {
          gradient.addColorStop(0, 'rgba(8, 145, 178, 0.2)');
          gradient.addColorStop(1, '#09090b');
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, canvas.height - barHeight, barWidth, barHeight, 2);
        ctx.fill();

        x += barWidth + 2;
      }
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isLive, analyserRef]);

  // Button click handlers with GSAP animations
  const handleStart = () => {
    start();
  };

  const handleReset = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    gsap.to(btn, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
    });
    resetCoalescer();
    resetGemini();
    lastChunkIndexRef.current = 0;
  };

  const handleStop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    gsap.to(btn, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
    });
    stop();
  };

  return (
    <GlowCard 
      className={`bg-surface border border-border p-1 flex flex-col h-full w-full relative ${className}`}
      glowColor="rgba(255, 255, 255, 0.15)"
    >
      <div className="h-full w-full bg-white/90 dark:bg-black/80 backdrop-blur-sm p-4 sm:p-6 flex flex-col relative z-10 rounded-sm transition-colors duration-300 overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4 sm:mb-6 border-b border-border pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <div 
              ref={headerIconRef}
              className={`p-2 rounded-md border transition-colors ${
                isLive 
                  ? 'bg-green-500/10 border-green-500/20 text-green-500' 
                  : 'bg-zinc-100 dark:bg-white/5 border-zinc-200 dark:border-white/10 text-zinc-400 dark:text-white/50'
              }`}
            >
              <Terminal size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-primary leading-tight font-mono">KERNEL_TRANSCRIPT</h3>
              <p className="text-xs text-muted font-mono">v2.5.1 // LIVE_INPUT_STREAM</p>
            </div>
          </div>
          
          <div 
            ref={recBadgeRef}
            className="flex items-center gap-2 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-[10px] font-mono text-red-500 uppercase tracking-wider"
            style={{ opacity: 0 }}
          >
            <div 
              ref={recDotRef}
              className="w-1.5 h-1.5 rounded-full bg-red-500"
            />
            REC
          </div>
        </div>

        {/* Smart Word Coalescer Info */}
        <div className="mb-3">
          <div className="p-3 rounded border border-border bg-zinc-50 dark:bg-white/5 text-sm text-muted">
            <strong className="block text-xs font-mono text-primary mb-1">Smart Word Coalescer</strong>
            <div className="text-[13px] leading-snug">
              AI-assisted coalescing of noisy transcription chunks. Shows an immediate preview of words as you speak and refines spacing & joins in the background for higher accuracy. Click <span className="font-mono">TERMINATE</span> to stop the mic and <span className="font-mono">TRY AGAIN</span> to reset.
            </div>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="flex-1 flex flex-col relative overflow-hidden min-h-[120px] sm:min-h-[140px]">
          
          {/* Idle state */}
          {!isLive && transcription.length === 0 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
              <div className="mb-6">
                <Radio size={48} className="mx-auto text-zinc-300 dark:text-white/20 transition-colors animate-pulse" />
              </div>
              
              <AnimatedButton 
                onClick={handleStart}
                icon={Mic}
                className="px-8 py-3 text-sm font-mono tracking-wider"
                variant="outline"
              >
                INIT_SEQUENCE_START
              </AnimatedButton>
            </div>
          )}

          {/* Transcription display */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto leading-relaxed tracking-normal pr-2 custom-scrollbar flex flex-wrap content-start"
          >
            {words.map((word, i) => {
              // Track which words are "new" (appeared since last render)
              const isNew = i >= prevWordCountRef.current;
              return (
                <GSAPStrokeWord 
                  key={`word-${i}-${word}`} 
                  word={word}
                  index={i}
                  isNew={isNew}
                  fontSize={42}
                />
              );
            })}
            
            {/* Cursor */}
            {isLive && (
              <span 
                ref={cursorRef}
                className="inline-block w-1 h-10 bg-primary/80 ml-1 rounded-full"
                style={{ 
                  opacity: 0,
                  transform: 'rotate(12deg)',
                  transformOrigin: 'bottom',
                }}
              />
            )}
          </div>
          
          <style>{`
            :root {
              --text-shadow-glow: 0 0 10px rgba(0,0,0,0.1);
            }
            .dark {
              --text-shadow-glow: 0 0 15px rgba(255,255,255,0.3);
            }
            .custom-scrollbar::-webkit-scrollbar {
              width: 4px;
            }
            .custom-scrollbar::-webkit-scrollbar-track {
              background: var(--surface-color);
            }
            .custom-scrollbar::-webkit-scrollbar-thumb {
              background: var(--border-color);
              border-radius: 2px;
            }
          `}</style>

          {/* Error display */}
          {error && (
            <div className="text-red-400 text-xs font-mono mt-4 border-t border-red-500/20 pt-2">
              &gt;&gt; ERROR: {error}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="h-8 w-32 md:w-48 relative opacity-60 flex-shrink-0">
            <canvas 
              ref={canvasRef} 
              width="200" 
              height="40"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {transcription.length > 0 && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 rounded text-xs font-mono text-zinc-600 dark:text-white/60 hover:text-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap"
                title="Reset / Try Again"
              >
                <RotateCcw size={14} className="flex-shrink-0" />
                <span className="hidden sm:inline">TRY AGAIN</span>
                <span className="sm:hidden">RESET</span>
              </button>
            )}

            {isLive && (
              <button 
                onClick={handleStop}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded text-xs font-mono text-red-400 hover:text-red-300 transition-colors whitespace-nowrap"
              >
                <MicOff size={12} className="flex-shrink-0" /> 
                <span className="hidden sm:inline">TERMINATE</span>
                <span className="sm:hidden">STOP</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </GlowCard>
  );
};
