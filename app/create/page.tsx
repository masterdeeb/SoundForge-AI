"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2, Upload, Play, Pause, Download, RefreshCw, Settings2, Music,
  SlidersHorizontal, FileAudio, Loader2, ArrowLeft, Sparkles, Edit3, Volume2,
  Cloud, Clapperboard, MousePointerClick, Rocket, Leaf, Bird, Car, Crosshair,
  CloudLightning, Ghost, Smile, Mic, Cpu, Bomb, Wind, Zap, MonitorX, MicVocal,
  Users, Settings, Droplets, Flame, Footprints, Repeat, ChevronDown, ChevronUp,
  Layers
} from "lucide-react";
import Link from "next/link";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

const CATEGORIES = [
  { name: "Ambient", icon: Cloud },
  { name: "Cinematic Hit", icon: Clapperboard },
  { name: "UI Interaction", icon: MousePointerClick },
  { name: "Sci-Fi", icon: Rocket },
  { name: "Nature", icon: Leaf },
  { name: "Animal", icon: Bird },
  { name: "Vehicle", icon: Car },
  { name: "Weapon", icon: Crosshair },
  { name: "Magic Spell", icon: Wand2 },
  { name: "Footsteps", icon: Footprints },
  { name: "Weather", icon: CloudLightning },
  { name: "Horror", icon: Ghost },
  { name: "Cartoon", icon: Smile },
  { name: "Foley", icon: Mic },
  { name: "Electronic", icon: Cpu },
  { name: "Explosion", icon: Bomb },
  { name: "Whoosh", icon: Wind },
  { name: "Impact", icon: Zap },
  { name: "Glitch", icon: MonitorX },
  { name: "Musical", icon: Music },
  { name: "Voice/Vocal", icon: MicVocal },
  { name: "Crowd", icon: Users },
  { name: "Machinery", icon: Settings },
  { name: "Water", icon: Droplets },
  { name: "Fire", icon: Flame }
];

import { useLanguage } from "@/components/language-provider";

const audioBufferToWav = (buffer: AudioBuffer) => {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;

  const result = new Float32Array(buffer.length * numChannels);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < buffer.length; i++) {
      result[i * numChannels + channel] = channelData[i];
    }
  }

  const dataLength = result.length * (bitDepth / 8);
  const bufferLength = 44 + dataLength;
  const arrayBuffer = new ArrayBuffer(bufferLength);
  const view = new DataView(arrayBuffer);

  const writeString = (view: DataView, offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataLength, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitDepth / 8), true);
  view.setUint16(32, numChannels * (bitDepth / 8), true);
  view.setUint16(34, bitDepth, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataLength, true);

  const offset = 44;
  for (let i = 0; i < result.length; i++) {
    const s = Math.max(-1, Math.min(1, result[i]));
    view.setInt16(offset + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }

  return new Blob([view], { type: 'audio/wav' });
};

