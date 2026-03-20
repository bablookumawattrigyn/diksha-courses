import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchSpeechToken,
  fetchTransitionAudio,
  ingestModule,
  interactiveQa,
  listIngestModules,
  podcastStreamUrl,
  type IngestPayload,
} from './podcastApi';

type Mode = 'idle' | 'playing_intro' | 'listening_waiting' | 'listening_active' | 'processing' | 'playing_answer';

type SpeechSDKType = any;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

async function loadSpeechSDK(): Promise<SpeechSDKType> {
  const w = window as any;
  if (w.SpeechSDK) return w.SpeechSDK;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://aka.ms/csspeech/jsbrowserpackageraw';
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return (window as any).SpeechSDK;
}

async function checkMicrophonePermission(): Promise<void> {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('Microphone access is not supported in this browser. Please use a modern browser like Chrome, Edge, or Firefox.');
  }
  if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    throw new Error('Microphone access requires HTTPS. Please access this site using HTTPS (https://) instead of HTTP.');
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(t => t.stop());
  } catch (err: any) {
    const name = err?.name;
    let msg = 'Microphone permission denied. ';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      msg +=
        'Please allow microphone access in your browser settings:\n\n' +
        '1. Click the lock/camera icon in your browser address bar\n' +
        '2. Set Microphone to "Allow"\n' +
        '3. Refresh the page and try again';
    } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      msg += 'No microphone found. Please connect a microphone and try again.';
    } else {
      msg += `Error: ${err?.message || name || 'Unknown error'}`;
    }
    throw new Error(msg);
  }
}

export type PodcastFeatureOpenArgs = {
  moduleId: string;
  moduleName: string;
  showJoinConversation: boolean;
  ingestPayload: IngestPayload;
};

