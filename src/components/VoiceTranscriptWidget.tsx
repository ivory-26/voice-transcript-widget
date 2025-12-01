import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff, Terminal, Radio, RotateCcw } from 'lucide-react';
import { GlowCard } from './ui/GlowCard';
import { AnimatedButton } from './ui/AnimatedButton';
import { useGeminiLive } from '../hooks/useGeminiLive';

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
    reset, 
    analyserRef 
  } = useGeminiLive();
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [transcription]);

  // Visualizer Logic
  useEffect(() => {
    if (!isLive || !analyserRef.current || !canvasRef.current) {
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
        // Clear canvas when stopped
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

  return (
    <GlowCard 
      className={`bg-surface border border-border p-1 flex flex-col h-full w-full relative ${className}`}
      glowColor="rgba(255, 255, 255, 0.15)"
    >
      <div className="h-full w-full bg-white/90 dark:bg-black/80 backdrop-blur-sm p-4 sm:p-6 flex flex-col relative z-10 rounded-sm transition-colors duration-300 overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-4 sm:mb-6 border-b border-border pb-3 sm:pb-4">
            <div className="flex items-center gap-3">
                <motion.div 
                    className={`p-2 rounded-md border transition-colors ${
                        isLive 
                            ? 'bg-green-500/10 border-green-500/20 text-green-500' 
                            : 'bg-zinc-100 dark:bg-white/5 border-zinc-200 dark:border-white/10 text-zinc-400 dark:text-white/50'
                    }`}
                    animate={{ 
                        scale: isLive ? [1, 1.05, 1] : 1,
                    }}
                    transition={{ 
                        duration: 2, 
                        repeat: isLive ? Infinity : 0,
                        ease: "easeInOut"
                    }}
                >
                    <Terminal size={20} />
                </motion.div>
                <div>
                    <h3 className="text-lg font-bold text-primary leading-tight font-mono">KERNEL_TRANSCRIPT</h3>
                    <p className="text-xs text-muted font-mono">v2.5.1 // LIVE_INPUT_STREAM</p>
                </div>
            </div>
            <AnimatePresence>
                {isLive && (
                    <motion.div 
                        className="flex items-center gap-2 px-2 py-1 bg-red-500/10 border border-red-500/20 rounded text-[10px] font-mono text-red-500 uppercase tracking-wider"
                        initial={{ opacity: 0, scale: 0.8, x: 20 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.8, x: 20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div 
                            className="w-1.5 h-1.5 rounded-full bg-red-500"
                            animate={{ opacity: [1, 0.4, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                        />
                        REC
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Main Display Area */}
        <div className="flex-1 flex flex-col relative overflow-hidden min-h-[120px] sm:min-h-[140px]">
             
             <AnimatePresence>
               {!isLive && transcription.length === 0 && (
                <motion.div 
                    className="absolute inset-0 flex flex-col items-center justify-center text-center z-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                >
                    <motion.div
                        animate={{ 
                            scale: [1, 1.1, 1],
                            opacity: [0.2, 0.3, 0.2]
                        }}
                        transition={{ 
                            duration: 3, 
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Radio size={48} className="mx-auto mb-6 text-zinc-300 dark:text-white/20 transition-colors" />
                    </motion.div>
                    <AnimatedButton 
                        onClick={start}
                        icon={Mic}
                        className="px-8 py-3 text-sm font-mono tracking-wider"
                        variant="outline"
                    >
                        INIT_SEQUENCE_START
                    </AnimatedButton>
                </motion.div>
               )}
             </AnimatePresence>

             <div 
                ref={scrollRef}
                className="flex-1 overflow-y-auto font-['Caveat'] text-3xl md:text-5xl leading-relaxed tracking-normal space-y-1 pr-2 custom-scrollbar"
                style={{ scrollBehavior: 'smooth' }}
             >
                {transcription.map((chunk, i) => (
                    <motion.span 
                        key={i} 
                        className="inline-block text-primary mr-1"
                        initial={{ 
                            opacity: 0, 
                            y: 8, 
                            scale: 0.9, 
                            skewX: -15,
                            filter: 'blur(4px)'
                        }}
                        animate={{ 
                            opacity: 1, 
                            y: 0, 
                            scale: 1, 
                            skewX: 0,
                            filter: 'blur(0px)'
                        }}
                        transition={{ 
                            duration: 0.5,
                            ease: [0.2, 0.65, 0.3, 0.9],
                            delay: i * 0.03
                        }}
                        style={{ 
                            textShadow: 'var(--text-shadow-glow)',
                            transformOrigin: 'bottom left'
                        }}
                    >
                        {chunk}
                    </motion.span>
                ))}
                <AnimatePresence>
                    {isLive && (
                        <motion.span 
                            className="inline-block w-2 h-8 bg-primary/80 ml-1 align-bottom mb-2 rounded-full rotate-12"
                            initial={{ opacity: 0, scaleY: 0 }}
                            animate={{ opacity: [0.4, 1, 0.4], scaleY: 1 }}
                            exit={{ opacity: 0, scaleY: 0 }}
                            transition={{ 
                                opacity: { duration: 0.8, repeat: Infinity },
                                scaleY: { duration: 0.2 }
                            }}
                        />
                    )}
                </AnimatePresence>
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

             <AnimatePresence>
                {error && (
                    <motion.div 
                        className="text-red-400 text-xs font-mono mt-4 border-t border-red-500/20 pt-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        &gt;&gt; ERROR: {error}
                    </motion.div>
                )}
             </AnimatePresence>
        </div>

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
                <AnimatePresence mode="popLayout">
                    {transcription.length > 0 && (
                        <motion.button
                            key="reset"
                            onClick={reset}
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-zinc-100 dark:bg-white/5 hover:bg-zinc-200 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 rounded text-xs font-mono text-zinc-600 dark:text-white/60 hover:text-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap"
                            title="Reset / Try Again"
                            initial={{ opacity: 0, scale: 0.8, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.8, x: 20 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <motion.span
                                whileHover={{ rotate: -180 }}
                                transition={{ duration: 0.5 }}
                            >
                                <RotateCcw size={14} className="flex-shrink-0" />
                            </motion.span>
                            <span className="hidden sm:inline">TRY AGAIN</span>
                            <span className="sm:hidden">RESET</span>
                        </motion.button>
                    )}

                    {isLive && (
                        <motion.button 
                            key="stop"
                            onClick={stop}
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded text-xs font-mono text-red-400 hover:text-red-300 transition-colors whitespace-nowrap"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <MicOff size={12} className="flex-shrink-0" /> 
                            <span className="hidden sm:inline">TERMINATE</span>
                            <span className="sm:hidden">STOP</span>
                        </motion.button>
                    )}
                </AnimatePresence>
            </div>
        </div>

      </div>
    </GlowCard>
  );
};