function CreatePageContent() {
  const { t, language } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);
  const searchParams = useSearchParams();
  const initialPrompt = searchParams.get("prompt") || "";
  const initialDuration = searchParams.get("duration") || "3";
  const initialIsLoop = searchParams.get("isLoop") === "true";
  const initialEnhancePrompt = searchParams.get("enhancePrompt") === "true";
  const autoGenerate = searchParams.get("autoGenerate") === "true";

  const [prompt, setPrompt] = useState(initialPrompt);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<null | { id: string; name: string; duration: string; audioUrl?: string; enhancedPrompt?: string }>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [editPrompt, setEditPrompt] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [duration, setDuration] = useState(initialDuration);
  const [isLoop, setIsLoop] = useState(initialIsLoop);
  const [enhancePrompt, setEnhancePrompt] = useState(initialEnhancePrompt);
  const [showCategories, setShowCategories] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [customApiKey, setCustomApiKey] = useState("");
  
  // Web Audio API refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const startTimeRef = useRef<number>(0);
  const pauseTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);
  const isPlayingRef = useRef(false);
  const isLoopRef = useRef(initialIsLoop);
  const isScrubbingRef = useRef(false);
  const hasAutoGenerated = useRef(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const waveformRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const key = localStorage.getItem("custom_elevenlabs_key");
    if (key) setCustomApiKey(key);
  }, []);

  useEffect(() => {
    isLoopRef.current = isLoop;
  }, [isLoop]);

  useEffect(() => {
    if (!isMounted) return;
    if (autoGenerate && !hasAutoGenerated.current) {
      hasAutoGenerated.current = true;
      // Use a timeout to ensure state is settled and handleGenerate uses correct values
      setTimeout(() => {
        handleGenerate();
      }, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoGenerate, isMounted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (sourceNodeRef.current) {
        try { sourceNodeRef.current.stop(); } catch (e) {}
        sourceNodeRef.current.disconnect();
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Update loop state of playing audio
  useEffect(() => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.loop = isLoop;
    }
  }, [isLoop]);

  const saveSettings = () => {
    if (customApiKey) {
      localStorage.setItem("custom_elevenlabs_key", customApiKey);
    } else {
      localStorage.removeItem("custom_elevenlabs_key");
    }
    setIsSettingsOpen(false);
  };

  if (!isMounted) return null;

  const generateWithElevenLabs = async (finalPrompt: string, durationStr: string) => {
    const customApiKey = localStorage.getItem("custom_elevenlabs_key");
    const elevenLabsApiKey = customApiKey || process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY;
    
    if (!elevenLabsApiKey) {
      throw new Error("ElevenLabs API key is not configured. Please add NEXT_PUBLIC_ELEVENLABS_API_KEY to your secrets or provide a custom key.");
    }

    const response = await fetch("https://api.elevenlabs.io/v1/sound-generation", {
      method: "POST",
      headers: {
        "xi-api-key": elevenLabsApiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: finalPrompt,
        duration_seconds: durationStr ? parseInt(durationStr) : 5,
        prompt_influence: 0.8,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = errorText;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.detail?.message || errorJson.detail || errorText;
      } catch (e) {
        // Ignore JSON parse error
      }
      throw new Error(`ElevenLabs API error: ${response.status} - ${errorMessage}`);
    }

    const blob = await response.blob();
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const handleGenerate = async () => {
    if (!prompt && !uploadedFile) return;
    setIsGenerating(true);
    stopAudio();
    setResult(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setAudioDuration(0);
    
    try {
      const formData = new FormData();
      formData.append("prompt", prompt || "Generated Audio based on reference");
      formData.append("duration", duration);
      formData.append("isLoop", isLoop.toString());
      formData.append("enhancePrompt", enhancePrompt.toString());
      if (uploadedFile) {
        formData.append("file", uploadedFile);
      }
      
      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate prompt");
      }

      const finalPrompt = data.finalPrompt || prompt;
      const audioUrl = await generateWithElevenLabs(finalPrompt, duration);
      
      const newResult = {
        id: "snd_" + Math.random().toString(36).substr(2, 9),
        name: data.name,
        duration: duration + "s",
        audioUrl: audioUrl,
        enhancedPrompt: data.enhancedPrompt
      };
      setResult(newResult);
      
      // Save to Supabase (Mocked since auth is removed)
      try {
        await supabase.from('works').insert({
          uid: 'mock-uid',
          name: data.name,
          duration: duration + "s",
          audioUrl: audioUrl,
          enhancedPrompt: data.enhancedPrompt || "",
        })
      } catch (e) {
        console.error("Failed to save work to Supabase", e);
      }
      
      // Pre-load audio for Web Audio API
      if (audioUrl) {
        try {
          const response = await fetch(audioUrl);
          const arrayBuffer = await response.arrayBuffer();
          if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            await audioContextRef.current.close();
          }
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          audioContextRef.current = audioCtx;
          const decodedBuffer = await audioCtx.decodeAudioData(arrayBuffer);
          audioBufferRef.current = decodedBuffer;
          setAudioDuration(decodedBuffer.duration);
        } catch (e) {
          console.error("Failed to decode audio for gapless playback", e);
        }
      }
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to generate audio. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEdit = async () => {
    if (!editPrompt || !result || !result.audioUrl) return;
    setIsGenerating(true);
    stopAudio();
    
    try {
      const formData = new FormData();
      formData.append("prompt", editPrompt);
      formData.append("originalPrompt", result.name);
      formData.append("duration", duration);
      formData.append("isLoop", isLoop.toString());
      formData.append("enhancePrompt", "true");

      // Convert current audio data URI to Blob
      const base64Data = result.audioUrl.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'audio/mpeg' });
      
      formData.append("file", blob, "reference.mp3");

      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to refine prompt");
      }

      const finalPrompt = data.finalPrompt || editPrompt;
      const audioUrl = await generateWithElevenLabs(finalPrompt, duration);
      
      const newResult = {
        id: "snd_" + Math.random().toString(36).substr(2, 9),
        name: editPrompt,
        duration: duration + "s",
        audioUrl: audioUrl,
        enhancedPrompt: data.enhancedPrompt
      };
      setResult(newResult);
      
      // Save to Supabase (Mocked since auth is removed)
      try {
        await supabase.from('works').insert({
          uid: 'mock-uid',
          name: editPrompt,
          duration: duration + "s",
          audioUrl: audioUrl,
          enhancedPrompt: data.enhancedPrompt || "",
        })
      } catch (e) {
        console.error("Failed to save work to Supabase", e);
      }
      
      // Pre-load audio for Web Audio API
      if (audioUrl) {
        try {
          const response = await fetch(audioUrl);
          const arrayBuffer = await response.arrayBuffer();
          if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
            await audioContextRef.current.close();
          }
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          audioContextRef.current = audioCtx;
          const decodedBuffer = await audioCtx.decodeAudioData(arrayBuffer);
          audioBufferRef.current = decodedBuffer;
          setAudioDuration(decodedBuffer.duration);
          setCurrentTime(0);
          pauseTimeRef.current = 0;
        } catch (e) {
          console.error("Failed to decode audio for gapless playback", e);
        }
      }
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to refine audio. Please try again.");
    } finally {
      setIsGenerating(false);
      setEditPrompt("");
    }
  };

  const handleExport = (format: 'mp3' | 'wav') => {
    if (!result || !result.audioUrl) return;

    let blob: Blob;
    let filename = `${result.name.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'sound'}.${format}`;

    if (format === 'mp3') {
      const base64Data = result.audioUrl.split(',')[1];
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      blob = new Blob([byteArray], { type: 'audio/mpeg' });
    } else if (format === 'wav' && audioBufferRef.current) {
      blob = audioBufferToWav(audioBufferRef.current);
    } else {
      return;
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    setIsExportMenuOpen(false);
  };

  const handleReset = () => {
    setResult(null);
    setPrompt("");
    setUploadedFile(null);
    setEditPrompt("");
    setIsPlaying(false);
    stopAudio();
  };

  const stopAudio = () => {
    if (sourceNodeRef.current) {
      try { sourceNodeRef.current.stop(); } catch (e) {}
      sourceNodeRef.current.disconnect();
      sourceNodeRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    pauseTimeRef.current = 0;
    setCurrentTime(0);
    isPlayingRef.current = false;
    setIsPlaying(false);
  };

  const updateTime = () => {
    if (!audioContextRef.current || !isPlayingRef.current || isScrubbingRef.current) {
      if (isPlayingRef.current) {
        animationFrameRef.current = requestAnimationFrame(updateTime);
      }
      return;
    }
    
    let current = audioContextRef.current.currentTime - startTimeRef.current;
    
    // Handle looping logic for time display
    if (audioBufferRef.current) {
      if (isLoopRef.current) {
        current = current % audioBufferRef.current.duration;
      } else if (current >= audioBufferRef.current.duration) {
        setIsPlaying(false);
        isPlayingRef.current = false;
        current = audioBufferRef.current.duration;
        pauseTimeRef.current = 0;
        return; // Stop updating
      }
    }
    
    setCurrentTime(current);
    animationFrameRef.current = requestAnimationFrame(updateTime);
  };

  const togglePlay = () => {
    if (!audioContextRef.current || !audioBufferRef.current) return;
    
    if (isPlayingRef.current) {
      // Pause
      if (sourceNodeRef.current) {
        try { sourceNodeRef.current.stop(); } catch (e) {}
        sourceNodeRef.current.disconnect();
        sourceNodeRef.current = null;
      }
      pauseTimeRef.current = audioContextRef.current.currentTime - startTimeRef.current;
      if (isLoopRef.current && audioBufferRef.current) {
        pauseTimeRef.current = pauseTimeRef.current % audioBufferRef.current.duration;
      }
      setIsPlaying(false);
      isPlayingRef.current = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    } else {
      // Play
      if (audioContextRef.current.state === 'suspended') {
        audioContextRef.current.resume();
      }
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBufferRef.current;
      source.loop = isLoopRef.current;
      source.connect(audioContextRef.current.destination);
      
      // If we reached the end and not looping, start from beginning
      let offset = pauseTimeRef.current;
      if (!isLoopRef.current && offset >= audioBufferRef.current.duration) {
        offset = 0;
      }
      
      source.start(0, offset);
      sourceNodeRef.current = source;
      startTimeRef.current = audioContextRef.current.currentTime - offset;
      
      source.onended = () => {
        if (!source.loop && sourceNodeRef.current === source) {
          setIsPlaying(false);
          isPlayingRef.current = false;
          pauseTimeRef.current = 0;
          setCurrentTime(audioBufferRef.current!.duration);
          if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        }
      };
      
      setIsPlaying(true);
      isPlayingRef.current = true;
      animationFrameRef.current = requestAnimationFrame(updateTime);
    }
  };

  const updateSeekVisual = (e: React.PointerEvent<HTMLDivElement>) => {
    if (waveformRef.current && audioBufferRef.current) {
      const rect = waveformRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, x / rect.width));
      const newTime = percentage * audioBufferRef.current.duration;
      setCurrentTime(newTime);
      pauseTimeRef.current = newTime;
    }
  };

  const commitSeek = () => {
    if (isPlayingRef.current && audioContextRef.current && audioBufferRef.current) {
      if (sourceNodeRef.current) {
        try { sourceNodeRef.current.stop(); } catch (e) {}
        sourceNodeRef.current.disconnect();
      }
      
      const newTime = pauseTimeRef.current;
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBufferRef.current;
      source.loop = isLoopRef.current;
      source.connect(audioContextRef.current.destination);
      source.start(0, newTime);
      sourceNodeRef.current = source;
      startTimeRef.current = audioContextRef.current.currentTime - newTime;
      
      source.onended = () => {
        if (!source.loop && sourceNodeRef.current === source) {
          setIsPlaying(false);
          isPlayingRef.current = false;
          pauseTimeRef.current = 0;
          setCurrentTime(audioBufferRef.current!.duration);
          if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isScrubbingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSeekVisual(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrubbingRef.current) {
      updateSeekVisual(e);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isScrubbingRef.current) {
      isScrubbingRef.current = false;
      e.currentTarget.releasePointerCapture(e.pointerId);
      commitSeek();
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("audio/")) {
        setUploadedFile(file);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFile(e.target.files[0]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-slate-50 font-sans selection:bg-cyan-500/30">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-50">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Music className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">{language === 'ar' ? 'استوديو سونيك' : 'Sonic Studio'}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors px-3 py-2">
              {language === 'ar' ? 'التوثيق' : 'Documentation'}
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-teal-500 p-[2px] shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full rounded-full bg-white dark:bg-[#050505] border-2 border-white dark:border-[#050505] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Settings Modal */}
          <AnimatePresence>
            {isSettingsOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-white dark:bg-[#0A0A0A] rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800"
                >
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    {language === 'ar' ? 'الإعدادات' : 'Settings'}
                  </h3>
                  <div className="space-y-4 mb-8">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {language === 'ar' ? 'مفتاح ElevenLabs API (اختياري)' : 'ElevenLabs API Key (Optional)'}
                      </label>
                      <input
                        type="password"
                        value={customApiKey}
                        onChange={(e) => setCustomApiKey(e.target.value)}
                        placeholder="sk_..."
                        className="w-full bg-slate-50 dark:bg-[#0F0F0F] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all"
                      />
                      <p className="text-xs text-slate-500 mt-2">
                        {language === 'ar' ? 'سيتم حفظ هذا محلياً في متصفحك.' : 'This will be saved locally in your browser.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => setIsSettingsOpen(false)}
                      className="px-5 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                    >
                      {language === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                    <button
                      onClick={saveSettings}
                      className="px-5 py-2.5 text-sm font-medium bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl transition-colors shadow-lg shadow-cyan-500/20"
                    >
                      {language === 'ar' ? 'حفظ' : 'Save'}
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Left Column: Controls & Input */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-[#0A0A0A] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-xl shadow-black/5 dark:shadow-black/50">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-500" />
                {language === 'ar' ? 'توليد الصوت' : 'Sound Generation'}
              </h2>
              
              {/* Prompt Input */}
              <div className="space-y-3 mb-6">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[11px]">
                  {language === 'ar' ? 'صف الصوت' : 'Describe the sound'}
                </label>
                <div className="relative group/textarea rounded-2xl p-[2px] overflow-hidden transition-all duration-300">
                  <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#3b82f6_33%,#2dd4bf_66%,#06b6d4_100%)] opacity-0 group-focus-within/textarea:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-[1px] bg-slate-50 dark:bg-[#0F0F0F] rounded-[15px]" />
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={language === 'ar' ? "مثال: هبوط باس سينمائي مع صدى معدني..." : "e.g., Cinematic bass drop with a metallic echo..."}
                    className="relative w-full h-36 bg-transparent border-0 rounded-[15px] p-5 text-sm focus:outline-none focus:ring-0 transition-all resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Reference Audio Upload */}
              <div className="space-y-3 mb-6">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>{language === 'ar' ? 'صوت مرجعي' : 'Reference Audio'} <span className="text-slate-400 dark:text-slate-500 font-normal">{language === 'ar' ? '(اختياري)' : '(Optional)'}</span></span>
                </label>
                
                {!uploadedFile ? (
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative group cursor-pointer border-2 border-dashed rounded-xl p-6 transition-all text-center ${
                      isDragging 
                        ? "border-cyan-500 bg-cyan-50 dark:bg-cyan-500/10" 
                        : "border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleFileSelect} 
                      accept="audio/*" 
                      className="hidden" 
                    />
                    <div className="w-10 h-10 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Upload className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-cyan-500 transition-colors" />
                    </div>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      {language === 'ar' ? 'انقر للرفع أو اسحب وأفلت' : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-500">
                      {language === 'ar' ? 'WAV، MP3، أو OGG (الحد الأقصى 10 ميجابايت)' : 'WAV, MP3, or OGG (max 10MB)'}
                    </p>
                  </div>
                ) : (
                  <div className="bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-full bg-cyan-100 dark:bg-cyan-500/20 flex items-center justify-center shrink-0">
                        <FileAudio className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                      </div>
                      <div className="truncate">
                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                          {uploadedFile.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                      className="p-2 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 rounded-full transition-colors text-cyan-600 dark:text-cyan-400 shrink-0"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Settings */}
              <div className="space-y-6 mb-8">
                {/* Duration */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4" />
                      {language === 'ar' ? 'المدة' : 'Duration'}
                    </label>
                    <span className="text-xs font-medium text-cyan-600 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-1 rounded-md">
                      {duration}{language === 'ar' ? 'ث' : 's'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {["3", "6", "10", "15"].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                          duration === d
                            ? "bg-slate-900 text-white dark:bg-cyan-500 dark:text-white shadow-md"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
                        }`}
                      >
                        {d}{language === 'ar' ? 'ث' : 's'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seamless Loop */}
                <div className="flex items-center justify-between bg-slate-50 dark:bg-[#0F0F0F] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 transition-colors hover:border-cyan-500/30">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                      <Repeat className="w-4 h-4 text-cyan-500" />
                      {language === 'ar' ? 'اتصال لا نهائي' : 'Infinite Connectivity'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {language === 'ar' ? 'تكرار الصوت المولد بسلاسة' : 'Seamlessly loop the generated audio'}
                    </span>
                  </div>
                  <Switch 
                    checked={isLoop}
                    onCheckedChange={setIsLoop}
                    className="data-[state=checked]:bg-cyan-500"
                  />
                </div>

                {/* Enhance Prompt */}
                <div className="flex items-center justify-between bg-slate-50 dark:bg-[#0F0F0F] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 transition-colors hover:border-cyan-500/30">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-500" />
                      {language === 'ar' ? 'تحسين الوصف بالذكاء الاصطناعي' : 'AI Prompt Enhancement'}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {language === 'ar' ? 'تحسين تفاصيل الوصف تلقائياً' : 'Automatically improve prompt details'}
                    </span>
                  </div>
                  <Switch 
                    checked={enhancePrompt}
                    onCheckedChange={setEnhancePrompt}
                    className="data-[state=checked]:bg-cyan-500"
                  />
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={isGenerating || (!prompt && !uploadedFile)}
                className="w-full relative group overflow-hidden rounded-2xl p-[1px] disabled:opacity-50 disabled:cursor-not-allowed mt-8"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-teal-500 to-cyan-500 rounded-2xl opacity-70 group-hover:opacity-100 blur-md transition-opacity duration-500"></span>
                <div className="relative bg-slate-900 dark:bg-[#050505] rounded-2xl px-4 py-4 flex items-center justify-center gap-2 transition-all group-hover:bg-slate-800 dark:group-hover:bg-[#0A0A0A]">
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
                      <span className="font-bold text-white text-lg tracking-wide">
                        {language === 'ar' ? 'جاري التوليد...' : 'Synthesizing...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
                      <span className="font-bold text-white text-lg tracking-wide">
                        {language === 'ar' ? 'توليد الصوت' : 'Generate Audio'}
                      </span>
                    </>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Output & Preview */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-[#0A0A0A] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-xl shadow-black/5 dark:shadow-black/50 h-full min-h-[600px] flex flex-col relative overflow-hidden">
              
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

              <h2 className="text-xl font-bold mb-8 flex items-center gap-2 relative z-10">
                <Volume2 className="w-5 h-5 text-teal-500" />
                {language === 'ar' ? 'معاينة المخرجات' : 'Output Preview'}
              </h2>

              <div className="flex-1 flex flex-col relative z-10">
                <AnimatePresence mode="wait">
                  
                  {/* Empty State */}
                  {!isGenerating && !result && (
                    <motion.div 
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50/50 dark:bg-[#050505]/50"
                    >
                      <div className="w-20 h-20 bg-slate-100 dark:bg-[#0F0F0F] rounded-full flex items-center justify-center mb-6 shadow-inner">
                        <Wand2 className="w-10 h-10 text-slate-400 dark:text-slate-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-200 mb-2">
                        {language === 'ar' ? 'جاهز للتوليد' : 'Ready to Synthesize'}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
                        {language === 'ar' ? 'صف الصوت المطلوب على اليسار، واضبط المعلمات، وانقر على توليد لإنشاء صوت بجودة الاستوديو.' : 'Describe your desired sound on the left, adjust parameters, and click generate to create studio-quality audio.'}
                      </p>
                    </motion.div>
                  )}

                  {/* Generating State */}
                  {isGenerating && (
                    <motion.div 
                      key="generating"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      className="flex-1 flex flex-col items-center justify-center text-center p-8 border-2 border-slate-200 dark:border-slate-800 rounded-3xl bg-slate-50 dark:bg-[#050505] relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 animate-pulse"></div>
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="relative w-24 h-24 mb-8">
                          <div className="absolute inset-0 border-4 border-slate-200 dark:border-slate-800 rounded-full"></div>
                          <div className="absolute inset-0 border-4 border-cyan-500 rounded-full border-t-transparent animate-spin"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Music className="w-8 h-8 text-cyan-500 animate-pulse" />
                          </div>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight">
                          {language === 'ar' ? 'جاري توليد الصوت' : 'Synthesizing Audio'}
                        </h3>
                        <p className="text-cyan-600 dark:text-cyan-400 font-medium animate-pulse tracking-wide">
                          {language === 'ar' ? 'تشغيل النماذج العصبية...' : 'Running neural models...'}
                        </p>
                        
                        {/* Fake Waveform Loading */}
                        <div className="w-full max-w-md mt-16 flex items-end justify-center gap-1.5 h-20 opacity-60">
                          {[...Array(40)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-2 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full"
                              animate={{
                                height: ["15%", "100%", "15%"],
                              }}
                              transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                delay: i * 0.04,
                                ease: "easeInOut",
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Result State */}
                  {result && !isGenerating && (
                    <motion.div 
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex-1 flex flex-col"
                    >
                      {/* Audio Player Card */}
                      <div className="bg-slate-50 dark:bg-[#050505] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 mb-6 shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                        <div className="flex items-center justify-between mb-8 relative z-10">
                          <div>
                            <h3 className="font-bold text-slate-900 dark:text-white text-2xl tracking-tight mb-1">{result.name}</h3>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
                              {language === 'ar' ? `المدة: ${result.duration}` : `Duration: ${result.duration}`}
                            </p>
                          </div>
                          <div className="flex gap-3 relative">
                            <button 
                              onClick={() => setIsSettingsOpen(true)}
                              className="p-3 bg-white dark:bg-[#0F0F0F] border border-slate-200 dark:border-slate-800 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300 shadow-sm hover:border-cyan-500/30"
                            >
                              <Settings2 className="w-5 h-5" />
                            </button>
                            <div className="relative">
                              <button 
                                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                                className="px-5 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-2xl transition-colors shadow-lg shadow-cyan-500/20 flex items-center gap-2 font-bold tracking-wide"
                              >
                                <Download className="w-5 h-5" />
                                <span className="hidden sm:inline">{language === 'ar' ? 'تصدير' : 'Export'}</span>
                                <ChevronDown className="w-4 h-4 ml-1 opacity-70" />
                              </button>
                              
                              <AnimatePresence>
                                {isExportMenuOpen && (
                                  <motion.div 
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    transition={{ duration: 0.15 }}
                                    className="absolute right-0 mt-3 w-48 bg-white dark:bg-[#0F0F0F] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50"
                                  >
                                    <button 
                                      onClick={() => handleExport('mp3')}
                                      className="w-full text-left px-5 py-4 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-slate-800/50"
                                    >
                                      {language === 'ar' ? 'MP3 (قياسي)' : 'MP3 (Standard)'}
                                    </button>
                                    <button 
                                      onClick={() => handleExport('wav')}
                                      className="w-full text-left px-5 py-4 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                                    >
                                      {language === 'ar' ? 'WAV (بدون فقدان)' : 'WAV (Lossless)'}
                                    </button>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>

                        {/* Waveform Visualization */}
                        <div 
                          ref={waveformRef}
                          className="h-40 bg-white dark:bg-[#0A0A0A] rounded-2xl border border-slate-200 dark:border-slate-800 mb-8 flex items-center px-4 relative overflow-hidden group cursor-pointer touch-none shadow-inner"
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          onPointerLeave={handlePointerUp}
                        >
                          {/* Playhead */}
                          <div 
                            className="absolute top-0 bottom-0 w-0.5 bg-cyan-500 z-10 shadow-[0_0_15px_rgba(6,182,212,1)] pointer-events-none transition-all duration-75"
                            style={{ left: `${audioDuration > 0 ? (currentTime / audioDuration) * 100 : 0}%` }}
                          ></div>
                          
                          {/* Fake Waveform Bars */}
                          <div className="w-full flex items-center justify-between gap-[3px] h-full py-6 pointer-events-none">
                            {[...Array(100)].map((_, i) => {
                              const height = (Math.sin(i * 0.5) * Math.cos(i * 0.3) * 40) + 50;
                              const progressPercentage = audioDuration > 0 ? (currentTime / audioDuration) * 100 : 0;
                              const barPercentage = (i / 100) * 100;
                              const isPlayed = barPercentage <= progressPercentage;
                              
                              return (
                                <div
                                  key={i}
                                  className={`w-1 rounded-full transition-colors ${
                                    isPlayed ? "bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" : "bg-slate-200 dark:bg-slate-800 group-hover:bg-slate-300 dark:group-hover:bg-slate-700"
                                  }`}
                                  style={{ height: `${height}%` }}
                                />
                              );
                            })}
                          </div>
                        </div>

                        {/* Playback Controls */}
                        <div className="flex items-center justify-center gap-6 relative z-10">
                          <span className="text-sm font-mono font-medium text-slate-500 dark:text-slate-400 w-16 text-right">
                            {formatTime(currentTime)}
                          </span>
                          
                          <button 
                            onClick={togglePlay}
                            className="w-16 h-16 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl shadow-black/10 dark:shadow-white/10"
                          >
                            {isPlaying ? (
                              <Pause className="w-7 h-7 fill-current" />
                            ) : (
                              <Play className="w-7 h-7 fill-current ml-1" />
                            )}
                          </button>
                          
                          <span className="text-sm font-mono font-medium text-slate-500 dark:text-slate-400 w-16 text-left">
                            {formatTime(audioDuration || parseInt(result.duration))}
                          </span>
                        </div>
                      </div>

                      {/* Edit Section */}
                      <div className="mt-auto">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-3 uppercase tracking-wider text-[11px]">
                          <Edit3 className="w-4 h-4 text-cyan-500" />
                          {language === 'ar' ? 'تحسين هذا الصوت' : 'Refine this sound'}
                        </label>
                        <div className="flex gap-3">
                          <div className="relative flex-1 group/edit">
                            <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#3b82f6_33%,#2dd4bf_66%,#06b6d4_100%)] opacity-0 group-focus-within/edit:opacity-100 transition-opacity duration-500 rounded-2xl" />
                            <div className="absolute inset-[1px] bg-slate-50 dark:bg-[#0F0F0F] rounded-[15px]" />
                            <input
                              type="text"
                              value={editPrompt}
                              onChange={(e) => setEditPrompt(e.target.value)}
                              placeholder={language === 'ar' ? "مثال: اجعل الباس أثقل، أضف المزيد من الصدى..." : "e.g., Make the bass heavier, add more reverb..."}
                              className="relative w-full bg-transparent border-0 rounded-[15px] px-5 py-4 text-sm focus:outline-none focus:ring-0 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                            />
                          </div>
                          <button
                            onClick={handleEdit}
                            disabled={!editPrompt || isEditing}
                            className="px-6 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl font-bold hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap shadow-lg shadow-black/5"
                          >
                            {isEditing ? (
                              <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                              <Wand2 className="w-5 h-5" />
                            )}
                            {language === 'ar' ? 'تطبيق' : 'Apply'}
                          </button>
                        </div>
                      </div>

                      {/* Start Over */}
                      <div className="mt-8 text-center">
                        <button 
                          onClick={handleReset}
                          className="text-sm font-bold text-slate-500 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors flex items-center gap-2 mx-auto uppercase tracking-wider"
                        >
                          <RefreshCw className="w-4 h-4" />
                          {language === 'ar' ? 'إنشاء صوت جديد' : 'Create New Sound'}
                        </button>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#050505] text-cyan-500"><Loader2 className="w-8 h-8 animate-spin" /></div>}>
      <CreatePageContent />
    </Suspense>
  );
}