export function usePodcastFeature() {
  const [modalOpen, setModalOpen] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [streamUrl, setStreamUrl] = useState<string>('');
  const [isPodcastPlaying, setIsPodcastPlaying] = useState(false);
  const [isPodcastMuted, setIsPodcastMuted] = useState(false);
  const [chapterName, setChapterName] = useState('');
  const [showJoinConversation, setShowJoinConversation] = useState(false);
  const [joinEnabled, setJoinEnabled] = useState(false);
  const [qaStatusText, setQaStatusText] = useState('');
  const [mode, setMode] = useState<Mode>('idle');
  const [currentTimeText, setCurrentTimeText] = useState('0:00');
  const [totalTimeText, setTotalTimeText] = useState('0:00');
  const [progressPct, setProgressPct] = useState(0);

  const podcastAudioRef = useRef<HTMLAudioElement | null>(null);
  const qaAudioRef = useRef<HTMLAudioElement | null>(null);
  const recognizerRef = useRef<any>(null);
  const silenceTimerRef = useRef<number | null>(null);

  const savedPositionRef = useRef<{ time: number; wasPlaying: boolean } | null>(null);
  const accumulatedTextRef = useRef<string>('');
  const lastSpeechTimeRef = useRef<number | null>(null);
  const hasSpokenRef = useRef<boolean>(false);

  const moduleIdRef = useRef<string>('');
  const ingestPayloadRef = useRef<IngestPayload | null>(null);
  const pollAbortRef = useRef<AbortController | null>(null);

  const isQAMode = useMemo(() => mode !== 'idle', [mode]);

  const closeAll = useCallback(() => {
    setModalOpen(false);
    setPopupVisible(false);
    setStreamUrl('');
    setIsPodcastPlaying(false);
    setIsPodcastMuted(false);
    setCurrentTimeText('0:00');
    setTotalTimeText('0:00');
    setProgressPct(0);
    setQaStatusText('');
    setMode('idle');
    setJoinEnabled(false);
    accumulatedTextRef.current = '';
    lastSpeechTimeRef.current = null;
    hasSpokenRef.current = false;

    if (silenceTimerRef.current) {
      window.clearInterval(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }

    if (recognizerRef.current) {
      try {
        recognizerRef.current.stopContinuousRecognitionAsync?.();
      } catch {}
      recognizerRef.current = null;
    }

    if (qaAudioRef.current) {
      qaAudioRef.current.pause();
      qaAudioRef.current.currentTime = 0;
    }

    if (podcastAudioRef.current) {
      podcastAudioRef.current.pause();
      podcastAudioRef.current.currentTime = 0;
    }

    pollAbortRef.current?.abort();
    pollAbortRef.current = null;
  }, []);

  const open = useCallback((args: PodcastFeatureOpenArgs) => {
    moduleIdRef.current = args.moduleId;
    ingestPayloadRef.current = args.ingestPayload;
    setChapterName(args.moduleName || 'Chapter Podcast');
    setShowJoinConversation(args.showJoinConversation);
    setModalOpen(true);
    setQaStatusText('');
    setMode('idle');
    setPopupVisible(false);
    setStreamUrl('');
    setIsPodcastPlaying(false);
    setIsPodcastMuted(false);
    setCurrentTimeText('0:00');
    setTotalTimeText('0:00');
    setProgressPct(0);
  }, []);

  const pollUntilReady = useCallback(async (moduleId: string) => {
    let attempts = 0;
    const maxAttempts = 200;
    const delayMs = 3000;
    while (attempts < maxAttempts) {
      attempts += 1;
      const modules = await listIngestModules();
      const m = modules.find(x => x.module_id === moduleId);
      const status = m?.status;
      if (status === 'ready') return;
      if (status === 'failed') throw new Error('Podcast generation failed');
      await new Promise(r => setTimeout(r, delayMs));
    }
    throw new Error('Podcast generation timeout');
  }, []);

  const startGeneration = useCallback(async () => {
    const moduleId = moduleIdRef.current;
    const payload = ingestPayloadRef.current;
    if (!moduleId || !payload) return;

    // Start ingest and poll
    await ingestModule(payload);
    await pollUntilReady(moduleId);

    // Close modal and show popup with stream URL
    setModalOpen(false);
    setPopupVisible(true);
    setStreamUrl(podcastStreamUrl(moduleId));
  }, [pollUntilReady]);

  useEffect(() => {
    if (!modalOpen) return;
    // kick off generation when modal is opened
    startGeneration().catch(err => {
      setQaStatusText(String(err?.message || err));
    });
  }, [modalOpen, startGeneration]);

  // When popup is visible, the <audio> element mounts. Set src then.
  useEffect(() => {
    if (!popupVisible) return;
    if (!streamUrl) return;
    const audio = podcastAudioRef.current;
    if (!audio) return;
    // Reset any previous playback UI + ensure audio starts from 0
    setIsPodcastPlaying(false);
    setCurrentTimeText('0:00');
    setTotalTimeText('0:00');
    setProgressPct(0);
    audio.src = streamUrl;
    audio.volume = 1;
    audio.muted = false;
    setIsPodcastMuted(false);
    audio.currentTime = 0;
    audio.load();
  }, [popupVisible, streamUrl]);

  const onTimeUpdate = useCallback(() => {
    const audio = podcastAudioRef.current;
    if (!audio || !audio.duration || Number.isNaN(audio.duration)) return;
    const current = audio.currentTime;
    const total = audio.duration;
    setProgressPct((current / total) * 100);
    setCurrentTimeText(formatTime(current));
    setTotalTimeText(formatTime(total - current));
  }, []);

  const onPlay = useCallback(() => {
    setIsPodcastPlaying(true);
    if (showJoinConversation) setJoinEnabled(true);
  }, [showJoinConversation]);

  const onPause = useCallback(() => {
    setIsPodcastPlaying(false);
    if (showJoinConversation && !isQAMode) setJoinEnabled(false);
  }, [showJoinConversation, isQAMode]);

  const togglePlay = useCallback(async () => {
    const audio = podcastAudioRef.current;
    if (!audio || !audio.src) return;

    // When user plays/pauses podcast, stop any Q&A audio/recognition (same intent as legacy)
    if (qaAudioRef.current) qaAudioRef.current.pause();
    if (recognizerRef.current) {
      try {
        recognizerRef.current.stopContinuousRecognitionAsync?.();
      } catch {}
      recognizerRef.current = null;
    }
    if (isQAMode) {
      setMode('idle');
      setQaStatusText('');
    }

    if (audio.paused) {
      audio.volume = 1;
      audio.muted = false;
      await audio.play();
    } else {
      audio.pause();
    }
  }, [isQAMode]);

  const toggleMute = useCallback(() => {
    const audio = podcastAudioRef.current;
    if (!audio || !audio.src) return;
    audio.muted = !audio.muted;
    setIsPodcastMuted(audio.muted);
    if (qaAudioRef.current) qaAudioRef.current.muted = audio.muted;
  }, []);

  const replay = useCallback(async () => {
    if (isQAMode) return;
    const audio = podcastAudioRef.current;
    if (!audio || !audio.src) return;
    audio.currentTime = 0;
    audio.volume = 1;
    audio.muted = false;
    await audio.play();
  }, [isQAMode]);

  const playBlobOnce = useCallback(async (blob: Blob) => {
    if (!qaAudioRef.current) qaAudioRef.current = new Audio();
    const qaAudio = qaAudioRef.current;
    const url = URL.createObjectURL(blob);
    qaAudio.src = url;
    const podcastAudio = podcastAudioRef.current;
    if (podcastAudio) qaAudio.muted = podcastAudio.muted;
    await new Promise<void>((resolve, reject) => {
      qaAudio.onended = () => {
        URL.revokeObjectURL(url);
        resolve();
      };
      qaAudio.onerror = () => reject(new Error('Q&A audio error'));
      qaAudio.play().catch(reject);
    });
  }, []);

  const synthesizeAndPlaySsml = useCallback(async (SpeechSDK: SpeechSDKType, token: { token: string; region: string }, ssml: string) => {
    const speechConfig = SpeechSDK.SpeechConfig.fromAuthorizationToken(token.token, token.region);
    speechConfig.speechSynthesisOutputFormat = SpeechSDK.SpeechSynthesisOutputFormat.Audio16Khz128KBitRateMonoMp3;
    await new Promise<void>((resolve, reject) => {
      const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, null);
      synthesizer.speakSsmlAsync(
        ssml,
        (result: any) => {
          synthesizer.close();
          if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
            const blob = new Blob([result.audioData], { type: 'audio/mp3' });
            playBlobOnce(blob).then(resolve).catch(reject);
          } else {
            reject(new Error(result.errorDetails || 'Synthesis failed'));
          }
        },
        (err: any) => {
          synthesizer.close();
          reject(err);
        },
      );
    });
  }, [playBlobOnce]);

  const resumePodcast = useCallback(async () => {
    const audio = podcastAudioRef.current;
    const saved = savedPositionRef.current;
    if (!audio || !saved) {
      setMode('idle');
      setQaStatusText('');
      return;
    }
    audio.currentTime = saved.time;
    if (saved.wasPlaying) {
      try {
        await audio.play();
      } catch {}
    }
    setMode('idle');
    setQaStatusText('');
  }, []);

  const processQuestion = useCallback(
    async (question: string) => {
      setMode('processing');
      setQaStatusText('Processing your question request please wait...');

      const moduleId = moduleIdRef.current || 'audio-section-unknown';
      const languagePreset = 'indian_english';
      const data = await interactiveQa(moduleId, question, languagePreset);

      const SpeechSDK = await loadSpeechSDK();
      const token = await fetchSpeechToken();

      setMode('playing_answer');
      setQaStatusText('Playing answer...');

      await synthesizeAndPlaySsml(SpeechSDK, token, data.answer_ssml);

      // return_to_podcast transition (cached audio)
      try {
        const blob = await fetchTransitionAudio(languagePreset, 'return_to_podcast');
        await playBlobOnce(blob);
      } catch {
        if (data.transition_out_ssml) {
          await synthesizeAndPlaySsml(SpeechSDK, token, data.transition_out_ssml);
        }
      }

      setTimeout(() => void resumePodcast(), 300);
    },
    [playBlobOnce, resumePodcast, synthesizeAndPlaySsml],
  );

  const stopQAListening = useCallback(() => {
    const rec = recognizerRef.current;
    if (!rec || (mode !== 'listening_waiting' && mode !== 'listening_active')) return;
    setMode('processing');
    setQaStatusText('Processing your question request please wait...');

    try {
      rec.stopContinuousRecognitionAsync?.(
        () => {
          recognizerRef.current = null;
          const question = accumulatedTextRef.current.trim();
          if (!question) {
            setQaStatusText('No question detected. Try again!');
            setTimeout(() => resumePodcast(), 2000);
            return;
          }
          processQuestion(question).catch(err => {
            setQaStatusText(`Error: ${String(err?.message || err)}`);
            setTimeout(() => resumePodcast(), 2000);
          });
        },
        () => {
          recognizerRef.current = null;
          setQaStatusText('No question detected');
          setTimeout(() => resumePodcast(), 2000);
        },
      );
    } catch {
      recognizerRef.current = null;
      setQaStatusText('No question detected');
      setTimeout(() => resumePodcast(), 2000);
    }
  }, [mode, processQuestion, resumePodcast]);

  const beginListening = useCallback(
    async (authToken: string, region: string) => {
      await checkMicrophonePermission();
      const SpeechSDK = await loadSpeechSDK();

      const speechConfig = SpeechSDK.SpeechConfig.fromAuthorizationToken(authToken, region);
      speechConfig.speechRecognitionLanguage = 'en-IN';
      const autoDetectConfig = SpeechSDK.AutoDetectSourceLanguageConfig.fromLanguages(['hi-IN', 'en-IN', 'en-US']);
      const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();

      const recognizer = SpeechSDK.SpeechRecognizer.FromConfig(speechConfig, autoDetectConfig, audioConfig);
      recognizerRef.current = recognizer;

      accumulatedTextRef.current = '';
      hasSpokenRef.current = false;
      lastSpeechTimeRef.current = null;

      setMode('listening_waiting');
      setQaStatusText('Listening... Speak now!');

      recognizer.recognizing = (_s: any, e: any) => {
        if (e?.result?.text?.trim?.()) {
          lastSpeechTimeRef.current = Date.now();
          hasSpokenRef.current = true;
          setMode('listening_active');
          setQaStatusText('Listening... (click on speak now button when you pause or stop speaking)');
        }
      };
      recognizer.recognized = (_s: any, e: any) => {
        const text = e?.result?.text;
        if (text && String(text).trim().length > 0) {
          accumulatedTextRef.current += ` ${text}`;
          lastSpeechTimeRef.current = Date.now();
          hasSpokenRef.current = true;
          setMode('listening_active');
        }
      };

      recognizer.startContinuousRecognitionAsync(
        () => {
          const startedAt = Date.now();
          if (silenceTimerRef.current) window.clearInterval(silenceTimerRef.current);
          silenceTimerRef.current = window.setInterval(() => {
            const now = Date.now();
            if (!recognizerRef.current) return;
            if (!hasSpokenRef.current) {
              if (now - startedAt > 8000) {
                stopQAListening();
              }
              return;
            }
            const last = lastSpeechTimeRef.current;
            if (last && now - last > 2000) {
              stopQAListening();
            }
          }, 500);
        },
        () => {
          recognizerRef.current = null;
          setQaStatusText('Failed to start speech recognition');
          setTimeout(() => resumePodcast(), 2000);
        },
      );
    },
    [resumePodcast, stopQAListening],
  );

  const startQA = useCallback(async () => {
    const podcastAudio = podcastAudioRef.current;
    if (!podcastAudio || !podcastAudio.src) {
      alert('No podcast audio loaded. Please generate podcast first.');
      return;
    }

    // Save current position and pause podcast
    savedPositionRef.current = { time: podcastAudio.currentTime, wasPlaying: !podcastAudio.paused };

    setMode('playing_intro');
    setQaStatusText('"Please wait to complete intro and then speak..."');
    podcastAudio.pause();

    const languagePreset = 'indian_english';
    const tokenData = await fetchSpeechToken();
    const introBlob = await fetchTransitionAudio(languagePreset, 'viewer_question_intro');
    await playBlobOnce(introBlob);
    await beginListening(tokenData.token, tokenData.region);
  }, [beginListening, playBlobOnce]);

  const onJoinConversationClick = useCallback(() => {
    if (!showJoinConversation) return;
    if (!joinEnabled && !isQAMode) return;

    if (mode === 'idle') {
      startQA().catch(err => {
        alert(String(err?.message || err));
        resumePodcast();
      });
    } else if (mode === 'listening_waiting' || mode === 'listening_active') {
      stopQAListening();
    } else if (mode === 'playing_answer') {
      if (qaAudioRef.current) qaAudioRef.current.pause();
      resumePodcast();
    }
  }, [isQAMode, joinEnabled, mode, resumePodcast, showJoinConversation, startQA, stopQAListening]);

  return {
    modalOpen,
    popupVisible,
    streamUrl,
    isPodcastPlaying,
    isPodcastMuted,
    chapterName,
    showJoinConversation,
    joinEnabled: joinEnabled || isQAMode,
    qaStatusText,
    mode,
    currentTimeText,
    totalTimeText,
    progressPct,
    podcastAudioRef,
    open,
    closeAll,
    onTimeUpdate,
    onPlay,
    onPause,
    togglePlay,
    toggleMute,
    replay,
    onJoinConversationClick,
  };
}

