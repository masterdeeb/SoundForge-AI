"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { AudioWaveform, Twitter, Github, DiscIcon as Discord, Lock } from "lucide-react"
import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { useLanguage } from "@/components/language-provider"

export function Footer() {
  const pathname = usePathname()
  const { t, language } = useLanguage()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [password, setPassword] = useState("")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [apiKey, setApiKey] = useState("")
  const [error, setError] = useState("")

  const handleOpenModal = () => {
    setIsModalOpen(true)
    const storedKey = localStorage.getItem("custom_cartesia_key")
    if (storedKey) {
      setApiKey(storedKey)
    }
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === "Mr.Deeb1010") {
      setIsAuthenticated(true)
      setError("")
      setPassword("")
    } else {
      setError("Incorrect password")
    }
  }

  const handleApiKeySave = () => {
    if (apiKey.trim() === "") {
      localStorage.removeItem("custom_cartesia_key")
    } else {
      localStorage.setItem("custom_cartesia_key", apiKey.trim())
    }
    setIsModalOpen(false)
    setIsAuthenticated(false)
  }

  return (
    <footer className="w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
      
      <div className="container px-4 py-16 md:py-20 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20">
                <AudioWaveform className="h-5 w-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight">SoundForge</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed text-base">
              {t("landing.footer_desc")}
            </p>
            <div className="flex gap-4 pt-2">
              <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-muted hover:bg-cyan-500/10 hover:text-cyan-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-muted hover:bg-cyan-500/10 hover:text-cyan-600 transition-colors">
                <Github className="h-5 w-5" />
              </Link>
              <Link href="#" className="h-10 w-10 flex items-center justify-center rounded-full bg-muted hover:bg-cyan-500/10 hover:text-cyan-600 transition-colors">
                <Discord className="h-5 w-5" />
              </Link>
            </div>
          </div>
          
          <div className="space-y-5">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">{t("landing.footer_product")}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'الميزات' : 'Features'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'الأسعار' : 'Pricing'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'مرجع API' : 'API Reference'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'معرض الأعمال' : 'Showcase'}</Link></li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">{t("landing.footer_resources")}</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'التوثيق' : 'Documentation'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'المجتمع' : 'Community'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'المدونة' : 'Blog'}</Link></li>
              <li><Link href="#" className="hover:text-cyan-500 transition-colors">{language === 'ar' ? 'الدعم' : 'Support'}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground font-medium">
              &copy; {new Date().getFullYear()} SoundForge AI. {t("landing.footer_rights")} | Master.Dev | Sharksite.
            </p>
            <button 
              onClick={handleOpenModal}
              className="text-muted-foreground hover:text-cyan-500 transition-colors"
              title="Admin Settings"
            >
              <Lock className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground font-medium">
            <Link href="#" className="hover:text-foreground transition-colors">{language === 'ar' ? 'شروط الخدمة' : 'Terms of Service'}</Link>
            <Link href="#" className="hover:text-foreground transition-colors">{language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}</Link>
          </div>
        </div>
      </div>

      <Dialog open={isModalOpen} onOpenChange={(open) => {
        setIsModalOpen(open)
        if (!open) {
          setIsAuthenticated(false)
          setPassword("")
          setError("")
        }
      }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{language === 'ar' ? 'إعدادات المسؤول' : 'Admin Settings'}</DialogTitle>
            <DialogDescription>
              {!isAuthenticated 
                ? (language === 'ar' ? "الرجاء إدخال كلمة المرور للوصول إلى إعدادات المسؤول." : "Please enter the password to access admin settings.")
                : (language === 'ar' ? "قم بتحديث مفتاح API الخاص بـ Cartesia المستخدم لتوليد الصوت." : "Update the Cartesia API key used for audio generation.")}
            </DialogDescription>
          </DialogHeader>
          
          {!isAuthenticated ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Input
                  type="password"
                  placeholder={language === 'ar' ? "أدخل كلمة المرور" : "Enter password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                />
                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>
              <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
                {language === 'ar' ? 'تحقق' : 'Unlock'}
              </Button>
            </form>
          ) : (
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">{language === 'ar' ? 'مفتاح API لـ Cartesia' : 'Cartesia API Key'}</label>
                <Input
                  type="password"
                  placeholder="sk_car_..."
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  {language === 'ar' ? 'اتركه فارغاً لاستخدام مفتاح متغير البيئة الافتراضي.' : 'Leave empty to use the default environment variable key.'}
                </p>
              </div>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => {
                  setApiKey("")
                  localStorage.removeItem("custom_cartesia_key")
                  setIsModalOpen(false)
                  setIsAuthenticated(false)
                }}>
                  {language === 'ar' ? 'مسح المفتاح المخصص' : 'Clear Custom Key'}
                </Button>
                <Button onClick={handleApiKeySave} className="bg-cyan-600 hover:bg-cyan-700 text-white">
                  {language === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </footer>
  )
}
