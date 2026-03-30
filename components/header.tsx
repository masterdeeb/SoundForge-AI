"use client"

import Link from "next/link"
import { AudioWaveform } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"

export function Header() {
  const { t } = useLanguage()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <AudioWaveform className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight">SoundForge AI</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-4 text-sm font-medium text-muted-foreground">
            <Link href="/create" className="hover:text-foreground transition-colors">
              {t("nav.studio")}
            </Link>
            <Link href="#features" className="hover:text-foreground transition-colors">
              {t("nav.features")}
            </Link>
            <Link href="#categories" className="hover:text-foreground transition-colors">
              {t("nav.library")}
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
