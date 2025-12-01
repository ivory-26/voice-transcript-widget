import React, { useState } from 'react';
import { Moon, Sun, Mic, Cpu, BarChart2 } from 'lucide-react';
import { VoiceTranscriptWidget } from './components/VoiceTranscriptWidget';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Background Grid */}
      <div className="fixed inset-0 grid-bg opacity-50 pointer-events-none" />
      
      {/* Header */}
      <header className="relative z-10 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-primary font-mono">VOICE_TRANSCRIPT</h1>
            <p className="text-xs text-muted font-mono">Powered by Gemini Live API</p>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-border hover:bg-surface transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
            AI Voice Transcription
          </h2>
          <p className="text-secondary max-w-xl mx-auto">
            Real-time speech-to-text transcription using Google's Gemini Live API. 
            Click the button below to start recording and see your words appear as you speak.
          </p>
        </div>

        {/* Widget Container */}
        <div className="h-[500px] md:h-[600px]">
          <VoiceTranscriptWidget />
        </div>

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-primary mb-2">
              <Mic className="inline-block mr-2 align-text-bottom" size={18} />
              Smart Word Coalescer
            </h3>
            <p className="text-sm text-secondary">
              AI-assisted coalescing of noisy transcription chunks. Preview words instantly while spacing and joins refine in the background. Use <span className="font-mono">TERMINATE</span> to stop and <span className="font-mono">TRY AGAIN</span> to reset.
            </p>
          </div>
          <div className="p-4 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-primary mb-2">
              <Cpu className="inline-block mr-2 align-text-bottom" size={18} />
              AI Powered
            </h3>
            <p className="text-sm text-secondary">
              Uses Google's advanced Gemini Live API for accurate speech recognition.
            </p>
          </div>
          <div className="p-4 bg-surface rounded-lg border border-border">
            <h3 className="font-bold text-primary mb-2">
              <BarChart2 className="inline-block mr-2 align-text-bottom" size={18} />
              Visualizer
            </h3>
            <p className="text-sm text-secondary">
              See audio waveform visualization while recording for visual feedback.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-muted text-sm">
          <p>Voice Transcript Widget • Built with React + Gemini Live API</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
