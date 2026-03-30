"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "motion/react"
import { 
  ArrowRight, Sparkles, AudioLines, Zap, Download, 
  Play, Pause, RefreshCw, Wand2, Repeat,
  Clock, Cloud, Clapperboard, MousePointerClick, 
  Rocket, Leaf, Bird, Car, Crosshair, Footprints, 
  CloudLightning, Ghost, Smile, Mic, Cpu, Bomb, Wind, 
  MonitorX, Music, MicVocal, Users, Settings, Droplets, Flame,
  Layers, History, SlidersHorizontal, Code2, Upload, X, FileAudio
} from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { globalStore } from "@/lib/store"
import { useLanguage } from "@/components/language-provider"

const CATEGORIES = [
  { name: "Ambient", arName: "محيطي", icon: Cloud },
  { name: "Cinematic Hit", arName: "ضربة سينمائية", icon: Clapperboard },
  { name: "UI Interaction", arName: "تفاعل واجهة المستخدم", icon: MousePointerClick },
  { name: "Sci-Fi", arName: "خيال علمي", icon: Rocket },
  { name: "Nature", arName: "طبيعة", icon: Leaf },
  { name: "Animal", arName: "حيوان", icon: Bird },
  { name: "Vehicle", arName: "مركبة", icon: Car },
  { name: "Weapon", arName: "سلاح", icon: Crosshair },
  { name: "Magic Spell", arName: "تعويذة سحرية", icon: Wand2 },
  { name: "Footsteps", arName: "خطوات", icon: Footprints },
  { name: "Weather", arName: "طقس", icon: CloudLightning },
  { name: "Horror", arName: "رعب", icon: Ghost },
  { name: "Cartoon", arName: "كرتون", icon: Smile },
  { name: "Foley", arName: "مؤثرات حركية (فولي)", icon: Mic },
  { name: "Electronic", arName: "إلكتروني", icon: Cpu },
  { name: "Explosion", arName: "انفجار", icon: Bomb },
  { name: "Whoosh", arName: "أزيز", icon: Wind },
  { name: "Impact", arName: "ارتطام", icon: Zap },
  { name: "Glitch", arName: "خلل (جليتش)", icon: MonitorX },
  { name: "Musical", arName: "موسيقي", icon: Music },
  { name: "Voice/Vocal", arName: "صوت/غناء", icon: MicVocal },
  { name: "Crowd", arName: "حشد", icon: Users },
  { name: "Machinery", arName: "آلات", icon: Settings },
  { name: "Water", arName: "ماء", icon: Droplets },
  { name: "Fire", arName: "نار", icon: Flame }
]

