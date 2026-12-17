import { useCallback, useEffect, useRef, useState } from 'react';
import type { IndianLangCode } from '../data/indianLanguages.ts';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const BCP47_MAP: Record<IndianLangCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  bn: 'bn-IN',
  mr: 'mr-IN',
  te: 'te-IN',
  ta: 'ta-IN',
  gu: 'gu-IN',
  kn: 'kn-IN',
  ml: 'ml-IN',
  pa: 'pa-IN',
  or: 'or-IN',
  as: 'as-IN',
  ur: 'ur-IN',
  kok: 'kok-IN',
  mai: 'mai-IN',
  doi: 'doi-IN',
  brx: 'brx-IN',
  sa: 'sa-IN',
  ne: 'ne-NP',
  ks: 'ks-IN',
  mni: 'mni-IN',
  sat: 'sat-IN',
  sd: 'sd-IN'
};

interface UseVoiceDictationOptions {
  langCode: IndianLangCode;
  onTranscript: (text: string, isFinal: boolean) => void;
  onFallbackFocus?: () => void;
}

export function useVoiceDictation({
  langCode,
  onTranscript,
  onFallbackFocus
}: UseVoiceDictationOptions) {
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const onTranscriptRef = useRef(onTranscript);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore stop errors
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
      return;
    }

    setVoiceNotice(null);

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!RecognitionCtor) {
      onFallbackFocus?.();
      setVoiceNotice(
        'Browser speech capture is unavailable here. Use your phone keyboard mic (Gboard / iOS) or OS dictation (Win+H / macOS Dictation) directly in the box.'
      );
      return;
    }

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = BCP47_MAP[langCode] ?? 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceNotice(null);
      };

      recognition.onresult = (event) => {
        let combined = '';
        let finalDetected = false;
        for (let i = 0; i < event.results.length; i += 1) {
          const res = event.results[i];
          if (res?.[0]?.transcript) {
            combined += res[0].transcript;
          }
          if (res?.isFinal) {
            finalDetected = true;
          }
        }
        const cleaned = combined.trim();
        if (cleaned) {
          onTranscriptRef.current(cleaned, finalDetected);
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          onFallbackFocus?.();
          setVoiceNotice(
            'Microphone access is blocked by the browser or iframe policy. Allow microphone access in browser site settings (or open the Dev App URL in a new tab), or dictate directly using Gboard / iOS / Win+H.'
          );
        } else if (event.error === 'no-speech') {
          setVoiceNotice('No speech heard. Tap Voice again or type / use OS keyboard dictation.');
        } else if (event.error !== 'aborted') {
          onFallbackFocus?.();
          setVoiceNotice(
            'Voice input unavailable in this frame—use your OS keyboard mic (Gboard / iOS / Win+H) directly in the text field.'
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      onFallbackFocus?.();
      setVoiceNotice(
        'Voice input could not start here. Use your phone keyboard mic (Gboard / iOS) or OS dictation directly.'
      );
    }
  }, [isListening, langCode, onFallbackFocus, stopListening]);

  return {
    isListening,
    voiceNotice,
    clearVoiceNotice: () => setVoiceNotice(null),
    toggleListening,
    stopListening,
    activeBcp47: BCP47_MAP[langCode] ?? 'en-IN'
  };
}
