import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

interface CoalescerState {
  words: string[];
  isProcessing: boolean;
}

/**
 * useWordCoalescer - AI-powered word coalescer
 * Takes raw transcription chunks and uses Gemini to intelligently 
 * merge them into proper English words based on grammar and context.
 */
export const useWordCoalescer = () => {
  const [state, setState] = useState<CoalescerState>({
    words: [],
    isProcessing: false,
  });
  
  const rawChunksRef = useRef<string[]>([]);
  const processedUpToRef = useRef<number>(0);
  const processingRef = useRef<boolean>(false);
  const aiRef = useRef<GoogleGenAI | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const isResetRef = useRef<boolean>(false); // Flag to abort in-flight requests

  // Initialize AI client
  useEffect(() => {
    if (GEMINI_API_KEY) {
      aiRef.current = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    }
  }, []);

  // Process chunks with AI
  const processChunks = useCallback(async () => {
    if (processingRef.current || !aiRef.current || isResetRef.current) return;
    
    const chunks = rawChunksRef.current;
    const startIdx = processedUpToRef.current;
    
    // Need at least some new chunks to process
    if (chunks.length <= startIdx) return;
    
    processingRef.current = true;
    setState(s => ({ ...s, isProcessing: true }));

    try {
      // Check if reset was called
      if (isResetRef.current) {
        processingRef.current = false;
        return;
      }

      // Get unprocessed chunks
      const newChunks = chunks.slice(startIdx);
      const rawText = newChunks.join('');
      
      // Skip if too short
      if (rawText.trim().length < 2) {
        processingRef.current = false;
        setState(s => ({ ...s, isProcessing: false }));
        return;
      }

      // Check again before API call
      if (isResetRef.current) {
        processingRef.current = false;
        return;
      }

      // Use Gemini to fix the text
      const response = await aiRef.current.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{
          role: 'user',
          parts: [{
            text: `Fix this speech-to-text output by adding proper spaces between words. The input has words merged together or split incorrectly. Return ONLY the corrected text with proper word spacing, nothing else.

Input: "${rawText}"

Corrected text:`
          }]
        }],
        config: {
          temperature: 0.1,
          maxOutputTokens: 500,
        }
      });

      // Check if reset was called while waiting for response
      if (isResetRef.current) {
        processingRef.current = false;
        return;
      }

      const correctedText = response.text?.trim() || rawText;
      
      // Split into words
      const newWords = correctedText.split(/\s+/).filter(w => w.length > 0);
      
      // Update state with new words (only if not reset)
      if (!isResetRef.current) {
        setState(s => ({
          words: [...s.words, ...newWords],
          isProcessing: false,
        }));
        
        // Mark these chunks as processed
        processedUpToRef.current = chunks.length;
      }
      
    } catch (error) {
      // Ignore errors if reset was called
      if (isResetRef.current) {
        processingRef.current = false;
        return;
      }
      
      console.error('Word coalescer error:', error);
      // Fallback: just use raw text split by spaces
      const newChunks = chunks.slice(startIdx);
      const fallbackWords = newChunks.join(' ').split(/\s+/).filter(w => w.length > 0);
      setState(s => ({
        words: [...s.words, ...fallbackWords],
        isProcessing: false,
      }));
      processedUpToRef.current = chunks.length;
    }
    
    processingRef.current = false;
  }, []);

  // Add new chunk from transcription
  const addChunk = useCallback((chunk: string) => {
    // Don't add chunks if reset was called
    if (!chunk.trim() || isResetRef.current) return;
    
    rawChunksRef.current.push(chunk);
    
    // Debounce processing - wait for more chunks before calling AI
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    
    debounceTimerRef.current = setTimeout(() => {
      if (!isResetRef.current) {
        processChunks();
      }
    }, 300); // Wait 300ms for more chunks before processing
  }, [processChunks]);

  // Force process remaining chunks (e.g., when recording stops)
  const flush = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    processChunks();
  }, [processChunks]);

  // Reset everything
  const reset = useCallback(() => {
    console.log('Resetting word coalescer...');
    
    // Set reset flag to abort any in-flight requests
    isResetRef.current = true;
    
    // Clear debounce timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    
    // Clear all refs
    rawChunksRef.current = [];
    processedUpToRef.current = 0;
    processingRef.current = false;
    
    // Clear state
    setState({ words: [], isProcessing: false });
    
    // Reset the abort flag after a tick (allow current operations to see it)
    setTimeout(() => {
      isResetRef.current = false;
    }, 0);
    
    console.log('Word coalescer reset complete');
  }, []);

  return {
    words: state.words,
    isProcessing: state.isProcessing,
    addChunk,
    flush,
    reset,
  };
};