export default function Home() {
  const router = useRouter()
  const { t, dir, language } = useLanguage()
  const [prompt, setPrompt] = useState("")
  const [duration, setDuration] = useState("3")
  const [isLoop, setIsLoop] = useState(false)
  const [enhancePrompt, setEnhancePrompt] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleGenerate = () => {
    globalStore.uploadedFile = uploadedFile;
    const url = `/create?prompt=${encodeURIComponent(prompt)}&duration=${duration}&isLoop=${isLoop}&enhancePrompt=${enhancePrompt}&autoGenerate=true`;
    router.push(url);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFile(e.target.files[0]);
    }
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
      if (file.type.startsWith('audio/')) {
        setUploadedFile(file);
      } else {
        alert('Please upload an audio file.');
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full">
      {/* Hero Section */}
      <section className="w-full pt-20 pb-16 md:pt-32 md:pb-24 flex flex-col items-center text-center px-4 relative overflow-hidden min-h-[90vh] justify-center">
        {/* Background Gradients & Effects */}
        <div className="absolute inset-0 -z-20 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-cyan-500/20 via-blue-500/10 to-transparent blur-[100px] -z-10 pointer-events-none" />
        <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-blue-500/20 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse duration-[3000ms]" />
        <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[120px] -z-10 pointer-events-none animate-pulse duration-[4000ms]" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-5xl mx-auto space-y-10 w-full relative z-10"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
            className="inline-flex items-center rounded-full border border-cyan-500/30 px-4 py-1.5 text-sm font-semibold transition-colors bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]"
          >
            <Sparkles className="mr-2 h-4 w-4 text-cyan-500 animate-pulse" />
            {t("landing.hero_badge")}
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-[1.1]">
            {t("landing.hero_title")} <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-400 dark:from-cyan-300 dark:via-blue-400 dark:to-teal-300 animate-gradient-x drop-shadow-sm">
              {t("landing.hero_title_highlight")}
            </span>
          </h1>
          
          <p className="mx-auto max-w-[750px] text-lg md:text-2xl text-muted-foreground pb-6 font-medium leading-relaxed">
            {t("landing.hero_subtitle")}
          </p>

          {/* Generator Form Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
            className="w-full max-w-7xl mx-auto text-left relative"
          >
            {/* Animated Gradient Border Wrapper */}
            <div className="relative group rounded-2xl p-[3px] overflow-hidden shadow-2xl">
              <div className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#3b82f6_33%,#2dd4bf_66%,#06b6d4_100%)] opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-background/95 backdrop-blur-xl rounded-[13px] h-full w-full p-1">
                <Card className="border-0 shadow-none bg-transparent">
                  <CardContent className="p-6 md:p-8 space-y-6">
                    <div className="space-y-3">
                      <Label htmlFor="prompt" className="text-base font-bold flex items-center gap-2">
                        <Wand2 className="w-4 h-4 text-cyan-500" />
                        {t("create.prompt_placeholder").split('(')[0]}
                      </Label>
                      <div className="flex flex-col md:flex-row gap-4">
                        {/* Text Area */}
                        <div className="relative group/textarea rounded-xl p-[2px] overflow-hidden transition-all duration-300 flex-1">
                          <div className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#3b82f6_33%,#2dd4bf_66%,#06b6d4_100%)] opacity-0 group-focus-within/textarea:opacity-100 transition-opacity duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-100 group-focus-within/textarea:opacity-0 transition-opacity duration-500" />
                          
                          <div className="relative bg-background/95 backdrop-blur-xl rounded-[10px] h-full w-full">
                            <Textarea
                              id="prompt"
                              placeholder={t("create.prompt_placeholder")}
                              className="min-h-[220px] resize-none text-lg p-5 border-0 bg-transparent focus-visible:ring-0 shadow-inner rounded-[10px] placeholder:text-muted-foreground/50 transition-all"
                              value={prompt}
                              onChange={(e) => setPrompt(e.target.value)}
                            />
                            <div className="absolute bottom-3 right-3 text-xs font-medium text-muted-foreground bg-background/80 px-2 py-1 rounded-md backdrop-blur-sm shadow-sm border border-border/50">
                              {prompt.length} / 500
                            </div>
                          </div>
                        </div>

                        {/* Upload Area */}
                        <div 
                          className={cn(
                            "w-full md:w-64 shrink-0 relative group/upload rounded-xl p-[2px] overflow-hidden transition-all duration-300",
                            isDragging ? "scale-[1.02]" : ""
                          )}
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                        >
                          <div className={cn(
                            "absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#06b6d4_0%,#3b82f6_33%,#2dd4bf_66%,#06b6d4_100%)] transition-opacity duration-500",
                            isDragging ? "opacity-100" : "opacity-0 group-hover/upload:opacity-100"
                          )} />
                          <div className={cn(
                            "absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800/50 dark:to-slate-900/50 transition-opacity duration-500",
                            isDragging ? "opacity-0" : "opacity-100 group-hover/upload:opacity-0"
                          )} />
                          
                          <div className={cn(
                            "relative bg-background/95 backdrop-blur-xl rounded-[10px] h-full w-full border border-dashed transition-colors flex flex-col items-center justify-center p-6 text-center",
                            isDragging ? "border-transparent bg-slate-50/50 dark:bg-slate-900/50" : "border-slate-300 dark:border-slate-700 group-hover/upload:border-transparent hover:bg-slate-50/50 dark:hover:bg-slate-900/50"
                          )}>
                            {!uploadedFile ? (
                              <>
                                <input 
                                  type="file" 
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                                  accept="audio/*" 
                                  onChange={handleFileChange}
                                  ref={fileInputRef}
                                />
                                <div className="w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center mb-3 group-hover/upload:scale-110 transition-transform">
                                  <Upload className="w-6 h-6 text-cyan-500" />
                                </div>
                                <h4 className="text-sm font-bold mb-1">{t("create.reference")}</h4>
                                <p className="text-xs text-muted-foreground">{t("create.upload_desc")}</p>
                              </>
                            ) : (
                              <div className="flex flex-col items-center justify-center w-full h-full relative z-10">
                                <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
                                  <FileAudio className="w-6 h-6 text-cyan-500" />
                                </div>
                                <h4 className="text-sm font-bold mb-1 truncate w-full max-w-[150px]" title={uploadedFile.name}>
                                  {uploadedFile.name}
                                </h4>
                                <p className="text-xs text-muted-foreground mb-4">
                                  {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                                </p>
                                <div className="flex gap-2 w-full">
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    className="flex-1 h-8 text-xs bg-background/50"
                                    onClick={() => fileInputRef.current?.click()}
                                  >
                                    {language === 'ar' ? 'استبدال' : 'Replace'}
                                  </Button>
                                  <Button 
                                    variant="destructive" 
                                    size="icon" 
                                    className="h-8 w-8 shrink-0"
                                    onClick={() => {
                                      setUploadedFile(null);
                                      if (fileInputRef.current) fileInputRef.current.value = '';
                                    }}
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </div>
                                <input 
                                  type="file" 
                                  className="hidden" 
                                  accept="audio/*" 
                                  onChange={handleFileChange}
                                  ref={fileInputRef}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col xl:flex-row items-start xl:items-end justify-between gap-6 pt-2">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full xl:w-auto flex-wrap">
                        {/* Duration */}
                        <div className="space-y-3 w-full sm:w-auto">
                          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                            {t("create.duration")}
                          </Label>
                          <div className="flex items-center bg-slate-100 dark:bg-[#1e2330] rounded-lg p-1 border border-slate-200 dark:border-white/5">
                            {["3", "6", "10", "15"].map((val) => (
                              <button
                                key={val}
                                onClick={() => setDuration(val)}
                                className={cn(
                                  "px-6 py-2.5 text-sm font-bold rounded-md transition-all",
                                  duration === val 
                                    ? "bg-white dark:bg-[#a5f3fc] text-slate-900 dark:text-[#0f172a] shadow-sm" 
                                    : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                                )}
                              >
                                {val}{t("create.seconds").charAt(0)}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Seamless Loop */}
                        <div className="space-y-3 w-full sm:w-auto">
                          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                            {t("create.loop")}
                          </Label>
                          <div className="flex items-center justify-between bg-slate-100 dark:bg-[#1e2330] rounded-lg p-3 px-4 border border-slate-200 dark:border-white/5 min-w-[240px]">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900 dark:text-slate-200">{t("create.loop")}</span>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">{t("create.loop_desc")}</span>
                            </div>
                            <Switch 
                              id="loop-mode" 
                              checked={isLoop}
                              onCheckedChange={setIsLoop}
                              className="data-[state=checked]:bg-cyan-500 data-[state=unchecked]:bg-slate-300 dark:data-[state=unchecked]:bg-slate-600"
                            />
                          </div>
                        </div>

                        {/* AI Prompt Enhancement */}
                        <div className="space-y-3 w-full sm:w-auto">
                          <Label className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest">
                            {t("create.enhance")}
                          </Label>
                          <div className="flex items-center justify-between bg-slate-100 dark:bg-[#1e2330] rounded-lg p-3 px-4 border border-slate-200 dark:border-white/5 min-w-[240px]">
                            <div className="flex flex-col">
                              <span className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                                {t("create.enhance")}
                              </span>
                              <span className="text-[11px] text-slate-500 dark:text-slate-400">{t("create.enhance_desc")}</span>
                            </div>
                            <Switch 
                              id="enhance-prompt" 
                              checked={enhancePrompt}
                              onCheckedChange={setEnhancePrompt}
                              className="data-[state=checked]:bg-cyan-500 data-[state=unchecked]:bg-slate-300 dark:data-[state=unchecked]:bg-slate-600"
                            />
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={handleGenerate}
                        className="w-full xl:w-auto inline-flex items-center justify-center gap-2 h-[52px] px-8 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] text-base font-bold whitespace-nowrap"
                      >
                        <Sparkles className="w-5 h-5" />
                        {t("create.generate")}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Categories Section (5x5 Grid) */}
      <section className="w-full py-24 bg-muted/30 border-y relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <Badge variant="outline" className="px-3 py-1 text-sm font-medium border-cyan-500/30 text-cyan-600 dark:text-cyan-400 bg-cyan-500/5">
              {t("landing.view_library")}
            </Badge>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">{t("landing.categories_title")}</h2>
            <p className="text-muted-foreground max-w-[650px] text-lg md:text-xl">
              {t("landing.categories_subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {CATEGORIES.map((category, i) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.03 }}
              >
                <Card 
                  onClick={() => router.push(`/create?prompt=${encodeURIComponent(category.name)}&autoGenerate=true`)}
                  className="group relative overflow-hidden cursor-pointer border-border/50 hover:border-cyan-500/50 transition-all duration-300 h-36 flex flex-col items-center justify-center bg-background hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.02)]"
                >
                  {/* Subtle background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <CardContent className="p-4 text-center w-full flex flex-col items-center gap-3 relative z-10 transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="p-3 rounded-2xl bg-muted group-hover:bg-background shadow-sm transition-colors duration-300">
                      <category.icon className="w-6 h-6 text-muted-foreground group-hover:text-cyan-500 transition-colors duration-300" />
                    </div>
                    <span className="font-semibold text-sm md:text-base text-foreground/90 group-hover:text-foreground transition-colors">{language === 'ar' ? category.arName : category.name}</span>
                  </CardContent>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-2 z-20 translate-y-4 group-hover:translate-y-0">
                    <div className="inline-flex items-center justify-center gap-2 shadow-xl rounded-full h-9 px-6 text-sm font-medium bg-foreground text-background hover:bg-foreground/90 hover:scale-105 transition-all">
                      <Wand2 className="w-3.5 h-3.5" />
                      {t("create.generate")}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">{t("landing.features_title")}</h2>
            <p className="text-muted-foreground max-w-[650px] text-lg md:text-xl">
              {t("landing.features_subtitle")}
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col items-center text-center space-y-5 p-6 rounded-3xl hover:bg-muted/50 transition-colors"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 text-cyan-600 dark:text-cyan-400 shadow-inner">
                <AudioLines className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold">{t("landing.f1_title")}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{t("landing.f1_desc")}</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center text-center space-y-5 p-6 rounded-3xl hover:bg-muted/50 transition-colors"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400 shadow-inner">
                <Zap className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold">{t("landing.f2_title")}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{t("landing.f2_desc")}</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center text-center space-y-5 p-6 rounded-3xl hover:bg-muted/50 transition-colors"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500/10 to-cyan-500/10 text-teal-600 dark:text-teal-400 shadow-inner">
                <Download className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold">{t("landing.f3_title")}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{t("landing.f3_desc")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="w-full py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Card 1: 25 Neural Audio Categories (Spans 2 columns on md) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 rounded-3xl bg-card border border-border/50 p-8 md:p-10 flex flex-col justify-between space-y-8 hover:border-cyan-500/30 transition-colors shadow-sm"
            >
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <Layers className="w-6 h-6 text-cyan-500" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold">{t("landing.bento_title")}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                  {t("landing.bento_desc")}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-4">
                {["Cinematic", "UI/UX", "Industrial", "Nature", "Scifi", "+20 more"].map((tag) => (
                  <span key={tag} className="px-3 py-1.5 rounded-lg bg-secondary/50 text-secondary-foreground text-sm font-medium">
                    {language === 'ar' ? (
                      tag === "Cinematic" ? "سينمائي" :
                      tag === "UI/UX" ? "واجهة المستخدم" :
                      tag === "Industrial" ? "صناعي" :
                      tag === "Nature" ? "طبيعة" :
                      tag === "Scifi" ? "خيال علمي" :
                      "أكثر من 20+"
                    ) : tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Instant Export */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-card border border-border/50 p-8 md:p-10 flex flex-col items-center text-center justify-center space-y-6 hover:border-blue-500/30 transition-colors shadow-sm"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-2">
                <Download className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-2xl font-bold">{t("landing.bento_export")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("landing.bento_export_desc")}
              </p>
            </motion.div>

            {/* Card 3: Workspace History */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl bg-card border border-border/50 p-8 flex flex-col space-y-4 hover:border-teal-500/30 transition-colors shadow-sm"
            >
              <History className="w-6 h-6 text-teal-500" />
              <h3 className="text-xl font-bold">{t("landing.bento_history")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("landing.bento_history_desc")}
              </p>
            </motion.div>

            {/* Card 4: Smart Presets */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl bg-card border border-border/50 p-8 flex flex-col space-y-4 hover:border-blue-400/30 transition-colors shadow-sm"
            >
              <SlidersHorizontal className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold">{t("landing.bento_presets")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("landing.bento_presets_desc")}
              </p>
            </motion.div>

            {/* Card 5: Lab Workspace API */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="rounded-3xl bg-card border border-border/50 p-8 flex flex-col space-y-4 hover:border-cyan-500/30 transition-colors shadow-sm"
            >
              <Code2 className="w-6 h-6 text-cyan-500" />
              <h3 className="text-xl font-bold">{t("landing.bento_api")}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("landing.bento_api_desc")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="w-full py-24 bg-slate-50 dark:bg-[#0B101E] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
                  {language === 'ar' ? (
                    <>
                      {t("landing.infra_title").split(' ').slice(0, 3).join(' ')}<br />
                      <span className="text-cyan-600 dark:text-[#a5f3fc]">{t("landing.infra_title").split(' ').slice(3).join(' ')}</span>
                    </>
                  ) : (
                    <>
                      {t("landing.infra_title").split(' ').slice(0, 2).join(' ')}<br />
                      <span className="text-cyan-600 dark:text-[#a5f3fc]">{t("landing.infra_title").split(' ').slice(2).join(' ')}</span>
                    </>
                  )}
                </h2>
              </div>

              <div className="space-y-8">
                {/* Item 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white dark:bg-[#1E2330] flex items-center justify-center border border-slate-200 dark:border-white/5 shadow-sm">
                    <Zap className="w-6 h-6 text-cyan-600 dark:text-[#a5f3fc]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{t("landing.infra_item1_title")}</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t("landing.infra_item1_desc")}
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white dark:bg-[#1E2330] flex items-center justify-center border border-slate-200 dark:border-white/5 shadow-sm">
                    <AudioLines className="w-6 h-6 text-cyan-600 dark:text-[#a5f3fc]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{t("landing.infra_item2_title")}</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t("landing.infra_item2_desc")}
                    </p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-white dark:bg-[#1E2330] flex items-center justify-center border border-slate-200 dark:border-white/5 shadow-sm">
                    <Code2 className="w-6 h-6 text-cyan-600 dark:text-[#a5f3fc]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">{t("landing.infra_item3_title")}</h4>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t("landing.infra_item3_desc")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button 
                  onClick={() => router.push('/create')}
                  className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 transition-all font-bold shadow-lg hover:scale-105 active:scale-95"
                >
                  <Wand2 className="w-5 h-5" />
                  {t("landing.start_creating")}
                </button>
              </div>
            </div>

            {/* Right Content - Terminal */}
            <div className="relative" dir="ltr">
              <div className="rounded-xl bg-slate-900 dark:bg-[#0F1423] border border-slate-800 dark:border-white/10 overflow-hidden shadow-2xl">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 dark:border-white/5 bg-slate-950 dark:bg-[#161B2A]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    SYSTEM_STATS.EXE
                  </div>
                </div>
                {/* Terminal Body */}
                <div className="p-6 font-mono text-xs space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-slate-400">
                      <span>{language === 'ar' ? 'حمل وحدة معالجة الرسومات: 85%' : 'GPU LOAD: 85%'}</span>
                      <span>{language === 'ar' ? 'ذاكرة الفيديو: 42.4 جيجابايت / 80 جيجابايت' : 'VRAM: 42.4GB / 80GB'}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 dark:bg-[#1E2330] rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-[#a5f3fc]" />
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-slate-400 border border-slate-800 dark:border-white/5 bg-slate-950 dark:bg-[#161B2A] p-4 rounded-lg" dir="ltr">
                    <div><span className="text-emerald-400">[SYSTEM]:</span> RENDER_COMPLETED</div>
                    <div><span className="text-emerald-400">[CACHE]:</span> SEAMLESS_LOOP_APPLIED</div>
                    <div><span className="text-emerald-400">[EXPORT]:</span> 24-BIT_WAV_ENCODING</div>
                    <div><span className="text-emerald-400">[TIME]:</span> 1.42s</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}
