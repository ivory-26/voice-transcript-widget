# Voice Transcript Widget

A standalone AI-powered voice transcription widget using Google's Gemini Live API. This widget provides real-time speech-to-text transcription with a beautiful, responsive UI.

## Features

- 🎤 **Real-time Transcription**: Live speech-to-text as you speak
- 🤖 **Gemini Live API**: Powered by Google's advanced AI model
- 📊 **Audio Visualizer**: Real-time waveform visualization
- 🌙 **Dark/Light Mode**: Beautiful UI with theme toggle
- 📱 **Responsive Design**: Works on desktop and mobile
- ✨ **Animated Text**: Handwriting-style text reveal animation

## Prerequisites

- Node.js 18+ 
- A Google Gemini API Key (get one from [AI Studio](https://aistudio.google.com/app/apikey))

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure API Key**:
   - Copy `.env.example` to `.env`
   - Add your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## Usage

1. Click the **"INIT_SEQUENCE_START"** button to begin recording
2. Allow microphone access when prompted
3. Speak into your microphone - text will appear in real-time
4. Click **"TERMINATE"** to stop recording
5. Click **"TRY AGAIN"** to reset and start over

## Project Structure

```
voice-transcript-widget/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── AnimatedButton.tsx   # Animated button component
│   │   │   └── GlowCard.tsx         # Card with glow effect
│   │   └── VoiceTranscriptWidget.tsx # Main widget component
│   ├── hooks/
│   │   └── useGeminiLive.ts         # Gemini Live API hook
│   ├── App.tsx                       # Main app component
│   ├── main.tsx                      # Entry point
│   └── index.css                     # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Tech Stack

- **React 19** - UI Framework
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **@google/genai** - Gemini AI SDK

## Customization

### Changing the Theme Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --bg-color: #ffffff;
  --text-primary: #09090b;
  /* ... other variables */
}

.dark {
  --bg-color: #09090b;
  --text-primary: #ffffff;
  /* ... other variables */
}
```

### Using the Widget Component

You can import and use the widget in your own projects:

```tsx
import { VoiceTranscriptWidget } from './components/VoiceTranscriptWidget';

function App() {
  return (
    <div className="h-[500px]">
      <VoiceTranscriptWidget />
    </div>
  );
}
```

## API Reference

### useGeminiLive Hook

```tsx
const {
  isLive,        // boolean - recording state
  transcription, // string[] - transcribed text chunks
  error,         // string | null - error message
  start,         // () => void - start recording
  stop,          // () => void - stop recording
  reset,         // () => void - reset state
  analyserRef,   // ref to AnalyserNode for visualization
} = useGeminiLive();
```

## License

MIT License - feel free to use in your own projects!

## Credits

Extracted from the [dev-e-portfolio](https://github.com/yashhh-23/dev-e-portfolio) project.
